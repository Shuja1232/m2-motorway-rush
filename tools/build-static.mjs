// Builds a server-less copy of the game (solo play only) for static hosting such as GitHub Pages.
// Usage: node tools/build-static.mjs <output dir>
import fs from 'node:fs';
import path from 'node:path';

const out = path.resolve(process.argv[2] || 'dist');
fs.cpSync('public', out, { recursive: true });
fs.cpSync('node_modules/three/build', path.join(out, 'vendor/three/build'), { recursive: true });
fs.cpSync('node_modules/three/examples/jsm', path.join(out, 'vendor/three/examples/jsm'), { recursive: true });
fs.writeFileSync(path.join(out, '.nojekyll'), '');

// root-relative URLs break under a project sub-path, so make them relative
const edit = (file, fn) => fs.writeFileSync(file, fn(fs.readFileSync(file, 'utf8')));
for (const f of fs.readdirSync(out, { recursive: true })) {
  if (f.startsWith('vendor')) continue;
  const file = path.join(out, f);
  if (/\.(js|html)$/.test(f)) edit(file, (s) => s.replace(/(["'`])\/(models|assets|vendor|js|css)\//g, '$1./$2/'));
  else if (f.endsWith('.css')) edit(file, (s) => s.replace(/url\((["']?)\/(assets|models)\//g, 'url($1../$2/'));
}

// page links (Free Roam, Driving Test, back to menu) must stay inside the sub-path too
for (const f of fs.readdirSync(out, { recursive: true })) {
  if (f.startsWith('vendor') || !/\.(js|html)$/.test(f)) continue;
  edit(path.join(out, f), (s) => s
    .replace(/(["'])\/(city|test)\.html/g, '$1./$2.html')
    .replace(/href="\/"/g, 'href="./"')
    .replace(/location\.href = '\/'/g, "location.href = './'"));
}
// no game server on a static host: offer solo modes only
edit(path.join(out, 'index.html'), (s) => s.replace('</head>', '<style>#gm-mp,#gm-mp-panel{display:none!important}</style>\n</head>'));
edit(path.join(out, 'test.html'), (s) => s.replace('</head>', '<style>#mp-box,.section-label:has(+ #mp-box){display:none!important}</style>\n</head>'));
