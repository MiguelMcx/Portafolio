# Tasks: Rediseño del portfolio

## 1. Tokens y base

- [x] 1.1 Definir los tokens de color y tipografía de design.md como
      variables CSS / tema de Tailwind
- [x] 1.2 Cargar Sora, Archivo y JetBrains Mono con `display=swap`
      (autoalojadas si es posible)
- [x] 1.3 Verificar contraste ≥ 4.5:1 de todos los pares texto/fondo

## 2. Layout y navegación

- [x] 2.1 Sustituir la columna izquierda fija por una columna con
      navegación superior fija
- [x] 2.2 Menú con Sobre mí, Experiencia, Proyectos, Habilidades,
      Laboratorio IA y Contacto, con sección activa y `aria-current`
- [x] 2.3 Titulares de sección grandes (H2) con kicker mono en arena
- [x] 2.4 Animación de entrada al hacer scroll con IntersectionObserver,
      contenido visible sin JS y respeto a `prefers-reduced-motion`

## 3. Hero y perfil

- [x] 3.1 Hero con nombre (H1), rol, entradilla, disponibilidad, botón de
      CV y enlaces a GitHub/LinkedIn
- [x] 3.2 Terminal viva del laboratorio IA con los datos reales de
      equipos y resumen accesible
- [x] 3.3 Sección de habilidades agrupadas (lenguajes, frameworks,
      datos/IA, herramientas) en ES y EN

## 4. Proyectos

- [x] 4.1 Recopilar la imagen real de cada uno de los 7 proyectos
- [x] 4.2 Convertir a WebP 16:10 con srcset 640w/1280w y ≤ 150 KB
- [x] 4.3 Tarjeta a todo ancho con imagen grande alternando lados,
      decisión técnica, chips y enlaces
- [x] 4.4 Mantener los filtros por categoría (Todos/Web/Android/IA/
      Automatización)
- [x] 4.5 Verificar que ningún enlace de demo o código devuelve 404 sin
      sesión; retirar o corregir los que fallen

## 5. Laboratorio IA y contacto

- [x] 5.1 Revisar la sección en primera persona consistente
- [x] 5.2 Contacto en el menú y cierre con email, GitHub y LinkedIn

## 6. i18n, SEO y verificación

- [x] 6.1 Traducir todo el texto nuevo en la versión EN (incluidas
      etiquetas y `alt` de imágenes)
- [x] 6.2 Lighthouse móvil: rendimiento ≥ 95, accesibilidad y SEO 100,
      CLS ≤ 0.05
- [ ] 6.3 Revisión en móvil real (375 px) sin desplazamiento horizontal
- [x] 6.4 Navegación completa solo con teclado y foco visible
- [ ] 6.5 Actualizar las specs publicadas al archivar el cambio
