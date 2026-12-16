import { mkdir, copyFile, readFile } from 'node:fs/promises';
const html = await readFile('index.html', 'utf8');
if (!html.includes('<html') || !html.includes('</html>')) throw new Error('Invalid HTML');
await mkdir('dist', { recursive: true });
await copyFile('index.html', 'dist/index.html');
console.log('Prepared standalone game in dist/index.html');
