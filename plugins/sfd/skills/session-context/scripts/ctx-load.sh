#!/usr/bin/env bash
# Print the session context as one JSON object.
# Usage: ctx-load.sh [--notes N]
# Exit: 0 ok, 1 database error, 2 bad arguments, 3 database locked, 127 sqlite3 missing.
set -u

SCRIPT_DIR=$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")" && pwd) || exit 1

usage_error() {
  echo "ctx-load: $1" >&2
  echo "usage: ctx-load.sh [--notes N]" >&2
  exit 2
}

NOTES=10
while [ $# -gt 0 ]; do
  case $1 in
    --notes)
      [ $# -ge 2 ] || usage_error "--notes needs a value"
      [[ $2 =~ ^[0-9]{1,9}$ ]] || usage_error "--notes must be a non-negative integer"
      NOTES=$2
      shift 2
      ;;
    *) usage_error "unknown argument: $1" ;;
  esac
done

DB=$(bash "$SCRIPT_DIR/ctx-resolve.sh") || exit $?

case $DB in
  [A-Za-z]:*) DB_ARG=$DB ;;
  /*) DB_ARG=$(cygpath -m -- "$DB" 2>/dev/null) || DB_ARG=$DB ;; # MSYS skips paths with quotes
  *) DB_ARG=./$DB ;;
esac

hex8() { od -An -N4 -tx1 /dev/urandom | tr -d ' \r\n'; }

q="'"
DB_SQL=${DB//$q/$q$q}
SESSION_ID="sess-$(hex8)"
NEW_PROJECT="proj-$(hex8)"
HEX='[0-9a-f][0-9a-f][0-9a-f][0-9a-f][0-9a-f][0-9a-f][0-9a-f][0-9a-f]'

OUT=$(sqlite3 -batch -bail -noheader -list "$DB_ARG" 2>&1 <<SQL
.timeout 5000
WITH known(pid) AS (
  SELECT pid FROM (
    SELECT id, substr(note, instr(note, 'project=proj-') + 8, 13) AS pid
    FROM session_notes
    WHERE instr(note, 'project=proj-') > 0
  )
  WHERE pid GLOB 'proj-$HEX'
  ORDER BY id DESC LIMIT 1
)
SELECT json_object(
  'db', '$DB_SQL',
  'session_id', '$SESSION_ID',
  'project_id', coalesce((SELECT pid FROM known), '$NEW_PROJECT'),
  'project_is_new', json(CASE WHEN EXISTS (SELECT 1 FROM known) THEN 'false' ELSE 'true' END),
  'last_session', json((
    SELECT json_object(
      'id', id, 'date', date, 'summary', summary,
      'tasks_completed', tasks_completed, 'files_modified', files_modified,
      'pending_tasks', pending_tasks, 'created_at', created_at)
    FROM session_context ORDER BY id DESC LIMIT 1)),
  'notes', json((
    SELECT json_group_array(json_object('id', id, 'timestamp', timestamp, 'note', note))
    FROM (SELECT id, timestamp, note FROM session_notes ORDER BY id DESC LIMIT $NOTES)))
);
SQL
)
RC=$?
OUT=${OUT//$'\r'/}

if [ "$RC" -ne 0 ]; then
  echo "ctx-load: $OUT" >&2
  case $OUT in
    *"database is locked"* | *"database is busy"*) exit 3 ;;
  esac
  exit 1
fi
printf '%s\n' "$OUT"
