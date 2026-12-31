/** Markdown files imported as text, with `import text from './file.md' with { loader: 'text' }`. */
declare module '*.md' {
  const text: string;
  export default text;
}
