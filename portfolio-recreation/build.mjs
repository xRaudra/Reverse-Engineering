import { dirname } from 'node:path';
import { copyFile, cp, mkdir, writeFile } from 'node:fs/promises';
import { dossierText } from './auxiliary.mjs';
import { routes, renderPage } from './pages.mjs';

await mkdir('dist', { recursive: true });
await cp('media', 'dist/media', { recursive: true });
for (const file of ['styles.css', 'interactions.js']) {
  await copyFile(file, `dist/${file}`);
}
for (const [route, page] of Object.entries(routes)) {
  const output = `dist/${route || 'index'}.html`;
  await mkdir(dirname(output), { recursive: true });
  await writeFile(output, renderPage(route, page));
}
await writeFile('dist/llms.txt', dossierText());
await writeFile('dist/404.html', renderPage('404', {
  title: 'Page not found',
  render: () => '<main class="work-index"><h1>Page not found.</h1><p><a href="/">Return home</a></p></main>',
}));
console.log(`Built ${Object.keys(routes).length} routes and a 404 page.`);
