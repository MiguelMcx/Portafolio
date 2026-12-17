# Proposal: Rediseño del portfolio

## Why

El portfolio actual funciona y es rápido (Lighthouse móvil 100 en rendimiento,
accesibilidad y SEO), pero visualmente es genérico: fondo oscuro monocromo
verde menta, layout de dos columnas muy extendido entre portfolios de
desarrollador, miniaturas de proyecto diminutas y tres proyectos sin imagen.
No refleja lo que diferencia a Miguel: viene del hardware, construye con IA
local y publica las specs de cada proyecto.

## What Changes

- **Layout**: se abandona la columna izquierda fija. Pasa a una sola columna
  con navegación superior fija y secciones a todo ancho.
- **Hero**: titular grande con el nombre y el rol, y como pieza visual una
  terminal viva del laboratorio IA local (equipos, modelo y estado).
- **Tema visual**: se mantiene el fondo oscuro verdoso y el acento menta, y
  se añade un acento cálido arena como secundario. Tipografía Sora para
  titulares, Archivo para cuerpo y JetBrains Mono para etiquetas y terminal.
- **Proyectos**: visuales grandes con las imágenes reales de cada proyecto,
  alternando lados, en lugar de miniaturas de 128 px. Todos los proyectos
  MUST tener imagen.
- **Perfil**: nueva sección de habilidades agrupadas (antes solo estaban en
  el CV).
- **Navegación**: incluye Contacto, que antes no estaba en el menú.
- **Enlaces**: solo se enlaza lo verificado en producción. Ningún enlace
  MUST devolver 404 a un visitante sin sesión.
- **Movimiento**: animaciones sutiles de entrada al hacer scroll, siempre
  respetando `prefers-reduced-motion`.

No cambia: el contenido (textos, proyectos, experiencia), la colección de
contenido de proyectos, el i18n ES/EN, el SEO ni el presupuesto de
rendimiento. Es un cambio de presentación, no de datos.

## Capabilities

### Modified Capabilities

- `layout`: estructura de una columna, navegación superior con Contacto,
  nuevo tema visual con doble acento, titulares grandes, animación de
  entrada al hacer scroll.
- `perfil`: hero con terminal del laboratorio IA y sección de habilidades
  agrupadas.
- `proyectos`: tarjetas a todo ancho con imagen real grande alternando
  lados y enlaces verificados.
- `laboratorio-ia`: la terminal del hero reutiliza los datos de equipos;
  la sección se mantiene con primera persona consistente.

### New Capabilities

Ninguna.

## Impact

- Componentes de layout, hero, navegación, tarjetas de proyecto y estilos
  globales (tokens en design.md).
- Assets: imágenes de proyecto en WebP con tamaños responsive; deben
  aportarse las imágenes reales de los 7 proyectos.
- Sin cambios en: colección de contenido, rutas, i18n, metadatos, sitemap,
  CV ni página de specs (salvo actualizar las specs afectadas al archivar
  este cambio).
- Riesgo principal: perder rendimiento por imágenes grandes. Mitigación:
  WebP, `srcset`, carga diferida y dimensiones reservadas (CLS 0).
