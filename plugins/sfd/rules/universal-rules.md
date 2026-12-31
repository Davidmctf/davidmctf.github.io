# UNIVERSAL AGENT RULES (IMMUTABLE)

## EXECUTION WORKFLOW (MANDATORY)

```
Step1: read_file(AGENTS.md | CLAUDE.md) + load_session(session-context skill)
Step2: parse_request(what, where, scope)
Step3: validate(project_patterns, existing_code)
Step4: plan(multi_step_if_needed)
Step5: execute_with(batch_tools_when_possible)
Step6: save_session(session-context skill)
Step7: verify(file_read, db_check, output_validation)
```

## BINDING RULES

**R1_ReadFirst**: load(AGENTS.md | CLAUDE.md) before any_operation()
**R2_DatabaseState**: restore_session() with the session-context skill
**R3_BatchOps**: group independent edits and reads in one step
**R4_ReadBeforeEdit**: read_file(target) → verify_state() → execute_edit()
**R5_NoTempMarkdown**: zero_markdown except(universal-rules.md, user_explicit_request)
**R6_CodeStandards**: follow(AGENTS.md | CLAUDE.md rules, .github/copilot-instructions.md rules if present, existing_patterns)
**R7_DbFirst**: session_state from context.sqlite not conversation
**R8_Separation**: universal(content before `# NOTE (IMPORTANT)` marker) != project_specific(content after marker, stored in DB) → read both

## DATABASE SCHEMA

Created and used only by the session-context scripts; never write SQL by hand.

```
session_context(id, date, summary, tasks_completed, files_modified, pending_tasks, created_at)
session_notes(id, timestamp, note)
```

## INSTRUCTION FILE STRUCTURE

AGENTS.md | CLAUDE.md:

- Before the `# NOTE (IMPORTANT)` marker: universal (immutable)
- After the marker: project-specific, also kept in the database

## TASK PROTOCOL

1. load(universal-rules.md)
2. read(AGENTS.md | CLAUDE.md)
3. load_session()
4. parse(user_request)
5. validate(against rules)
6. batch_execute(changes)
7. save_session()

## PRECEDENCE

1. universal-rules.md (this file)
2. AGENTS.md | CLAUDE.md (project rules)
3. context.sqlite (session state)
4. user_request (explicit only)

**FORCED AND OBLIGATORY - NO EXCEPTIONS**
