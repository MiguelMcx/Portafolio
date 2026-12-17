// Copia openspec/specs a public/specs para poder abrir cada spec.md en bruto.
// Las páginas bonitas (/specs/ y /specs/<capacidad>/) las genera Astro desde la colección "specs".
import { cpSync, existsSync, mkdirSync, rmSync } from 'node:fs';

const src = 'openspec/specs';
const out = 'public/specs';
rmSync(out, { recursive: true, force: true });
if (!existsSync(src)) process.exit(0);
mkdirSync(out, { recursive: true });
cpSync(src, out, { recursive: true, filter: (f) => !f.endsWith('.gitkeep') });
