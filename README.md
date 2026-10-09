# Portafolio de Miguel Macías

Hecho con Astro. Estilos en CSS normal, sin librerías de diseño.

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
| Textos, proyectos, enlaces, email, LinkedIn, CV | `src/data/site.ts` |
| Colores y tipografías | `src/styles/global.css` (variables al principio) |
| Estructura de la página | `src/pages/index.astro` |
| Cómo se ve un proyecto | `src/components/Proyecto.astro` |
| El pedido de la cabecera | `src/components/Pedido.astro` |
| Cabecera, pie y modo oscuro | `src/layouts/Layout.astro` |

## Pendiente de rellenar (en `src/data/site.ts`)

- `perfil.email` y `perfil.linkedin`: aparecen en Contacto cuando los rellenes.
- `perfil.cv`: guarda el PDF en `public/` y pon su ruta.
- `proyectos[0].miParte`: qué parte hiciste tú en el TFG.
- `proyectos[1].tecnologias`: con qué hiciste Mainake XXI.
- Cuando tengas dominio: `site` en `astro.config.mjs`.
