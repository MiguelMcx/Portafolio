# Tareas

## 1. Base del proyecto
- [x] 1.1 Crear la rama `v2` y instalar Astro (versión 7: la 5 ya no recibe parches de seguridad).
- [x] 1.2 Instalar `@fontsource/instrument-sans` y `@fontsource/jetbrains-mono`.
- [x] 1.3 Crear `src/styles/tokens.css` con los tokens de design.md y `src/styles/global.css` (reset, tipografía, foco visible, `prefers-reduced-motion`).
- [x] 1.4 Configurar i18n en `astro.config.mjs` (`es` por defecto, `en` en `/en/`) y crear `src/i18n/es.json` y `en.json`.

## 2. Contenido
- [x] 2.1 Definir las colecciones `proyectos`, `experiencia`, `lab` y `notas` con Zod en `src/content.config.ts`.
- [x] 2.2 Crear las entradas de experiencia: Rewe Digital, ViewNext (IBM), Solutia, VivaTech.
- [x] 2.3 Crear las entradas de proyectos: Illo Un Campero, Mainake XXI, Point Counter, Blurred Faces, Captación con n8n.
- [x] 2.4 Crear las entradas del laboratorio y `src/data/equipos.yaml`.
- [x] 2.5 Añadir capturas optimizadas con `astro:assets` y `public/CV-Miguel-Macias-ES.pdf`. La foto queda fuera por ahora (decisión de Miguel); la cabecera la mostrará si existe `src/assets/img/foto.*`.

## 3. Layout y navegación
- [x] 3.1 Crear `BaseLayout.astro` con metadatos, fuentes y enlace "Saltar al contenido".
- [x] 3.2 Crear `Sidebar.astro`: nombre, rol, bio corta, disponibilidad, menú, botón de CV y redes.
- [x] 3.3 Script de sección activa con `IntersectionObserver`.
- [x] 3.4 Sticky solo en ≥1024 px de ancho y ≥700 px de alto; apilado en móvil.

## 4. Secciones
- [x] 4.1 `SobreMi.astro` con el recorrido.
- [x] 4.2 `Experiencia.astro` + `ExperienciaItem.astro`, ordenada de más reciente a más antigua.
- [x] 4.3 `Proyectos.astro` + `ProyectoCard.astro` + filtro con `aria-pressed`.
- [x] 4.4 `Laboratorio.astro`: terminal desde `equipos.yaml` y tarjetas de `lab`.
- [x] 4.5 `Notas.astro` con lista y página `notas/[slug].astro`.
- [x] 4.6 `Contacto.astro` y pie con enlace a `/specs`.

## 5. Efectos
- [x] 5.1 Brillo del cursor con variables CSS y `requestAnimationFrame`.
- [x] 5.2 Hover de tarjetas (fondo, borde y color del título).
- [x] 5.3 Desactivar ambos con `prefers-reduced-motion` y en `pointer: coarse`.

## 6. SEO y publicación de specs
- [x] 6.1 Título, descripción, Open Graph y `hreflang` por página.
- [x] 6.2 JSON-LD `Person` con nombre, rol, ubicación y `sameAs` (GitHub, LinkedIn).
- [x] 6.3 `@astrojs/sitemap` y `robots.txt`.
- [x] 6.4 Script `scripts/copy-specs.mjs` en `prebuild` para publicar `/specs`.

## 7. Verificación
- [x] 7.1 `openspec validate rediseno-portfolio-v2 --strict` sin errores.
- [x] 7.2 Lighthouse ≥ 95 en las cuatro categorías, en móvil y escritorio.
- [x] 7.3 Navegación completa solo con teclado y contraste ≥ 4.5:1 en todo el texto.
- [x] 7.4 Revisar en 375 px, 768 px, 1280 px y 1440 px.
- [x] 7.5 Comprobar que el filtro funciona y que sin JavaScript se ven todos los proyectos.
- [x] 7.6 Desplegar previsualización, revisar y fusionar.
- [x] 7.7 `openspec archive rediseno-portfolio-v2`.
