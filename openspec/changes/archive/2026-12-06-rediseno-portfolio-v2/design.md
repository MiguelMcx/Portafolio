# Diseño técnico

## Context

El sitio actual ya está hecho con Astro y tiene versión en inglés en `/en/`. Se mantiene Astro: genera HTML estático, envía casi nada de JavaScript y permite colecciones de contenido tipadas. El diseño de referencia es la opción "H · Completa" del lienzo de diseño.

## Goals / Non-Goals

**Goals**
- Que en 10 segundos se entienda quién es Miguel, qué ha hecho y cómo contactarle.
- Todo el contenido en archivos Markdown o YAML, sin tocar componentes para añadir un proyecto.
- Lighthouse ≥ 95 en rendimiento, accesibilidad, buenas prácticas y SEO.
- Publicar la carpeta `openspec/` del propio sitio en `/specs`.

**Non-Goals**
- CMS, base de datos o backend.
- Animaciones pesadas, 3D o librerías de animación.
- Modo claro en esta versión (queda para un cambio posterior).

## Decisions

### Stack
- **Astro 7** con salida estática. Se descartó la 5: ya no recibe parches y `npm audit` marcaba 1 vulnerabilidad crítica y 3 altas; con la 7.4 da 0.
- **CSS propio con variables** en `src/styles/tokens.css`. Sin Tailwind, para que el diseño no parezca una plantilla y el CSS sea pequeño.
- **Fuentes**: Instrument Sans (texto) y JetBrains Mono (etiquetas), autoalojadas con `@fontsource` y `font-display: swap`.
- **Islas de JavaScript** solo para tres cosas: filtro de proyectos, sección activa del menú y brillo del cursor. Scripts en `<script>` de Astro, sin framework.

### Tokens de diseño
```
--bg: #111513;        /* fondo */
--surface: #18201c;   /* tarjeta en hover */
--border: #2c3b34;
--text: #a9b8b0;      /* cuerpo */
--text-strong: #e8efeb;
--muted: #8a9a92;
--accent: #9be7c4;    /* menta */
--accent-soft: #9be7c41a;
--warn: #f2c48d;      /* estados "en curso" / "planificado" */
```
Contraste: `--text` y `--muted` sobre `--bg` deben superar 4.5:1; se comprueba en la tarea 7.

### Layout
- Contenedor `max-width: 1260px`, dos columnas con flex-wrap. Columna izquierda `position: sticky; top: 0; height: 100dvh` solo a partir de 1024 px; en móvil se apila encima.
- Menú: `IntersectionObserver` sobre cada `<section>` para marcar la activa (línea que pasa de 28 a 64 px).

### Brillo del cursor
- Variables CSS `--x` y `--y` actualizadas en `pointermove` con `requestAnimationFrame`; fondo `radial-gradient(560px at var(--x) var(--y), rgb(155 231 196 / .07), transparent 70%)`.
- Desactivado con `prefers-reduced-motion: reduce` y en dispositivos sin puntero fino (`pointer: coarse`).

### Contenido
Colecciones en `src/content.config.ts` con esquemas Zod:
- `proyectos`: `nombre`, `orden`, `categorias` (`web` | `android` | `ia`), `estado`, `resumen`, `etiquetaDecision`, `decision`, `tags[]`, `captura`, `demo?`, `repo?`, `destacado`.
- `experiencia`: `rol`, `empresa`, `inicio`, `fin?`, `descripcion`, `tags[]`.
- `lab`: `titulo`, `estado` (`en-curso` | `planificado` | `hecho`), `descripcion`, `spec?` (URL a su carpeta openspec).
- `notas`: `titulo`, `fecha`, `resumen`, `borrador` (los borradores no se publican).
- Equipos del laboratorio en `src/data/equipos.yaml`: `nombre`, `hardware`, `modelo`, `tokensPorSegundo`.

### Filtro de proyectos
- Botones con `aria-pressed`. Cada tarjeta lleva `data-categorias`. Sin JavaScript se ven todos los proyectos.

### i18n
- Enrutado nativo de Astro: `es` por defecto en `/`, `en` en `/en/`. Textos de interfaz en `src/i18n/{es,en}.json`; el contenido de colecciones tiene campo opcional `en`.

### Publicación de las specs
- Script `scripts/copy-specs.mjs` en `prebuild` que copia `openspec/specs` a `public/specs` y genera un índice HTML simple.

## Risks / Trade-offs

- **Columna fija en pantallas bajas** → si la altura es menor de 700 px, la columna deja de ser sticky.
- **Brillo en equipos lentos** → se limita con `requestAnimationFrame` y se apaga en táctil.
- **Datos de ejemplo** → los tokens por segundo y capturas pendientes no se publican: el componente oculta lo que esté vacío en lugar de mostrar corchetes.

## Migration Plan

1. Crear el rediseño en la rama `v2`.
2. Pasar el contenido actual (Illo, Mainake, Point Counter, experimentos) a las colecciones.
3. Desplegar en una URL de previsualización, revisar y fusionar.
4. Rollback: volver a desplegar la rama principal anterior.

## Open Questions

- ¿Fechas exactas del DAM? (el CV dice sept. 2025 – jun. 2026).
- ¿URL pública de la demo de Illo y de Mainake XXI?
- ¿Qué equipos y modelos van en el laboratorio?
