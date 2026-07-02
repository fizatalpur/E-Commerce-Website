import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const dir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../src/components/home');

for (const file of fs.readdirSync(dir)) {
  if (!file.endsWith('.jsx')) continue;
  const filePath = path.join(dir, file);
  let content = fs.readFileSync(filePath, 'utf8');
  content = content.replace(/\{\$\}/g, '$');
  content = content.replace(/<img([^>]*?)>/gi, (match, attrs) => {
    if (match.endsWith('/>')) return match;
    return `<img${attrs} />`;
  });
  fs.writeFileSync(filePath, content);
  console.log('Fixed', file);
}
