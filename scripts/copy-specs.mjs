// Publica openspec/specs en public/specs con un índice HTML sencillo.
import { cpSync, existsSync, mkdirSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const src = 'openspec/specs';
const out = 'public/specs';
rmSync(out, { recursive: true, force: true });
if (!existsSync(src)) process.exit(0);
mkdirSync(out, { recursive: true });
cpSync(src, out, { recursive: true, filter: (f) => !f.endsWith('.gitkeep') });

const caps = readdirSync(src, { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => d.name);
const items = caps.map((c) => `<li><a href="${c}/spec.md">${c}</a></li>`).join('\n      ');
writeFileSync(
  join(out, 'index.html'),
  `<!doctype html>
<html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Specs · Miguel Macías</title>
<style>body{background:#111513;color:#a9b8b0;font:1rem/1.7 system-ui,sans-serif;max-width:40rem;margin:4rem auto;padding:0 1.5rem}a{color:#9be7c4}h1{color:#e8efeb}</style></head>
<body><main><h1>Specs de este sitio</h1>
<p>Capacidades del sitio, escritas con OpenSpec.</p>
<ul>
      ${items}
</ul>
<p><a href="/">← Volver</a></p></main></body></html>
`,
);
