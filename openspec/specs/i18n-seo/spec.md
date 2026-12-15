# i18n y SEO Specification

## Purpose
Define los idiomas del sitio, los metadatos y datos estructurados, el rendimiento mínimo y el sitemap.

## Requirements

### Requirement: Dos idiomas
El sitio MUST servir español en `/` e inglés en `/en/`, con un enlace para cambiar de idioma que lleve a la misma sección en el otro idioma.

#### Scenario: Cambio de idioma
- **WHEN** el visitante está en `/#proyectos` y pulsa "EN"
- **THEN** llega a `/en/#proyectos`

#### Scenario: Traducción ausente
- **WHEN** un proyecto no tiene campos en inglés
- **THEN** la versión inglesa muestra el texto en español en lugar de dejarlo vacío

### Requirement: Metadatos y datos estructurados
Cada página MUST tener título, descripción, Open Graph, `hreflang` para ambos idiomas y JSON-LD de tipo `Person` con nombre, rol, ubicación y perfiles de GitHub y LinkedIn.

#### Scenario: Validación
- **WHEN** se pasa la portada por la prueba de resultados enriquecidos de Google
- **THEN** detecta una entidad `Person` sin errores

### Requirement: Rendimiento
La portada MUST obtener al menos 95 en rendimiento, accesibilidad, buenas prácticas y SEO en Lighthouse móvil, y MUST enviar menos de 20 KB de JavaScript comprimido.

#### Scenario: Auditoría
- **WHEN** se ejecuta Lighthouse en móvil sobre la portada desplegada
- **THEN** las cuatro puntuaciones son 95 o más

### Requirement: Sitemap
El sitio MUST generar `sitemap-index.xml` y un `robots.txt` que lo enlace.

#### Scenario: Rastreo
- **WHEN** un buscador pide `/robots.txt`
- **THEN** encuentra la URL del sitemap
