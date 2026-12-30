/**
 * Builds src/assets/material-symbols.woff2 with only the icons the app uses. The full font is 4 MB.
 *
 * An icon counts as used when its exact name appears in src/app as a quoted string or as the text
 * of an element. Runs before `pnpm start` and `pnpm build`; does nothing if the list is the same.
 */
import { globSync, readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const root = new URL('..', import.meta.url);
const FONT = new URL('src/assets/material-symbols.woff2', root);
const LIST = new URL('src/assets/material-symbols.json', root);

const read = (path) => readFileSync(path, 'utf8');
const packageFile = (name) => require.resolve(`material-symbols/${name}`);

const known = new Set(read(packageFile('index.d.ts')).match(/(?<=^ {2}")\w+(?=")/gm));
const icons = new Set();
for (const file of globSync('src/app/**/*.{ts,html}', { cwd: root })) {
  if (file.endsWith('.spec.ts')) continue;
  for (const [name] of read(new URL(file.replaceAll('\\', '/'), root)).matchAll(
    /(?<=['"])\w+(?=['"])|(?<=>\s*)\w+(?=\s*<)/g,
  )) {
    if (known.has(name)) icons.add(name);
  }
}

const { version } = JSON.parse(read(packageFile('package.json')));
const list = JSON.stringify({ version, icons: [...icons].sort() }, null, 2) + '\n';

let current = '';
try {
  readFileSync(FONT);
  current = read(LIST).replaceAll('\r\n', '\n');
} catch {
  // First run
}

if (current !== list) {
  const { default: subsetFont } = await import('subset-font');
  const hb = await import('harfbuzzjs');

  // The app only uses the default look of the icons, so the variable axes can go
  const sfnt = await subsetFont(
    readFileSync(packageFile('material-symbols-outlined.woff2')),
    undefined,
    {
      keepAllGlyphs: true,
      targetFormat: 'sfnt',
      variationAxes: { FILL: 0, GRAD: 0, opsz: 24, wght: 400 },
    },
  );

  const face = new hb.Face(new hb.Blob(new Uint8Array(sfnt)));
  const font = new hb.Font(face);
  const characters = new Map();
  for (const unicode of face.collectUnicodes()) {
    characters.set(font.nominalGlyph(unicode), String.fromCodePoint(unicode));
  }

  // Icons are ligatures: the name is written as text and the font draws one glyph
  let text = [...icons].join('');
  for (const name of icons) {
    const buffer = new hb.Buffer();
    buffer.addText(name);
    buffer.guessSegmentProperties();
    hb.shape(font, buffer);
    const glyphs = buffer.getGlyphInfos();
    const character = characters.get(glyphs[0].codepoint);
    if (glyphs.length !== 1 || !character) throw new Error(`No glyph for the icon "${name}"`);
    text += character;
  }

  // Without closure: otherwise the letters would bring every icon that can be spelled with them
  const subset = await subsetFont(sfnt, text, { targetFormat: 'woff2', noLayoutClosure: true });
  writeFileSync(FONT, subset);
  writeFileSync(LIST, list);
  console.log(`Icon font: ${icons.size} icons, ${(subset.length / 1024).toFixed(1)} kB`);
}
