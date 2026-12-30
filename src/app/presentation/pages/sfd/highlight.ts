export type TokenKind = 'plain' | 'heading' | 'comment' | 'key' | 'node' | 'string' | 'arrow';

export interface Token {
  kind: TokenKind;
  text: string;
}

const PATTERN = new RegExp(
  [
    '(?<heading>^#{1,3} .*$)',
    '(?<comment>^--.*$)',
    '(?<key>\\*\\*[^*\\n]+\\*\\*)',
    '(?<node>@Agent|\\b(?:Task|Step)@\\w+)',
    '(?<string>"[^"\\n]*")',
    '(?<arrow>→|->)',
  ].join('|'),
  'gm',
);

/** Splits SFD, markdown or SQL code for coloring. Joining the texts gives the same code back. */
export function highlight(code: string): Token[] {
  const tokens: Token[] = [];
  let end = 0;
  for (const match of code.matchAll(PATTERN)) {
    if (match.index > end) tokens.push({ kind: 'plain', text: code.slice(end, match.index) });
    const [kind] = Object.entries(match.groups!).find(([, text]) => text !== undefined)!;
    tokens.push({ kind: kind as TokenKind, text: match[0] });
    end = match.index + match[0].length;
  }
  if (end < code.length) tokens.push({ kind: 'plain', text: code.slice(end) });
  return tokens;
}
