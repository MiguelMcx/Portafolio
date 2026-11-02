# Portafolio de Miguel Macías

Hecho con Astro y Tailwind CSS v4. Disponible en español (`/`) e inglés (`/en/`).

## Cómo usarlo

```bash
npm install
npm run dev      # abre http://localhost:4321
npm run build    # genera la web final en dist/
npm run preview  # prueba esa versión final
```

## Dónde cambiar cada cosa

| Quiero cambiar... | Archivo |
|---|---|
| Textos, proyectos, enlaces, email, LinkedIn (ES y EN) | `src/data/site.ts` |
| Colores, tipografías y piezas repetidas (botones, etiquetas) | `src/styles/global.css` |
| Estructura de la página | `src/components/Portada.astro` |
| Cómo se ve un proyecto | `src/components/Proyecto.astro` |
| El pedido de la cabecera | `src/components/Pedido.astro` |
| Cabecera, pie, SEO y modo oscuro | `src/layouts/Layout.astro` |
| Las capturas de los proyectos | `src/assets/img/` (en `site.ts` solo va el nombre del archivo) |
| La imagen para compartir el enlace (Open Graph) | `public/img/og.png` (1200×630) |

Los estilos van como clases de Tailwind dentro de cada componente. Los colores son
utilidades (`bg-bg`, `text-ink`, `text-ink-2`, `border-line`, `bg-surface`, `bg-accent`)
que leen las variables de `global.css`, así el modo oscuro solo cambia las variables.

## Pendiente

- Cita del cliente de Mainake XXI (autorizada, falta el texto) y un resultado medible.
- Más capturas o GIF de los proyectos en `src/assets/img/`.
