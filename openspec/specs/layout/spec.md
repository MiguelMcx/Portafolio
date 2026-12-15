# Layout Specification

## Purpose
Define la estructura de dos columnas del sitio, su navegación, el tema visual, los efectos sutiles y los requisitos de accesibilidad.

## Requirements

### Requirement: Layout de dos columnas
El sitio MUST mostrar una columna izquierda con la identidad y la navegación, y una columna derecha con el contenido. En pantallas de al menos 1024 px de ancho y 700 px de alto, la columna izquierda MUST quedar fija mientras se desplaza el contenido.

#### Scenario: Escritorio
- **WHEN** el visitante abre la página en una pantalla de 1440 × 900 px
- **THEN** ve nombre, rol, disponibilidad, menú, botón de CV y redes a la izquierda
- **AND** al desplazarse, esa columna permanece visible

#### Scenario: Móvil
- **WHEN** el visitante abre la página en una pantalla de 375 px de ancho
- **THEN** la columna izquierda aparece arriba y el contenido debajo, sin desplazamiento horizontal

### Requirement: Menú con sección activa
El menú MUST enlazar a Sobre mí, Experiencia, Proyectos, Laboratorio IA y Notas, y MUST marcar la sección visible en pantalla.

#### Scenario: Cambio de sección
- **WHEN** la sección Proyectos ocupa la parte central de la pantalla
- **THEN** su enlace del menú se muestra en color fuerte con una línea más larga
- **AND** tiene `aria-current="true"`

### Requirement: Tema visual
El sitio MUST usar los tokens de color y tipografía definidos en design.md, y todo el texto MUST tener un contraste de al menos 4.5:1 con su fondo.

#### Scenario: Contraste
- **WHEN** se audita la página con Lighthouse o axe
- **THEN** no aparece ningún error de contraste

### Requirement: Efectos sutiles
El sitio MUST mostrar un brillo suave que sigue al puntero y un realce de las tarjetas al pasar el ratón. Ambos efectos MUST desactivarse si el usuario prefiere movimiento reducido o usa un dispositivo táctil.

#### Scenario: Movimiento reducido
- **WHEN** el sistema del visitante tiene `prefers-reduced-motion: reduce`
- **THEN** no hay brillo ni transiciones

### Requirement: Accesibilidad
El sitio MUST ser navegable solo con teclado, con foco visible, un enlace "Saltar al contenido" y textos alternativos en todas las imágenes.

#### Scenario: Teclado
- **WHEN** el visitante pulsa Tab desde el principio de la página
- **THEN** el primer elemento enfocado es "Saltar al contenido"
- **AND** todos los enlaces y botones muestran un contorno de foco visible
