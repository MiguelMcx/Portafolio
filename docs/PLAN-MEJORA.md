# Plan de mejora del portafolio

Auditoría hecha el 2026-10-09 sobre https://miguelmacias.dev y los 9 repos públicos de MiguelMcx (README, estructura, tests, workflows de CI, Docker, commits y respuesta HTTP de las demos). Lo que no se pudo comprobar está marcado como **no verificado**.

Versión con base de datos de tareas en Notion: https://app.notion.com/p/3f4cee41629e81edb54ffff0f88775f9

## Resumen ejecutivo

- **Encaje:** fuerte en web/backend junior (4/5) y Android/Kotlin (4/5); débil en IA aplicada (2/5) y datos (1/5), sin código público que lo demuestre.
- **Lo mejor:** Illo Un Campero (Angular 20, Spring Boot 3.4, Stripe, tests y Swagger) y Point Counter (3 módulos, 95 tests, CI).
- **Lo que frenaba:** titular genérico, sin CV, Mainake XXI sin tecnologías, FPTrack prometiendo más de lo que hace, enlaces rotos y tests sin CI en el backend de Illo.
- **Hueco principal:** cero evidencia de Python, IA o datos.
- **Orden:** credibilidad (semana 1), casos de estudio y CI (2), inglés y proyecto de IA (3-4).

## Puntuación por tipo de puesto

| Puesto | Nota | Justificación |
|---|---|---|
| Web / backend junior | 4 | Angular 20 + Spring Boot 3.4 + Stripe + Supabase Auth, Swagger, rate limiting, 11 specs unitarios y 6 de Playwright. Resta: sin CI de tests en el backend y FPTrack sin tests. |
| Android / Kotlin | 4 | Point Counter: Wear OS + móvil, motor aislado con 63 tests, 32 más en las apps, CI. Resta: release de APK no visible y tests de Illo Móvil solo de plantilla. |
| IA aplicada | 2 | Interés declarado y un flujo n8n que no se puede comprobar (sin repo). |
| Datos / Big Data | 1 | Sin Python, pipelines ni análisis públicos. |

## Hecho en esta web (2026-10-09)

- [x] Titular y bio nuevos, con propuesta de valor (full-stack y Android; Angular, Spring Boot, Kotlin).
- [x] Versión en inglés en `/en/`, con selector de idioma en la cabecera y `hreflang`.
- [x] Casos de estudio breves (problema, decisiones, resultado) para Illo Un Campero, Point Counter y FPTrack, usando solo datos comprobados en los repos.
- [x] Mainake XXI: tecnología añadida (Next.js, detectado en el HTML de mainakexxi.es).
- [x] FPTrack: descripción alineada con lo que existe (se quitó "informes" y se marca como pendiente).
- [x] AdventJS retirado de "Otros trabajos" (2 ficheros y 1 commit, restaba más que sumaba).
- [x] SEO: sitemap (`/sitemap-index.xml`), URL canónica, `hreflang` y datos estructurados JSON-LD de tipo Person.
- [x] El contenido de ambos idiomas está en `src/data/site.ts`.

## Pendiente (requiere datos o trabajo tuyo)

