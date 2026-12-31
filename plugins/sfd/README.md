# SFD: agents for any project

Six language-agnostic agents written in **SFD (Syntax Functional Declarative) 3.2**, with session memory in SQLite. One package for Claude Code and GitHub Copilot.

[Documentation of the language](https://davidmctf.github.io/#/sfd-project) · [Versión en español](#en-español)

## Agents

| Agent                     | What it does                                                              | Changes your code      |
| ------------------------- | ------------------------------------------------------------------------- | ---------------------- |
| `technical-orchestrator`  | Splits a request between the other agents and joins their results         | No                     |
| `fullstack-code-analyzer` | Complexity, code smells, basic security and performance                   | No                     |
| `security-auditor`        | Authentication, injection, secrets and dependencies, with CWE and OWASP   | No                     |
| `database-architect`      | Schemas, migrations, queries and indexes; proposes changes as text        | No                     |
| `architecture-validator`  | Compares the code with the architecture that the project itself documents | No                     |
| `sfd-agent-architect`     | Creates, validates and converts agents written in SFD                     | Only agent definitions |

They take the language, framework and conventions from your `AGENTS.md` or `CLAUDE.md`, or from the repository.

## Install

You need `bash` and [`sqlite3`](https://sqlite.org/download.html) in the PATH. Without `sqlite3` the agents work, but save nothing.

**Claude Code**

```
/plugin marketplace add Davidmctf/davidmctf.github.io
/plugin install sfd@davidmctf
```

**GitHub Copilot CLI**

```bash
copilot plugin marketplace add Davidmctf/davidmctf.github.io
copilot plugin install sfd@davidmctf
```

**Copilot in VS Code**: run _Chat: Install Plugin from Source_ with a local copy of this folder, or add `Davidmctf/davidmctf.github.io` to `chat.plugins.marketplaces`.

## Use

Ask for a review in your own words, or start a session with the orchestrator:

```bash
claude --agent sfd:technical-orchestrator
```

## What it stores and runs

- **Session**: `.claude/context.sqlite` in your project, created the first time an agent saves. It holds summaries, pending work and notes, never credentials. Add it to `.gitignore`.
- **Hooks**: at session start, a script reads the last saved session if there is one; when an SFD agent starts, it gives the agent the path of the scripts. Neither creates files or uses the network.

## Structure

```
.claude-plugin/plugin.json   manifest
agents/                      the six agents
skills/session-context/      loads and saves the session
hooks/                       restores the session when you start
rules/universal-rules.md     rules that the agents follow
```

## En español

Seis agentes para cualquier lenguaje, escritos en **SFD 3.2**, con memoria de sesión en SQLite. Funcionan con Claude Code y GitHub Copilot.

Toman el lenguaje, el framework y las convenciones de tu `AGENTS.md` o `CLAUDE.md`, y responden en tu idioma. Ninguno modifica tu código; `sfd-agent-architect` solo escribe archivos de agentes. Se instalan con los comandos de [Install](#install), y necesitan `bash` y `sqlite3`.

## License

MIT
