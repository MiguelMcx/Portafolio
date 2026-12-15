# Laboratorio IA Specification (delta)

## MODIFIED Requirements

### Requirement: Escaparate de IA local

La sección MUST presentar los equipos reales del laboratorio (PC de
sobremesa con Ryzen 5 5600, RTX 3060 de 12 GB y 16 GB de RAM ejecutando
Gemma 4 12B con Ollama; HP EliteBook 845 G8 como cliente en red local) y
los proyectos de IA local con su estado. El texto MUST estar en primera
persona en toda la sección, sin desliz a tercera persona. Los proyectos
en estado “Planificado” MUST NOT ocupar el mismo peso visual que los
existentes.

#### Scenario: Lectura de la sección

- **WHEN** el visitante lee la sección completa
- **THEN** todo el texto habla en primera persona
- **AND** distingue de un vistazo qué existe, qué está en curso y qué está
  planificado

#### Scenario: Coherencia con el hero

- **WHEN** el visitante compara la terminal del hero con esta sección
- **THEN** los equipos y el modelo coinciden en ambas