| Prioridad | Tarea | Horas | Impacto |
|---|---|---|---|
| P1 | CV de 1 página en PDF y poner su ruta en `cv` de `src/data/site.ts` (ES y EN) | 3 | Alto |
| P1 | Mainake XXI: resultado medible (visitas, pedidos, tiempos), tu parte y cita del cliente si la autoriza | 2 | Alto |
| P1 | PointCounter: publicar la Release v2.0 con los APK y corregir la URL de demo (da 404) | 1 | Alto |
| P1 | CI en Illo Backend (`mvn test` + build en push/PR) | 2 | Alto |
| P1 | Illo Móvil: README dice Firebase y el backend ya usa Supabase | 2 | Medio |
| P1 | Perfil de GitHub: fijar 6 repos, README de perfil, topics | 1,5 | Medio |
| P1 | LinkedIn (no verificado, requiere sesión): titular, Acerca de, Destacados, Open to work | 2 | Alto |
| P2 | Capturas/GIF adicionales y vídeo de 90 s del flujo de Illo | 5 | Medio |
| P2 | CI en Illo Web (`ng test` + build en PR) | 2 | Medio |
| P2 | FPTrack: tests, OpenAPI y CI | 8 | Alto |
| P2 | Imagen Open Graph de 1200x630 para vistas previas | 1 | Bajo |
| P1 | Proyecto IA 1: Campero-Bot (RAG + tool calling sobre la carta de Illo) | 20 | Alto |
| P2 | Proyecto datos: ETL de datos abiertos + DuckDB + dashboard | 25 | Alto |
| P3 | Proyecto IA 3: análisis de reseñas con LLM y evaluación | 20 | Medio |

## Plan de 4 semanas

- **Semana 1 (12-18 oct):** repos y perfiles. Release de PointCounter, README de Illo Móvil, perfil de GitHub, CV, LinkedIn, resultado de Mainake.
- **Semana 2 (19-25 oct):** CI en Illo Backend y Web, capturas y vídeo, lista de 30 empresas y empezar a enviar candidaturas.
- **Semana 3 (26 oct-1 nov):** CV en inglés, imagen Open Graph, primera mitad de Campero-Bot.
- **Semana 4 (2-8 nov):** segunda mitad de Campero-Bot con demo y evaluación, tests de FPTrack. Añadir Campero-Bot a la web, CV y LinkedIn.

## Plantilla de caso de estudio

```
# Nombre
Una frase: qué es y para quién. Enlaces: demo, código, vídeo.
## El problema
## Mi parte
## Decisiones técnicas (qué elegí, qué descarté y por qué)
## Resultado (cifras comprobables: tests, commits, tiempos)
## Lo que salió mal y lo que aprendí
## Qué haría distinto
## Stack
```

## Esqueleto de README

```
# Nombre + badges (CI, licencia)
Captura o GIF
Demo · Vídeo · API docs
## Qué hace
## Arquitectura (diagrama mermaid)
## Stack
## Cómo ejecutarlo (requisitos, .env.example, comandos)
## Tests (comando, nº y qué cubren)
## Decisiones y limitaciones
## Mi parte (si es en equipo)
## Licencia
```

## Estructura del CV (1 página)

1. Cabecera: nombre, titular, Málaga, correo, GitHub, LinkedIn, portafolio.
2. Resumen de 2-3 líneas.
3. Proyectos (antes que la formación): Illo Un Campero, Point Counter, Mainake XXI, con verbo + qué + resultado.
4. Habilidades agrupadas (solo lo que defenderías en entrevista).
5. Formación: DAM (CPIFP Alan Turing) y especialización en IA y Big Data (en curso).
6. Idiomas con tu nivel real de inglés (no consta en la web).

## 3 proyectos de IA y datos (1-2 semanas, con demo)

1. **Campero-Bot:** chat RAG con tool calling sobre la carta de Illo (pgvector en Supabase, FastAPI). Incluye 30 preguntas de evaluación y la tasa de acierto en el README.
2. **ETL de datos abiertos con dashboard:** Python + pandas, Parquet y DuckDB, ejecución diaria con GitHub Actions y dashboard en Streamlit. Hay que verificar qué conjunto de datos de Málaga tiene una API estable.
3. **Análisis de reseñas con LLM:** sentimiento y temas con salida estructurada, evaluado contra 100 reseñas etiquetadas a mano y comparado con un clasificador clásico.

## No verificado

- LinkedIn (requiere sesión).
- Que los tests pasen: no se ejecutó ninguno; los números salen de leer ficheros y READMEs.
- Que la API de Illo en Render esté activa y que el pago con Stripe funcione.
- Código de Mainake XXI (sin repo público) y el flujo n8n de leads (sin repo).
- Rendimiento y accesibilidad reales (no se midió Lighthouse).
