# Notas Specification

## Purpose
Define el blog de decisiones técnicas: lista, páginas individuales y feed RSS.

## Requirements

### Requirement: Lista de notas
La sección Notas MUST listar las notas publicadas de la colección `notas`, de la más reciente a la más antigua, con fecha, título y resumen. Las notas con `borrador: true` MUST NOT publicarse.

#### Scenario: Borrador
- **WHEN** una nota tiene `borrador: true`
- **THEN** no aparece en la lista ni genera página

#### Scenario: Sin notas publicadas
- **WHEN** no hay ninguna nota publicada
- **THEN** la sección Notas y su enlace del menú no se muestran

### Requirement: Página de nota
Cada nota publicada MUST tener su página en `/notas/<slug>` con título, fecha, tiempo de lectura y el contenido en Markdown.

#### Scenario: Abrir nota
- **WHEN** el visitante pulsa una nota de la lista
- **THEN** se abre `/notas/<slug>` con su contenido y un enlace para volver

### Requirement: Feed RSS
El sitio MUST publicar un feed RSS de las notas en `/rss.xml`.

#### Scenario: Suscripción
- **WHEN** un lector RSS pide `/rss.xml`
- **THEN** recibe las notas publicadas con título, fecha, enlace y resumen
