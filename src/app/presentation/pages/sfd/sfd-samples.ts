/**
 * Code shown on the SFD page. It is the same in every language.
 * Agents, rules, skill and hooks come from the plugin itself, so the page always shows its real files.
 */
import architectureValidator from '../../../../../plugins/sfd/agents/architecture-validator.agent.md' with {
  loader: 'text',
};
import databaseArchitect from '../../../../../plugins/sfd/agents/database-architect.agent.md' with {
  loader: 'text',
};
import analyzer from '../../../../../plugins/sfd/agents/fullstack-code-analyzer.agent.md' with {
  loader: 'text',
};
import securityAuditor from '../../../../../plugins/sfd/agents/security-auditor.agent.md' with {
  loader: 'text',
};
import agentArchitect from '../../../../../plugins/sfd/agents/sfd-agent-architect.agent.md' with {
  loader: 'text',
};
import orchestrator from '../../../../../plugins/sfd/agents/technical-orchestrator.agent.md' with {
  loader: 'text',
};
import hooks from '../../../../../plugins/sfd/hooks/hooks.json';
import rules from '../../../../../plugins/sfd/rules/universal-rules.md' with { loader: 'text' };
import skill from '../../../../../plugins/sfd/skills/session-context/SKILL.md' with {
  loader: 'text',
};

/** Git may check files out with Windows line endings. */
const clean = (text: string): string => text.replaceAll('\r', '').trimEnd();

export const INTRO_EXAMPLE = `# @Agent{id:"code-reviewer",model:sonnet,color:green}

You are an expert code reviewer...

### Task@analyze[Analyze Code] → Task@report
**desc**: Perform comprehensive code analysis
**progress**: 25%
**action**: ANALYZE_CODE
**parallel_with**: [security, performance]

### Task@security[Security Audit] → Task@report
**desc**: Check for security vulnerabilities
**progress**: 50%
**action**: SECURITY_SCAN
**parallel_with**: [analyze, performance]

### Task@performance[Performance Review] → Task@report
**desc**: Evaluate performance characteristics
**progress**: 75%
**action**: PERFORMANCE_CHECK
**parallel_with**: [analyze, security]

### Task@report[Generate Report] → END
**desc**: Compile findings into actionable report
**progress**: 100%
**action**: GENERATE_REPORT
**depends**: [analyze, security, performance]

## ReviewResults[4]{category,issues,severity,risk}:
code_quality,3,medium,maintainability
security,1,high,production_risk
performance,2,low,optimization
documentation,0,none,compliance`;

export const UNIVERSAL_RULES_FULL = clean(rules);

const LAST_RULE = '**FORCED AND OBLIGATORY - NO EXCEPTIONS**';

