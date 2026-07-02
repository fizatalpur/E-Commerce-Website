import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const htmlPath = path.resolve(__dirname, '../../../Design/index.html');
const html = fs.readFileSync(htmlPath, 'utf8');
const bodyMatch = html.match(/<body>([\s\S]*)<\/body>/);
if (!bodyMatch) {
  console.error('No body found');
  process.exit(1);
}

let body = bodyMatch[1];
body = body.replace(/<script[\s\S]*?<\/script>/gi, '');
body = body.replace(/\sclass=/g, ' className=');
body = body.replace(/\sfor=/g, ' htmlFor=');
body = body.replace(/\sdatetime=/g, ' dateTime=');
body = body.replace(/&dollar;/g, '{$}');
body = body.replace(/<!--([\s\S]*?)-->/g, (m, c) => (c.trim() ? `{/*${c.trim()}*/}` : ''));

['img', 'input', 'br', 'hr'].forEach((tag) => {
  body = body.replace(new RegExp(`<${tag}([^>/]*[^/])>`, 'gi'), `<${tag}$1 />`);
});

body = body.replace(/<ion-icon/g, '<IonIcon');
body = body.replace(/<\/ion-icon>/g, '</IonIcon>');

const markers = [
  { name: 'NewsletterModal', start: 'MODAL', end: 'NOTIFICATION TOAST' },
  { name: 'Header', start: 'HEADER', end: 'MAIN' },
  { name: 'MainContent', start: 'MAIN', end: 'FOOTER' },
  { name: 'Footer', start: 'FOOTER', end: 'custom js link' },
];

function extractBetween(text, startLabel, endLabel) {
  const startRe = new RegExp(`\\{\\/\\*\\s*-\\s*${startLabel}\\s*\\*\\/\\}`, 'i');
  const endRe = new RegExp(`\\{\\/\\*\\s*-\\s*${endLabel}\\s*\\*\\/\\}`, 'i');
  const startIdx = text.search(startRe);
  const endIdx = text.search(endRe);
  if (startIdx === -1 || endIdx === -1 || endIdx <= startIdx) return null;
  return text.slice(startIdx, endIdx).trim();
}

const overlay = body.match(/<div className="overlay"[\s\S]*?<\/div>/)?.[0] || '';

const outDir = path.resolve(__dirname, '../src/components/home');
fs.mkdirSync(outDir, { recursive: true });

for (const { name, start, end } of markers) {
  const chunk = extractBetween(body, start, end);
  if (!chunk) {
    console.warn(`Missing section: ${name}`);
    continue;
  }
  const content = name === 'Header' ? `${overlay}\n\n${chunk}` : chunk;
  const file = `import IonIcon from '../IonIcon';\n\nexport default function ${name}() {\n  return (\n    <>\n${content}\n    </>\n  );\n}\n`;
  fs.writeFileSync(path.join(outDir, `${name}.jsx`), file);
  console.log('Wrote', name, content.length);
}
