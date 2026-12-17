# Proyectos Specification (delta)

## MODIFIED Requirements

### Requirement: Tarjeta de proyecto con imagen grande

Cada proyecto MUST mostrarse en una tarjeta a todo ancho con su imagen
real en grande (relación 16:10), el kicker de contexto, la descripción,
la decisión técnica o parte de Miguel, los chips de tecnología y los
enlaces disponibles. En escritorio la imagen MUST alternar de lado en
cada proyecto; en móvil MUST ir arriba a todo ancho. Ningún proyecto
MUST quedarse sin imagen.

#### Scenario: Escritorio

- **WHEN** el visitante recorre la lista de proyectos en 1440 px
- **THEN** las imágenes alternan izquierda y derecha
- **AND** todas las tarjetas mantienen la misma alineación de texto

#### Scenario: Proyecto sin captura

- **WHEN** un proyecto no tiene interfaz que capturar (automatización,
  RAG)
- **THEN** se usa una imagen real representativa (diagrama del flujo,
  terminal, captura del resultado), nunca un mockup que finja ser una
  captura ni un hueco vacío

### Requirement: Imágenes optimizadas

Las imágenes de proyecto MUST servirse en WebP con `srcset` responsive
(al menos 640w y 1280w), dimensiones declaradas para evitar saltos de
layout y carga diferida salvo la primera. Cada imagen MUST pesar como
máximo unos 150 KB en su tamaño mayor y llevar `alt` descriptivo en el
idioma de la página.

#### Scenario: Rendimiento

- **WHEN** se audita la página con Lighthouse móvil
- **THEN** el rendimiento es ≥ 95 y el CLS ≤ 0.05

### Requirement: Enlaces verificados

Todo enlace de demo o código MUST resolver correctamente para un
visitante sin sesión. Si una demo o repositorio deja de estar disponible,
el enlace MUST retirarse o corregirse; el texto MUST NOT afirmar que un
proyecto está desplegado o en producción si su enlace no funciona.

#### Scenario: Clic en demo

- **WHEN** el visitante hace clic en la demo de un proyecto
- **THEN** la demo carga sin errores 404

#### Scenario: Clic en código

- **WHEN** el visitante hace clic en el código de un proyecto
- **THEN** llega a un repositorio público, sin muro de inicio de sesión
