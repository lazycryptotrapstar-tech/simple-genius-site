/**
 * Build-time prerender: injects the server-rendered page into dist/index.html.
 *
 * Runs after `vite build` (client) and `vite build --ssr` (server bundle in
 * dist-server/). Fails the build loudly if the render or injection fails —
 * never ship an empty page silently.
 */
import { readFileSync, writeFileSync, rmSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const root = new URL('..', import.meta.url);
const indexPath = fileURLToPath(new URL('dist/index.html', root));

const { render, renderStructuredData } = await import(new URL('dist-server/entry-server.js', root).href);
const appHtml = render();
const jsonLd = renderStructuredData();

if (!appHtml || appHtml.length < 1000) {
  throw new Error(`prerender: suspiciously short render output (${appHtml.length} chars)`);
}

const marker = '<div id="root"></div>';
const ldMarker = '<!-- structured-data -->';
const doc = readFileSync(indexPath, 'utf8');
if (!doc.includes(marker)) {
  throw new Error('prerender: could not find <div id="root"></div> in dist/index.html');
}
if (!doc.includes(ldMarker)) {
  throw new Error('prerender: could not find <!-- structured-data --> in dist/index.html');
}
// Every JSON-LD block must parse, or the build fails.
for (const m of jsonLd.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
  JSON.parse(m[1]);
}

writeFileSync(
  indexPath,
  // Function replacers: a string replacement would expand "$$", "$&" and "$'"
  // inside prices and copy (priceRange "$$$" would silently become "$$").
  doc.replace(ldMarker, () => jsonLd).replace(marker, () => `<div id="root">${appHtml}</div>`),
);
rmSync(fileURLToPath(new URL('dist-server', root)), { recursive: true, force: true });

console.log(`prerender: injected ${appHtml.length} chars of static HTML into dist/index.html`);