/** One block per `##` section and the last line, in the order of `rules.sections` in the translation files. */
export const UNIVERSAL_RULES: readonly string[] = [
  ...UNIVERSAL_RULES_FULL.replace(LAST_RULE, '')
    .split(/^(?=## )/m)
    .slice(1)
    .map((section) => section.trimEnd()),
  LAST_RULE,
];

/** In the order of `config.install.clients` in the translation files. */
export const INSTALL_COMMANDS: readonly string[] = [
  `/plugin marketplace add Davidmctf/davidmctf.github.io
/plugin install sfd@davidmctf`,
  `copilot plugin marketplace add Davidmctf/davidmctf.github.io
copilot plugin install sfd@davidmctf`,
];

export const DIRECTORY_STRUCTURE = `📦<path/to/project>
 ┣ 📂.claude
 ┃ ┗ 📜context.sqlite
 ┣ ... more files with project code ...
 ┗ 📜AGENTS.md

📦sfd (plugin)
 ┣ 📂.claude-plugin
 ┃ ┗ 📜plugin.json
 ┣ 📂agents
 ┃ ┣ 📜architecture-validator.agent.md
 ┃ ┣ 📜database-architect.agent.md
 ┃ ┣ 📜fullstack-code-analyzer.agent.md
 ┃ ┣ 📜security-auditor.agent.md
 ┃ ┣ 📜sfd-agent-architect.agent.md
 ┃ ┗ 📜technical-orchestrator.agent.md
 ┣ 📂hooks
 ┃ ┣ 📜hooks.json
 ┃ ┗ 📜session-context.sh
 ┣ 📂rules
 ┃ ┗ 📜universal-rules.md
 ┗ 📂skills
   ┗ 📂session-context
     ┣ 📂scripts
     ┗ 📜SKILL.md`;

export interface CodeFile {
  filename: string;
  code: string;
}

/** In the order of `config.files` in the translation files. */
export const CONFIG_FILES: readonly (CodeFile & { open: boolean })[] = [
  { filename: 'universal-rules.md', open: true, code: UNIVERSAL_RULES_FULL },
  {
    filename: 'AGENTS.md',
    open: true,
    code: `# AGENTS.md

Guidelines for the agents that work in this repository. Stack: <"YOUR TECH STACK HERE">. Architecture: <"YOUR ARCHITECTURE HERE">.

## Commands

- **Build**: \`<build command>\`
- **Lint**: \`<lint command>\`
- **Test**: \`<test command>\`

## Project paths

- **Main app**: \`<path/to/main/file>\`
- **Tests**: \`<path/to/tests/>\`

## Conventions

- Code style, names and patterns that the agents must follow

## Agents

- Use technical-orchestrator for reviews that need several specialists
- Use fullstack-code-analyzer to analyze a file or a module
- The session is loaded and saved with the session-context skill, in \`.claude/context.sqlite\`

# NOTE (IMPORTANT): The content after this marker is project-specific. Decisions made while working are stored in the database, not in markdown.`,
  },
  { filename: 'fullstack-code-analyzer.agent.md', open: false, code: clean(analyzer) },
  {
    filename: 'schema.sql',
    open: true,
    code: `-- El plugin crea estas tablas la primera vez que guarda la sesión.
-- A mano: sqlite3 .claude/context.sqlite < schema.sql

CREATE TABLE IF NOT EXISTS session_context (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  date TEXT,
  summary TEXT,
  tasks_completed TEXT,
  files_modified TEXT,
  pending_tasks TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS session_notes (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  timestamp TEXT,
  note TEXT
);`,
  },
  {
    filename: 'adjustments.md',
    open: false,
    code: `# Configuración mínima requerida en AGENTS.md por proyecto

## ⚡ Solo 2 ajustes necesarios:

### 1. Stack tecnológico y arquitectura (línea 3)
\`<"YOUR TECH STACK HERE">\` → "Laravel", "Angular/TypeScript", "React" o "Python/FastAPI"

**Ejemplo Laravel:**
Guidelines for the agents that work in this repository. Stack: Laravel. Architecture: Hexagonal.

**Ejemplo Angular:**
Guidelines for the agents that work in this repository. Stack: Angular/TypeScript. Architecture: Clean Architecture.

### 2. Paths del proyecto (Project paths)

# Laravel (PHP):
- **Main app**: \`app/Http/Controllers/\`
- **Tests**: \`tests/\`

# Angular (TypeScript):
- **Main app**: \`src/app/app.ts\`
- **Tests**: \`src/**/*.spec.ts\`

# React (JavaScript):
- **Main app**: \`src/App.tsx\`
- **Tests**: \`src/**/*.test.tsx\`

# Python:
- **Main app**: \`app/main.py\`
- **Tests**: \`tests/\`

## 🤖 Lo que no escribas, los agentes lo buscan en el repositorio:

✅ Lenguajes y frameworks (manifiestos de dependencias)
✅ Comandos build/lint/test
✅ Convenciones y estructura de carpetas`,
  },
  { filename: 'SKILL.md', open: false, code: clean(skill) },
  { filename: 'hooks.json', open: false, code: JSON.stringify(hooks, null, 2) },
];

/** In the order of `agents.items` in the translation files. */
export const AGENT_EXAMPLES: readonly CodeFile[] = [
  { filename: 'fullstack-code-analyzer.agent.md', code: clean(analyzer) },
  { filename: 'technical-orchestrator.agent.md', code: clean(orchestrator) },
  { filename: 'sfd-agent-architect.agent.md', code: clean(agentArchitect) },
  { filename: 'security-auditor.agent.md', code: clean(securityAuditor) },
  { filename: 'database-architect.agent.md', code: clean(databaseArchitect) },
  { filename: 'architecture-validator.agent.md', code: clean(architectureValidator) },
];

/** In the order of `dictionary.patterns` in the translation files. */
export const PATTERN_EXAMPLES: readonly string[] = [
  `@Agent{id:"coordinator",model:sonnet,color:green}
### Task@delegate[Delegate Tasks] → Task@aggregate
**action**: COORDINATE
**parallel_with**: [analyze, security]`,
  `@Agent{id:"pipeline",model:haiku,color:blue}
### Step@1[Extract] → Step@2
### Step@2[Transform] → Step@3
### Step@3[Load] → END`,
  `@Agent{id:"security-auditor",model:sonnet,color:red}
### Task@scan[Security Scan] → Task@report
**action**: AUDIT_SECURITY
**focus**: [injection, auth, crypto]`,
];
