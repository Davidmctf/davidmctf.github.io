#!/usr/bin/env bash
# Persist one session in a single transaction.
# Usage: ctx-save.sh --summary TEXT [--tasks TEXT] [--file PATH]... [--todo TEXT]...
#                    [--session ID] [--project ID] [--note TEXT]...
# --files JSON and --pending JSON also work, but PowerShell removes the quotes inside an
# argument, so --file and --todo are the safe way to pass a list from any shell.
# Exit: 0 ok, 1 database error, 2 bad arguments, 3 database still locked, 127 sqlite3 missing.
set -u

SCRIPT_DIR=$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")" && pwd) || exit 1
MAX_ATTEMPTS=5

usage_error() {
  echo "ctx-save: $1" >&2
  echo "usage: ctx-save.sh --summary TEXT [--tasks TEXT] [--file PATH]... [--todo TEXT]... [--session ID] [--project ID] [--note TEXT]..." >&2
  exit 2
}

SUMMARY="" TASKS="" FILES="[]" PENDING="[]" SESSION="" PROJECT=""
NOTES=() FILE_LIST=() TODO_LIST=()
while [ $# -gt 0 ]; do
  case $1 in
    --summary | --tasks | --files | --file | --pending | --todo | --session | --project | --note)
      [ $# -ge 2 ] || usage_error "$1 needs a value"
      ;;
    *) usage_error "unknown argument: $1" ;;
  esac
  case $1 in
    --summary) SUMMARY=$2 ;;
    --tasks) TASKS=$2 ;;
    --files) FILES=$2 ;;
    --file) FILE_LIST+=("${2//\\//}") ;; # C:\dir -> C:/dir
    --pending) PENDING=$2 ;;
    --todo) TODO_LIST+=("$2") ;;
    --session)
      [[ $2 =~ ^sess-[0-9a-f]{8}$ ]] || usage_error "--session must match sess- + 8 hex digits"
      SESSION=$2
      ;;
    --project)
      [[ $2 =~ ^proj-[0-9a-f]{8}$ ]] || usage_error "--project must match proj- + 8 hex digits"
      PROJECT=$2
      ;;
    --note) NOTES+=("$2") ;;
  esac
  shift 2
done
[ -n "$SUMMARY" ] || usage_error "--summary is required"

if ! command -v sqlite3 >/dev/null 2>&1; then
  echo "ctx-save: sqlite3 not found in PATH; install it to use session-context" >&2
  exit 127
fi

# Set REPLY to a safe SQL string literal. Quotes are doubled. CR and Ctrl-Z are passed
# as char(N), because sqlite3.exe reads stdin in text mode and would alter or stop at them.
sql_quote() {
  local q="'" cr=$'\r' sub=$'\x1a' cr_sql="'||char(13)||'" sub_sql="'||char(26)||'"
  REPLY=${1//$q/$q$q}
  REPLY=${REPLY//$cr/$cr_sql}
  REPLY=$q${REPLY//$sub/$sub_sql}$q
}

# Set REPLY to an SQL expression: the JSON array $1 with the remaining arguments added.
json_list_sql() {
  local base items="" item
  sql_quote "$1"; base=$REPLY
  shift
  [ $# -gt 0 ] || return 0
  for item in "$@"; do
    sql_quote "$item"
    items+=" UNION ALL SELECT $REPLY"
  done
  REPLY="(SELECT json_group_array(value) FROM (SELECT value FROM json_each($base)$items))"
}

sql_quote "$SUMMARY"; SUMMARY_SQL=$REPLY
sql_quote "$TASKS"; TASKS_SQL=$REPLY

sql_quote "$FILES"; FILES_SQL=$REPLY
sql_quote "$PENDING"; PENDING_SQL=$REPLY
VALID=$(printf 'SELECT json_valid(%s), json_valid(%s);\n' "$FILES_SQL" "$PENDING_SQL" |
  sqlite3 -batch -noheader -list :memory: 2>/dev/null)
case ${VALID//$'\r'/} in
  "1|1") ;;
  "0|"*) usage_error "--files is not valid JSON; use --file PATH once per file" ;;
  *) usage_error "--pending is not valid JSON; use --todo TEXT once per task" ;;
esac
json_list_sql "$FILES" ${FILE_LIST[@]+"${FILE_LIST[@]}"}; FILES_SQL=$REPLY
json_list_sql "$PENDING" ${TODO_LIST[@]+"${TODO_LIST[@]}"}; PENDING_SQL=$REPLY

SQL=".timeout 5000
BEGIN IMMEDIATE;
INSERT INTO session_context(date, summary, tasks_completed, files_modified, pending_tasks)
VALUES (date('now'), $SUMMARY_SQL, $TASKS_SQL, $FILES_SQL, $PENDING_SQL);
SELECT last_insert_rowid();
"
add_note() {
  sql_quote "$1"
  SQL+="INSERT INTO session_notes(timestamp, note) VALUES (datetime('now'), $REPLY);
"
}
if [ -n "$SESSION$PROJECT" ]; then
  IDS="${SESSION:+session=$SESSION}${PROJECT:+ project=$PROJECT}"
  add_note "${IDS# }"
fi
for note in ${NOTES[@]+"${NOTES[@]}"}; do
  add_note "$note"
done
SQL+="COMMIT;"

# One attempt. Returns 0 (row id in OUT), 3 if locked, or another code (message in OUT).
# -bail matters: without it the inserts would run even when BEGIN fails.
attempt() {
  local db db_arg rc
  OUT=$(bash "$SCRIPT_DIR/ctx-resolve.sh" 2>&1) || return $?
  db=$OUT
  case $db in
    [A-Za-z]:*) db_arg=$db ;;
    /*) db_arg=$(cygpath -m -- "$db" 2>/dev/null) || db_arg=$db ;; # MSYS skips paths with quotes
    *) db_arg=./$db ;;
  esac
  OUT=$(printf '%s\n' "$SQL" | sqlite3 -batch -bail -noheader -list "$db_arg" 2>&1)
  rc=$?
  OUT=${OUT//$'\r'/}
  [ "$rc" -eq 0 ] && return 0
  case $OUT in
    *"database is locked"* | *"database is busy"*) return 3 ;;
  esac
  return 1
}

for ((i = 1; i <= MAX_ATTEMPTS; i++)); do
  attempt
  RC=$?
  if [ "$RC" -eq 0 ]; then
    printf '{"saved":true,"session_context_id":%s}\n' "$OUT"
    exit 0
  fi
  [ "$RC" -eq 3 ] || break
  [ "$i" -lt "$MAX_ATTEMPTS" ] && sleep "$i"
done

echo "ctx-save: $OUT" >&2
[ "$RC" -eq 3 ] && echo "ctx-save: gave up after $MAX_ATTEMPTS attempts; nothing was saved" >&2
exit "$RC"
