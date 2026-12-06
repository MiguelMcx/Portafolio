# Perfil Specification

## Purpose
Define cómo el sitio presenta a Miguel: identidad, recorrido, experiencia, descarga del CV y contacto.

## Requirements

### Requirement: Cabecera de identidad
La columna izquierda MUST mostrar foto, "Miguel Macías", "Desarrollador de aplicaciones multiplataforma", una bio de una o dos frases y el indicador "Disponibilidad inmediata · Málaga o remoto".

#### Scenario: Primera vista
- **WHEN** el visitante carga la página
- **THEN** ve nombre, rol y disponibilidad sin desplazarse

### Requirement: Sobre mí
La sección Sobre mí MUST contar el recorrido: Grado Medio en SMR, trabajo en VivaTech y Solutia, Grado Superior en DAM en el CPIFP Alan Turing, prácticas en ViewNext (IBM) y Rewe Digital, la especialización en IA y Big Data y el interés por OpenSpec y la IA local.

#### Scenario: Recorrido completo
- **WHEN** el visitante lee Sobre mí
- **THEN** encuentra mencionados SMR, DAM, ViewNext, Rewe Digital y la especialización en IA y Big Data

### Requirement: Experiencia
La sección Experiencia MUST listar cada puesto desde la colección `experiencia`, ordenado del más reciente al más antiguo, con fechas, rol, empresa, descripción y etiquetas.

#### Scenario: Orden
- **WHEN** se renderiza la sección
- **THEN** Rewe Digital (feb. – mar. 2026) aparece antes que ViewNext (mar. – may. 2025)

#### Scenario: Puesto en curso
- **WHEN** una entrada no tiene fecha de fin
- **THEN** se muestra "Actualidad" como fin

### Requirement: Descarga del CV
El sitio MUST ofrecer el CV en PDF desde la columna izquierda y desde la sección Experiencia.

#### Scenario: Descargar
- **WHEN** el visitante pulsa "Descargar CV"
- **THEN** se abre o descarga `/CV-Miguel-Macias-ES.pdf` (o la versión inglesa en `/en/`)

### Requirement: Contacto
La sección Contacto MUST indicar que busca su primer puesto como desarrollador junior, con disponibilidad inmediata, en Málaga o en remoto, inglés B1 y carné B, y MUST mostrar el email como texto y como enlace `mailto:`.

#### Scenario: Copiar email
- **WHEN** el cliente de correo del visitante no abre el enlace
- **THEN** el email sigue visible como texto para copiarlo
