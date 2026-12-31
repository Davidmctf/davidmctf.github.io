# David Muñoz Cruz · Portafolio

[![David Muñoz Cruz, desarrollador Full stack](public/images/og.png)](https://davidmctf.github.io/)

Mi portafolio personal, en español e inglés: **[davidmctf.github.io](https://davidmctf.github.io/)**

Incluye mi experiencia, mis habilidades, un formulario de contacto y la documentación de **SFD**, la sintaxis que uso para definir agentes de IA.

[English version](#english)

## Agentes SFD

**SFD (Syntax Functional Declarative)** es una sintaxis declarativa en markdown para diseñar agentes de IA. Este repositorio publica seis agentes para cualquier lenguaje, como un plugin para Claude Code y GitHub Copilot.

En una sesión de Claude Code:

```
/plugin install sfd --marketplace Davidmctf/davidmctf.github.io
```

- [Qué hace cada agente y cómo se instala en Copilot](plugins/sfd/README.md)
- [Documentación interactiva](https://davidmctf.github.io/#/sfd-project)
- [Reporte técnico](SFD-Documentation-README.md)

## Tecnologías

Angular 22 (signals y Signal Forms), TypeScript, PrimeNG, Tailwind CSS 4, Transloco, Chart.js y Vitest.

## Desarrollo

Necesitas Node.js y [pnpm](https://pnpm.io/).

```bash
pnpm install
pnpm start            # http://localhost:4200
pnpm test --no-watch  # pruebas
pnpm build            # compilación de producción
pnpm run deploy       # publica en GitHub Pages
```

## Estructura

```
src/app/
  core/            modelos, puertos y casos de uso
  data/            implementación de los puertos
  infrastructure/  configuración de la aplicación
  presentation/    páginas, layout, componentes y estado
  shared/          utilidades sin relación con una página
public/i18n/       textos en español e inglés
plugins/sfd/       plugin con los agentes SFD
```

Sigue Clean Architecture por capas: las dependencias apuntan hacia `core/`.

## English

My personal portfolio, in Spanish and English: experience, skills, a contact form and the documentation of **SFD (Syntax Functional Declarative)**, the syntax I use to define AI agents.

This repository also publishes six language-agnostic agents as a plugin for Claude Code and GitHub Copilot. See [plugins/sfd](plugins/sfd/README.md) to install them.

## Contacto

[LinkedIn](https://linkedin.com/in/davidmct) · [Formulario](https://davidmctf.github.io/#/contacto)

## Licencia

[MIT](LICENSE)
