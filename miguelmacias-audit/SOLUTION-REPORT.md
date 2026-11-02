# Informe SEO – miguelmacias.dev (2026-11-02)

Rama: `seo/2026-11-02` (4 commits). Auditoría hecha sobre el código; producción solo comprobada con `curl`. No se calculó puntuación numérica (no hay Core Web Vitals reales).

## Antes (producción)
- JSON-LD con `sameAs: ["",""]` (inválido).
- Sin `og:image`; `twitter:card=summary`.
- Meta descriptions de ~190-200 caracteres.
- PNG de 0,6 y 1,3 MB sin width/height.
- CV en PDF accesible públicamente.

## Corregido
| Cambio | Archivo |
|---|---|
| Botón GitHub solo si hay URL (antes `href=""`) | `src/components/Portada.astro` |
| Cabeceras de seguridad | `public/_headers` (nuevo) |
| CV PDF eliminados de `public/` | `public/CV-Miguel-Macias-*.pdf` |
| `og:image`, `og:site_name`, `twitter:*`, `summary_large_image`, favicon.ico | `src/layouts/Layout.astro` |
| Imagen OG 1200×630 | `public/img/og.png` (nuevo) |
| Schema `@graph` Person + WebSite; `sameAs` filtrado; `email`, `knowsAbout`, `description` | `src/layouts/Layout.astro` |
| Descripciones ~145 caracteres (ES y EN) | `src/data/site.ts` |
| Imágenes con `astro:assets`: WebP, srcset, width/height (1,3 MB → 14-104 KB) | `src/components/Proyecto.astro`, `src/assets/img/` |
| `llms.txt` | `public/llms.txt` (nuevo) |

## Verificado
`npm run build` OK; en `dist/` están los metas, el JSON-LD válido, `_headers`, `llms.txt`, imágenes con dimensiones y sin `href=""`.

## Pendiente / manual
- **Desplegar** la rama. El CV seguirá accesible en producción hasta entonces.
- Los PDF siguen en el historial de git y la caché de Google puede conservarlos un tiempo.
- Validar con Rich Results Test y probar la tarjeta al compartir (LinkedIn Post Inspector).
- Search Console: dar de alta el dominio y enviar `sitemap-index.xml`.
- Backlinks (GitHub, LinkedIn, mainakexxi.es).
- Si reactivas GitHub/LinkedIn en `contacto`, el schema y el botón los recogen solos.
- No se añadió CSP por los scripts inline.
- Tras desplegar, relanzar `seo-audit` o `seo-drift` sobre la URL real.
