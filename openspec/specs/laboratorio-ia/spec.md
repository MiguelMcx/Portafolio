# Laboratorio IA Specification

## Purpose
Define el escaparate de los equipos y proyectos de IA local, y la publicación de las specs del propio sitio.

## Requirements

### Requirement: Terminal de equipos locales
La sección Laboratorio IA MUST mostrar una terminal con los equipos y modelos locales leídos de `src/data/equipos.yaml` (nombre, modelo y tokens por segundo).

#### Scenario: Datos reales
- **WHEN** `equipos.yaml` tiene tres equipos
- **THEN** la terminal muestra tres líneas con nombre, modelo y tokens por segundo

#### Scenario: Dato vacío
- **WHEN** un equipo no tiene `tokensPorSegundo`
- **THEN** esa columna se omite en su línea, sin mostrar corchetes ni texto de ejemplo

### Requirement: Proyectos de IA en curso
La sección MUST listar los elementos de la colección `lab` con título, estado (en curso, planificado o hecho) y descripción. Si un elemento tiene `spec`, MUST enlazar a su carpeta `openspec/`.

#### Scenario: Enlace a la spec
- **WHEN** un elemento tiene `spec`
- **THEN** su tarjeta muestra el enlace "Ver spec"

### Requirement: Transparencia en el uso de IA
La sección MUST explicar que cada proyecto publica su carpeta `openspec/` para que se vea qué decidió Miguel y qué hizo el agente.

#### Scenario: Texto visible
- **WHEN** el visitante llega al Laboratorio IA
- **THEN** lee la explicación antes de las tarjetas

### Requirement: Specs del propio sitio
El build MUST copiar `openspec/specs` a `/specs` y el pie de página MUST enlazar a esa ruta.

#### Scenario: Ver las specs
- **WHEN** el visitante pulsa el enlace a `/specs` del pie
- **THEN** ve un índice con las capacidades del sitio y puede abrir cada `spec.md`
