# Layout Specification (delta)

## MODIFIED Requirements

### Requirement: Layout de una columna

El sitio MUST mostrar una sola columna de contenido con navegación
superior fija. Ya no existe la columna izquierda fija. El ancho máximo
del contenido MUST ser de unos 1150 px con márgenes laterales en móvil.

#### Scenario: Escritorio

- **WHEN** el visitante abre la página en una pantalla de 1440 × 900 px
- **THEN** ve la navegación arriba y el hero a todo ancho
- **AND** al desplazarse, la navegación permanece visible

#### Scenario: Móvil

- **WHEN** el visitante abre la página en una pantalla de 375 px de ancho
- **THEN** todo el contenido se apila en una columna, sin desplazamiento
  horizontal

### Requirement: Menú con sección activa

El menú MUST enlazar a Sobre mí, Experiencia, Proyectos, Habilidades,
Laboratorio IA y Contacto, y MUST marcar la sección visible en pantalla.

#### Scenario: Cambio de sección

- **WHEN** la sección Proyectos ocupa la parte central de la pantalla
- **THEN** su enlace del menú se muestra destacado
- **AND** tiene `aria-current="true"`

#### Scenario: Contacto accesible

- **WHEN** el visitante busca cómo contactar desde cualquier punto
- **THEN** el menú incluye un enlace a Contacto

### Requirement: Tema visual

El sitio MUST usar los tokens de color y tipografía definidos en
design.md: fondo oscuro verdoso, acento principal menta y acento cálido
arena como secundario; Sora en titulares, Archivo en cuerpo y JetBrains
Mono en etiquetas. Todo el texto MUST tener un contraste de al menos
4.5:1 con su fondo. Los titulares de sección MUST ser grandes (H2), no
rótulos mono pequeños.

#### Scenario: Contraste

- **WHEN** se audita la página con Lighthouse o axe
- **THEN** no aparece ningún error de contraste

#### Scenario: Jerarquía de sección

- **WHEN** el visitante llega a la sección Proyectos
- **THEN** el titular se lee como titular principal de sección, con un
  kicker mono breve en arena encima

## ADDED Requirements

### Requirement: Animación de entrada al hacer scroll

Las secciones y tarjetas MAY aparecer con una animación suave de entrada
al entrar en pantalla. El contenido MUST ser visible por defecto: si
JavaScript no carga o falla, nada MUST quedar oculto. La animación MUST
desactivarse si el usuario prefiere movimiento reducido.

#### Scenario: Sin JavaScript

- **WHEN** el visitante abre la página con JavaScript desactivado
- **THEN** ve todo el contenido sin animaciones ni huecos

#### Scenario: Movimiento reducido

- **WHEN** el sistema del visitante tiene `prefers-reduced-motion: reduce`
- **THEN** no hay animaciones de entrada ni de terminal

### Requirement: Accesibilidad

El sitio MUST ser navegable solo con teclado, con foco visible, un enlace
“Saltar al contenido” y textos alternativos en todas las imágenes. El H1
MUST ser el nombre de Miguel.

#### Scenario: Teclado

- **WHEN** el visitante pulsa Tab desde el principio de la página
- **THEN** el primer elemento enfocado es “Saltar al contenido”
- **AND** todos los enlaces y botones muestran un contorno de foco visible
