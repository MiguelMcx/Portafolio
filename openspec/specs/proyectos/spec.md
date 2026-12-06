# Proyectos Specification

## Purpose
Define el listado filtrable de proyectos generado desde una colección de contenido y la tarjeta de cada proyecto.

## Requirements

### Requirement: Proyectos desde colección
La sección Proyectos MUST generarse desde la colección `proyectos`, ordenada por el campo `orden`. Añadir un proyecto MUST requerir solo un archivo nuevo en `src/content/proyectos`.

#### Scenario: Nuevo proyecto
- **WHEN** se añade `src/content/proyectos/specbench.md` con todos los campos obligatorios
- **THEN** el proyecto aparece en la sección sin modificar ningún componente

#### Scenario: Campo obligatorio ausente
- **WHEN** a un proyecto le falta `resumen`
- **THEN** el build falla con un error de validación que nombra el archivo

### Requirement: Tarjeta de proyecto
Cada tarjeta MUST mostrar miniatura, nombre enlazado, estado, resumen, una línea de decisión o "mi parte" y etiquetas de tecnología. Los enlaces de demo y repositorio MUST mostrarse solo si existen.

#### Scenario: Proyecto sin demo
- **WHEN** un proyecto no tiene `demo`
- **THEN** no aparece ningún enlace de demo

#### Scenario: Demo lenta
- **WHEN** el proyecto es Illo Un Campero
- **THEN** se avisa de que la primera carga de la demo puede tardar hasta un minuto

### Requirement: Filtro por categoría
La sección MUST ofrecer filtros Todos, Web, Android e IA. Sin JavaScript, MUST mostrarse todos los proyectos.

#### Scenario: Filtrar por Android
- **WHEN** el visitante pulsa "Android"
- **THEN** solo se ven Illo Un Campero y Point Counter
- **AND** el botón "Android" tiene `aria-pressed="true"`

#### Scenario: Sin JavaScript
- **WHEN** JavaScript está desactivado
- **THEN** se ven todos los proyectos y los filtros no se muestran
