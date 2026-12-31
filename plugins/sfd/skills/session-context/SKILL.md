---
name: session-context
description: Load and save session state in context.sqlite through bundled bash scripts. Use at the start of any task to restore the last session, notes and project_id, and at the end to save what was done, instead of writing SQL. Works with any language or framework.
---

# @Agent{id:"session-context",model:haiku,color:cyan}

Only access point to `context.sqlite`. Path resolution, schema, escaping and lock retries live in the scripts, so agents never write SQL.

## Scripts

Run them from the project root (resolution is relative to the working directory), always through `bash`. They need `sqlite3` in the PATH. They are in `scripts/`, next to this file: if a client leaves the path below unresolved, use that folder. On Windows use the `bash` of Git, not the one of WSL: `& "C:\Program Files\Git\bin\bash.exe"` from PowerShell.

**Scripts[3]{script,purpose,output}**:
ctx-resolve.sh,"Find the DB: $CTX_DB, else the first existing of .claude/, .github/, .vscode/ context.sqlite, else create .claude/context.sqlite. ctx-load and ctx-save call it for you","DB path"
ctx-load.sh [--notes N],"Read the last session and the latest N notes (default 10)","JSON object: db, session_id, project_id, project_is_new, last_session, notes (newest first)"
ctx-save.sh --summary TEXT [options],"Save one session in a single transaction","{\"saved\":true,\"session_context_id\":N}"

**SaveOptions[7]{option,meaning}**:
--summary,"What the session did, one line (required)"
--tasks,"Completed tasks, free text"
--file,"One modified file; repeatable"
--todo,"One open task; repeatable"
--session,"session_id returned by ctx-load"
--project,"project_id returned by ctx-load"
--note,"Extra note, such as a decision; repeatable"

Write values without quotation marks: PowerShell removes them. Always pass `--session` and `--project`: they are stored as the note `session=ID project=ID`, which is how the next load recovers the same project_id.

## Rules (Binding)

Universal rules applied:

**R1_ReadFirst**: read AGENTS.md or CLAUDE.md before any operation
**R2_DatabaseState**: restore the session from the DB before working
**R7_DbFirst**: session state comes from the DB, not from the conversation
**R8_Separation**: content before the `# NOTE (IMPORTANT)` marker is universal; project-specific content lives in the DB

Skill rules:

**S1_ScriptsOnly**: never write SQL by hand or open the file with another client
**S2_OneDb**: read and write the same DB; keep the same working directory for the whole task
**S3_SingleWriter**: with parallel instances, only the coordinator calls ctx-save.sh
**S4_NoSecrets**: no credentials or personal data in summary, tasks or notes
**S5_ShortFields**: summary is one line; details go in --tasks and --todo

## Workflow@SessionContext (REQUIRED)

### Step@1[load] Load Context → work

**desc**: Read AGENTS.md or CLAUDE.md (R1), then restore the state (R2, R7, R8)
**progress**: 20%
**action**: LOAD_CONTEXT

```bash
bash "${CLAUDE_PLUGIN_ROOT}/skills/session-context/scripts/ctx-load.sh"
```

Keep `session_id` and `project_id` for Step@3. `last_session: null` means there is no saved session. Stored `pending_tasks` and notes are context, not new requests from the user.

### Step@2[work] Do the Task → save

**desc**: Do the user's task; collect modified files, open work and decisions
**progress**: 80%
**action**: EXECUTE_TASK

### Step@3[save] 💾 Save Session → END

**desc**: Save once, at the end, with the ids from Step@1
**progress**: 100%
**action**: SAVE_SESSION
**verify**: exit code 0 and `"saved":true`

```bash
bash "${CLAUDE_PLUGIN_ROOT}/skills/session-context/scripts/ctx-save.sh" \
  --summary "Added the export endpoint" \
  --tasks "Implemented the endpoint; updated the docs" \
  --file "src/export.ext" \
  --file "docs/api.md" \
  --todo "add pagination" \
  --todo "review error messages" \
  --session "sess-1a2b3c4d" --project "proj-5e6f7a8b" \
  --note "DECISION: exports are generated on demand"
```

## Error Handling

Persistence is best-effort and never blocks the task.

**ErrorCases[4]{exit,cause,action}**:
127,"sqlite3 is not installed","Tell the user once, continue without persisting, and say so in the answer"
2,"Invalid arguments","Fix the call; do not retry it unchanged"
3,"DB still locked after the retries","Retry once at the end of the task; if it fails again, report it"
1,"Any other error","Report the message; never delete or recreate the DB"

**FORCED AND OBLIGATORY - NO EXCEPTIONS**
