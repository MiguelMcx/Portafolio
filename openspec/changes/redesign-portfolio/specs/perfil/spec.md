# Perfil Specification (delta)

## MODIFIED Requirements

### Requirement: Hero con identidad y terminal

El hero MUST mostrar el nombre de Miguel como H1, su rol de desarrollador
de aplicaciones multiplataforma, la entradilla que resume su recorrido
(hardware → desarrollo → IA con specs públicas), la disponibilidad
inmediata en Málaga o remoto, el botón de descarga del CV y los enlaces a
GitHub y LinkedIn. Como pieza visual, el hero MUST incluir una terminal
del laboratorio IA local con los datos reales de sus equipos.

#### Scenario: Primera pantalla

- **WHEN** el visitante abre la página
- **THEN** en la primera pantalla sabe quién es Miguel, qué hace y que
  está disponible
- **AND** ve la terminal con su PC (Ryzen 5 5600, RTX 3060, Gemma 4 12B
  con Ollama) y el EliteBook como cliente

#### Scenario: Terminal accesible

- **WHEN** un lector de pantalla recorre el hero
- **THEN** la terminal se anuncia con un resumen comprensible
- **AND** ninguna información depende solo de la animación de escritura

## ADDED Requirements

### Requirement: Sección de habilidades

El sitio MUST incluir una sección de habilidades agrupadas por categoría
(lenguajes, frameworks, datos e IA, herramientas), en ES y EN, sin
necesidad de descargar el CV para verlas.

#### Scenario: Reclutador escanea el stack

- **WHEN** un reclutador busca si Miguel conoce Kotlin y Spring Boot
- **THEN** los encuentra en la sección de habilidades sin abrir el CV

#### Scenario: Versión EN

- **WHEN** el visitante abre la versión en inglés
- **THEN** las categorías y etiquetas de habilidades están traducidas,
  sin restos en español
