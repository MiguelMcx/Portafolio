# Rediseño del portfolio (v2)

## Why

El portfolio actual de miguelmacias.dev no transmite el perfil: parece una plantilla, no cuenta el recorrido (de técnico de hardware a DAM y ahora IA) y no enseña el trabajo con IA, que es el diferencial. Los responsables de contratación miran un portfolio en segundos y buscan proyectos desplegados, decisiones propias y pruebas de cómo se usa la IA.

## What Changes

- Nuevo layout de dos columnas: cabecera fija a la izquierda (nombre, rol, disponibilidad, menú con sección activa, CV y redes) y contenido a la derecha.
- Sección **Sobre mí** con el recorrido real: SMR, VivaTech, Solutia, DAM, ViewNext (IBM), Rewe Digital, especialización en IA y Big Data.
- Sección **Experiencia** con fechas, rol, empresa, descripción y etiquetas.
- Sección **Proyectos** con filtro (Todos, Web, Android, IA). Cada proyecto muestra miniatura, estado, "mi parte" o decisión técnica y tecnologías. Contenido en colecciones de Astro.
- Sección **Laboratorio de IA**: terminal con los equipos y modelos locales, y tarjetas de proyectos en curso o planificados, cada uno enlazando su carpeta `openspec/`.
- Sección **Notas**: un post por decisión técnica, en Markdown.
- Contacto con disponibilidad inmediata, Málaga o remoto, inglés B1.
- Efectos: brillo que sigue al cursor y tarjetas que se iluminan al pasar el ratón, ambos desactivados con `prefers-reduced-motion`.
- Español por defecto y versión inglesa en `/en/`.
- **BREAKING**: se sustituye el diseño y la estructura de contenido actuales.

## Capabilities

### New Capabilities
- `layout`: estructura de dos columnas, navegación, tema visual, efectos y accesibilidad.
- `perfil`: sobre mí, experiencia, formación y contacto.
- `proyectos`: listado filtrable de proyectos desde una colección de contenido.
- `laboratorio-ia`: escaparate de los proyectos de IA local y OpenSpec.
- `notas`: blog de decisiones técnicas.
- `i18n-seo`: idiomas, metadatos, datos estructurados y rendimiento.

### Modified Capabilities
- Ninguna (no hay specs previas).

## Impact

- Código: reescritura de `src/pages`, `src/layouts` y `src/components` del proyecto Astro.
- Contenido: nuevas colecciones `proyectos`, `experiencia`, `lab` y `notas` en `src/content`.
- Recursos: capturas de proyectos, foto y CV en PDF (los aporta Miguel).
- Despliegue: mismo dominio y mismo hosting.
