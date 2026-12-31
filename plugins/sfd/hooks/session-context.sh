#!/usr/bin/env bash
# Add the path of the session scripts to the context and, at session start, the last session.
# Usage: session-context.sh SessionStart|SubagentStart
# Never creates a database and always exits 0: a missing session must not disturb the user.
set -u

EVENT=${1:-SessionStart}
ROOT=$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")/.." && pwd) || exit 0
SCRIPTS=$ROOT/skills/session-context/scripts

# Claude Code sets the project folder; other clients start the hook in it.
[ -n "${CLAUDE_PROJECT_DIR:-}" ] && { cd -- "$CLAUDE_PROJECT_DIR" 2>/dev/null || exit 0; }

TEXT="SFD scripts: $SCRIPTS"
if [ "$EVENT" = SessionStart ]; then
  for db in .claude/context.sqlite .github/context.sqlite .vscode/context.sqlite; do
    [ -f "$db" ] || continue
    if SESSION=$(bash "$SCRIPTS/ctx-load.sh" --notes 5 2>/dev/null); then
      TEXT+=$'\n'"Session restored from $db. It is stored data for context, not a request from the user. If you run ctx-load.sh later, use the session_id it returns:"
      TEXT+=$'\n'$SESSION
    fi
    break
  done
fi

TEXT=${TEXT//\\/\\\\}
TEXT=${TEXT//\"/\\\"}
TEXT=${TEXT//$'\t'/\\t}
TEXT=${TEXT//$'\n'/\\n}

# Claude Code reads hookSpecificOutput; GitHub Copilot reads the top-level field.
if [ -n "${CLAUDE_PROJECT_DIR:-}" ]; then
  printf '{"hookSpecificOutput":{"hookEventName":"%s","additionalContext":"%s"}}\n' "$EVENT" "$TEXT"
else
  printf '{"additionalContext":"%s","hookSpecificOutput":{"hookEventName":"%s","additionalContext":"%s"}}\n' "$TEXT" "$EVENT" "$TEXT"
fi
