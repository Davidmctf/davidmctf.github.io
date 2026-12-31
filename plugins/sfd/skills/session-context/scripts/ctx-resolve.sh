#!/usr/bin/env bash
# Resolve context.sqlite, create the universal schema if it is missing, print the path.
# Exit: 0 ok, 1 database error, 3 database locked, 127 sqlite3 missing.
set -u

if ! command -v sqlite3 >/dev/null 2>&1; then
  echo "ctx-resolve: sqlite3 not found in PATH; install it to use session-context" >&2
  exit 127
fi

DB=""
if [ -n "${CTX_DB:-}" ]; then
  DB=$CTX_DB
  # C:\dir\file -> C:/dir/file, so dirname works in Git Bash
  [[ $DB =~ ^[A-Za-z]:\\ ]] && DB=${DB//\\//}
else
  for candidate in .claude/context.sqlite .github/context.sqlite .vscode/context.sqlite; do
    if [ -f "$candidate" ]; then
      DB=$candidate
      break
    fi
  done
  DB=${DB:-.claude/context.sqlite}
fi

if [ ! -f "$DB" ]; then
  mkdir -p -- "$(dirname -- "$DB")" || exit 1
fi

# sqlite3 reads an argument that starts with "." as a dot-command, so anchor relative paths.
case $DB in
  [A-Za-z]:*) DB_ARG=$DB ;;
  /*) DB_ARG=$(cygpath -m -- "$DB" 2>/dev/null) || DB_ARG=$DB ;; # MSYS skips paths with quotes
  *) DB_ARG=./$DB ;;
esac

run_sql() {
  local out rc
  out=$(printf '.timeout 5000\n%s\n' "$1" | sqlite3 -batch -bail -noheader -list "$DB_ARG" 2>&1)
  rc=$?
  out=${out//$'\r'/}
  if [ "$rc" -ne 0 ]; then
    echo "ctx-resolve: $out" >&2
    case $out in
      *"database is locked"* | *"database is busy"*) exit 3 ;;
    esac
    exit 1
  fi
  REPLY=$out
}

# Check first: an existing, complete DB must not need a write lock.
run_sql "SELECT count(*) FROM sqlite_master WHERE type='table' AND name IN ('session_context','session_notes');"
if [ "$REPLY" != 2 ]; then
  run_sql "BEGIN IMMEDIATE;
CREATE TABLE IF NOT EXISTS session_context(
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  date TEXT,
  summary TEXT,
  tasks_completed TEXT,
  files_modified TEXT,
  pending_tasks TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE IF NOT EXISTS session_notes(
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  timestamp TEXT,
  note TEXT
);
COMMIT;"
fi

printf '%s\n' "$DB"
