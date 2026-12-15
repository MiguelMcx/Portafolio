# Design: Rediseño del portfolio

## Context

Portfolio one-page en Astro + Tailwind CSS v4, estático, ES/EN, con
Lighthouse móvil 100/100/100. El rediseño de prueba validado visualmente
usa los tokens y la estructura de este documento. El objetivo es identidad
propia sin perder velocidad ni accesibilidad.

## Goals / Non-Goals

**Goals**

- Que la primera pantalla diga en 5 segundos quién es Miguel y qué le
  diferencia (hardware → IA local → specs públicas).
- Proyectos como pieza visual principal, con imágenes reales grandes.
- Mantener Lighthouse móvil ≥ 95 en rendimiento y 100 en accesibilidad/SEO.

**Non-Goals**

- Cambiar textos, proyectos o experiencia.
- Añadir blog visible, formulario de contacto o modo claro.
- Nuevas dependencias de JavaScript; la terminal y las animaciones se
  resuelven con CSS y un mínimo de JS vanilla.

## Decisions

### Tokens de color

| Token | Valor | Uso |
|---|---|---|
| `--bg` | `#0b120e` | Fondo base |
| `--bg-soft` | `#0d1a12` | Fondos de sección alternos |
| `--surface` | `#12211a` | Tarjetas y terminal |
| `--border` | `#22382c` | Bordes |
| `--text` | `#eef5ee` | Texto principal |
| `--text-soft` | `#a7bca9` | Texto secundario |
| `--text-faint` | `#7d9683` | Etiquetas mono (solo texto grande o decorativo) |
| `--mint` | `#5eead4` | Acento principal: enlaces, disponibilidad, foco |
| `--mint-strong` | `#2dd4bf` | Hover de acento principal |
| `--sand` | `#e8c48a` | Acento cálido: kickers, destacados, terminal |
| `--sand-strong` | `#c99e5f` | Hover/bordes del acento cálido |

Todo texto MUST mantener contraste ≥ 4.5:1 sobre su fondo. `--text-faint`
no se usa para texto corrido pequeño.

### Tipografía

- Titulares: **Sora** 600–800, tracking cerrado. H1 con `clamp()` hasta
  ~4.5rem en escritorio; H2 de sección grandes (~2.5rem), no rótulos mono.
- Cuerpo: **Archivo** 400–600, 16–18 px, interlineado ≥ 1.6.
- Mono: **JetBrains Mono** para kickers, fechas, chips, navegación y la
  terminal. Mínimo 12 px y solo con contraste suficiente.
- Fuentes autoalojadas o con `display=swap`; nunca bloquear el renderizado.

### Estructura

Una columna, ancho máximo ~1150 px, navegación superior fija con fondo
translúcido y desenfoque. Orden de secciones: hero → sobre mí →
experiencia → proyectos → habilidades → laboratorio IA → contacto.
El menú enlaza a todas, incluida Contacto, y marca la sección activa.

### Terminal del hero

Ventana tipo terminal con los datos reales del laboratorio: PC de
sobremesa (Ryzen 5 5600 · RTX 3060 12 GB · 16 GB RAM · Gemma 4 12B con
Ollama) y HP EliteBook 845 G8 como cliente en red local. Las líneas
aparecen con animación de escritura al cargar; el contenido MUST estar en
el HTML (visible sin JS y para lectores de pantalla con `aria-label`
resumen) y la animación MUST desactivarse con `prefers-reduced-motion`.

### Imágenes de proyecto

- Imagen real de cada proyecto, aportada por Miguel. Nada de mockups que
  finjan ser capturas.
- Formato WebP, relación 16:10, `srcset` con al menos 640w y 1280w,
  `loading="lazy"` salvo la primera, `width`/`height` declarados.
- En escritorio la imagen ocupa ~55% del ancho de la tarjeta y alterna
  lado en cada proyecto; en móvil va arriba a todo ancho.
- `alt` descriptivo en ES y EN.

### Movimiento

Entrada suave (opacidad + desplazamiento ≤ 16 px) al entrar en pantalla
con IntersectionObserver. El contenido MUST ser visible por defecto: la
animación solo se arma con JS, nunca oculta contenido si JS falla.
Todo movimiento se desactiva con `prefers-reduced-motion: reduce`.

## Risks / Trade-offs

- **Imágenes grandes → rendimiento**: mitigado con WebP + srcset + lazy.
  Presupuesto: ≤ 150 KB por imagen en su tamaño mayor.
- **Terminal decorativa → accesibilidad**: resumen con `aria-label` y
  contenido real en HTML; no es la única vía a ninguna información.
- **Doble acento → ruido visual**: el arena se limita a kickers, la
  terminal y un destacado por sección; el menta sigue siendo el acento
  interactivo.
