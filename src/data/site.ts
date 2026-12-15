// Todo el contenido del portafolio está aquí, en español (es) e inglés (en).
// Para cambiar un texto, un enlace o un proyecto, edita este archivo: no hace falta tocar el diseño.
// Los campos vacíos ("" o []) no se muestran en la web.

export type Idioma = "es" | "en";
export const idiomas: Idioma[] = ["es", "en"];

// Datos que no cambian con el idioma.
export const contacto = {
  nombre: "Miguel Macías",
  email: "miguelmaciasdelpino@gmail.com",
  linkedin: "https://www.linkedin.com/in/miguelmaciasdelpino/",
  github: "https://github.com/MiguelMcx",
};

export type Enlace = { texto: string; url: string };

export type Proyecto = {
  id: string;
  nombre: string;
  tipo: string;
  descripcion: string;
  miParte?: string;
  decisiones: string[];
  resultado?: string;
  tecnologias: string[];
  enlaces: Enlace[];
  aviso?: string;
  // "reloj" monta la captura en un reloj redondo
  imagen?: { src: string; alt: string; reloj?: boolean };
};

export type Contenido = {
  lang: string; // atributo lang de la página
  ogLocale: string;
  rutaCv: string;
  perfil: {
    titulo: string;
    intro: string;
    busco: string;
    descripcionSeo: string;
  };
  proyectos: Proyecto[];
  otros: { nombre: string; texto: string; enlace?: Enlace }[];
  sobreMi: { texto: string[]; grupos: { titulo: string; items: string[] }[] };
  ui: {
    saltar: string;
    navPrincipal: string;
    proyectos: string;
    sobreMi: string;
    contacto: string;
    cambiarTema: string;
    verProyectos: string;
    escribirme: string;
    descargarCv: string;
    nuevaPestana: string;
    otrosTrabajos: string;
    miParte: string;
    decisiones: string;
    resultado: string;
    tecnologias: string;
    otroIdioma: { codigo: string; nombre: string; etiqueta: string };
    pie: string;
  };
};

const es: Contenido = {
  lang: "es",
  ogLocale: "es_ES",
  rutaCv: "/CV-Miguel-Macias-ES.pdf",
  perfil: {
    titulo: "Desarrollador full-stack y Android en Málaga",
    intro: "Angular, Spring Boot y Kotlin, con pagos, tests y despliegue. Ahora llevándolo a IA y datos.",
    busco: "Busco prácticas o mi primer empleo en Málaga o en remoto.",
    descripcionSeo:
      "Portafolio de Miguel Macías, desarrollador full-stack y Android en Málaga. Angular, Spring Boot y Kotlin. Busca prácticas o su primer empleo.",
  },
  proyectos: [
    {
      id: "illo-un-campero",
      nombre: "Illo Un Campero",
      tipo: "Trabajo de fin de grado, en equipo de tres",
      descripcion:
        "Plataforma de pedidos online para restaurantes locales: web en Angular, API en Spring Boot y app Android, con pagos con Stripe.",
      miParte:
        "Hice el backend y la API REST, el diseño inicial de la web y una parte pequeña de la app Android, además de la documentación y la presentación final.",
      decisiones: [
        "Migramos la autenticación de Firebase a Supabase por su facilidad de uso. La migración está documentada en el repositorio.",
        "API protegida con filtro JWT de Supabase, límite de peticiones (rate limiting) y cabeceras de seguridad.",
        "API documentada con Swagger/OpenAPI y con tests de servicios.",
      ],
      tecnologias: ["Angular", "Spring Boot", "Java 21", "Kotlin", "Supabase", "Stripe"],
      enlaces: [
        { texto: "Ver la demo", url: "https://illouncampero.vercel.app" },
        { texto: "Presentación", url: "https://miguelmcx.github.io/illouncampero_Presentacion/" },
        { texto: "Web", url: "https://github.com/MiguelMcx/Illo-UnCamperoWeb" },
        { texto: "API", url: "https://github.com/MiguelMcx/Illo-UnCamperoBackend" },
        { texto: "App Android", url: "https://github.com/MiguelMcx/Illo-UnCamperoMovil" },
      ],
      aviso: "La primera carga de la demo puede tardar hasta un minuto",
      imagen: {
        src: "illo-un-campero.png",
        alt: "Página de inicio de Illo Un Campero, con un campero y el botón Pedir ahora",
      },
    },
    {
      id: "mainake-xxi",
      nombre: "Mainake XXI",
      tipo: "Web para un cliente real",
      descripcion:
        "Web de una distribuidora de bebidas de Málaga, de principio a fin: diseño, desarrollo, contenido, SEO y puesta en producción.",
      miParte: "Todo el proyecto, del diseño al despliegue",
      decisiones: [
        "Web estática con Next.js (exportación estática), sin servidor que mantener.",
        "SEO técnico y local, con datos estructurados Schema.org (JSON-LD).",
        "Preparé también una versión con tienda online (Supabase, Stripe, Resend, Zod, Zustand, Vitest y GitHub Actions). El cliente prefirió mantener la web sin tienda, que es la que está en producción.",
        "En este momento, junto con el cliente, estamos preparando una actualización de la web que incluye un catálogo en tiempo real a través de su ERP.",
      ],
      tecnologias: ["Next.js 15", "React 19", "TypeScript", "Tailwind CSS", "SEO técnico y local", "JSON-LD"],
      enlaces: [{ texto: "Visitar la web", url: "https://mainakexxi.es/" }],
      imagen: {
        src: "mainake-xxi.png",
        alt: "Portada de la web de Mainake XXI, con una barra de bar de fondo",
      },
    },
    {
      id: "point-counter",
      nombre: "Point Counter",
      tipo: "Aplicación personal",
      descripcion: "Marcador de pádel y tenis para Wear OS y Android. Sin anuncios ni cuenta.",
      decisiones: [
        "El motor de reglas vive en un módulo aparte, compartido entre el reloj y el móvil, y se prueba por separado.",
        "Tests automáticos del reglamento y de las apps, ejecutados con CI en GitHub Actions.",
      ],
      resultado:
        "Todavía no está en Google Play, porque no tengo cuenta de desarrollador. El código y las instrucciones de instalación están en GitHub.",
      tecnologias: ["Kotlin", "Jetpack Compose", "Wear OS"],
      enlaces: [{ texto: "Ver el código", url: "https://github.com/MiguelMcx/PointCounter" }],
      imagen: {
        src: "point-counter.png",
        reloj: true,
        alt: "Marcador de Point Counter en un reloj, con 30 a 15 en el juego",
      },
    },
    {
      id: "moodle-task-sync",
      nombre: "Moodle Task Sync",
      tipo: "Automatización personal",
      descripcion:
        "Herramienta que consulta tareas, entregas y notas de Moodle, sincroniza el historial con Notion y envía a Telegram un resumen de tareas pendientes, próximas entregas y notas nuevas.",
      decisiones: [
        "Playwright automatiza la consulta en Chromium y la sesión se inicia manualmente, sin guardar la contraseña de Moodle.",
        "La sincronización con Notion incluye un modo de simulación para revisar los cambios antes de aplicarlos.",
        "Se puede ejecutar a diario en un ordenador o en un servidor con Docker.",
      ],
      tecnologias: ["Python", "Playwright", "Notion API", "Telegram Bot API", "Docker"],
      enlaces: [{ texto: "Ver el código", url: "https://github.com/MiguelMcx/moodle-task-sync" }],
    },
  ],
  otros: [
    {
      nombre: "Blurred Faces",
      texto:
        "Aplicación de visión por computador que detecta y difumina rostros en tiempo real desde la webcam con Python, OpenCV y YuNet (ONNX). La desarrollé para aprender OpenCV y reconocimiento de imágenes, ejecutando el detector localmente en CPU y apoyándome en documentación, vídeos y foros, sin depender de servicios externos de IA.",
      enlace: { texto: "Ver en GitHub", url: "https://github.com/MiguelMcx/Blurred-Faces" },
    },
    {
      nombre: "Pomodoro Timer",
      texto: "Temporizador Pomodoro para Android con Kotlin y Jetpack Compose.",
    },
    {
      nombre: "Captación de clientes con n8n",
      texto:
        "Flujo automatizado que obtiene posibles clientes de Google Maps, los normaliza y clasifica, les escribe a través de Meta con distintos mensajes y vuelve a clasificarlos según su respuesta.",
    },
  ],
  sobreMi: {
    texto: [
      "Soy de Málaga. Terminé el ciclo de Desarrollo de Aplicaciones Multiplataforma en el CPIFP Alan Turing y ahora curso la especialización en IA y Big Data.",
      "He hecho prácticas en ViewNext IBM y, con Erasmus+, en el equipo internacional de Rewe Digital en Alemania, trabajando en inglés (nivel B1).",
      "La inteligencia artificial es lo que más me interesa ahora, y estoy explorando los agentes y las skills.",
    ],
    grupos: [
      {
        titulo: "En mis proyectos",
        items: [
          "Angular",
          "TypeScript",
          "Java",
          "Spring Boot",
          "Kotlin",
          "Jetpack Compose",
          "Next.js",
          "Tailwind CSS",
          "Supabase",
          "Stripe",
          "n8n",
        ],
      },
      { titulo: "Estudiando ahora", items: ["Python", "Inteligencia artificial", "Big Data"] },
      { titulo: "Explorando", items: ["Agentes de IA", "Skills"] },
    ],
  },
  ui: {
    saltar: "Saltar al contenido",
    navPrincipal: "Principal",
    proyectos: "Proyectos",
    sobreMi: "Sobre mí",
    contacto: "Contacto",
    cambiarTema: "Cambiar entre tema claro y oscuro",
    verProyectos: "Ver proyectos",
    escribirme: "Escribirme",
    descargarCv: "Descargar CV",
    nuevaPestana: " (se abre en otra pestaña)",
    otrosTrabajos: "Otros trabajos",
    miParte: "Mi parte",
    decisiones: "Decisiones técnicas",
    resultado: "Resultado",
    tecnologias: "Tecnologías",
    otroIdioma: { codigo: "EN", nombre: "en", etiqueta: "English version" },
    pie: "Hecho con Astro ",
  },
};

const en: Contenido = {
  lang: "en",
  ogLocale: "en_GB",
  rutaCv: "/CV-Miguel-Macias-EN.pdf",
  perfil: {
    titulo: "Full-stack and Android developer in Málaga",
    intro: "Angular, Spring Boot and Kotlin, with payments, tests and deployment. Now moving into AI and data.",
    busco: "I'm looking for an internship or my first job in Málaga or remote.",
    descripcionSeo:
      "Portfolio of Miguel Macías, full-stack and Android developer in Málaga, Spain. Angular, Spring Boot and Kotlin. Looking for an internship or a first job.",
  },
  proyectos: [
    {
      id: "illo-un-campero",
      nombre: "Illo Un Campero",
      tipo: "Final-year project, in a team of three",
      descripcion:
        "Online ordering platform for local restaurants: an Angular web app, a Spring Boot API and an Android app, with Stripe payments.",
      miParte:
        "I built the backend and the REST API, the initial design of the web app and a small part of the Android app, plus the documentation and the final presentation.",
      decisiones: [
        "We moved authentication from Firebase to Supabase because it was easier to work with. The migration is documented in the repository.",
        "The API is protected with a Supabase JWT filter, rate limiting and security headers.",
        "The API is documented with Swagger/OpenAPI and covered by service tests.",
      ],
      tecnologias: ["Angular", "Spring Boot", "Java 21", "Kotlin", "Supabase", "Stripe"],
      enlaces: [
        { texto: "View the demo", url: "https://illouncampero.vercel.app" },
        { texto: "Presentation", url: "https://miguelmcx.github.io/illouncampero_Presentacion/" },
        { texto: "Web app", url: "https://github.com/MiguelMcx/Illo-UnCamperoWeb" },
        { texto: "API", url: "https://github.com/MiguelMcx/Illo-UnCamperoBackend" },
        { texto: "Android app", url: "https://github.com/MiguelMcx/Illo-UnCamperoMovil" },
      ],
      aviso: "The first load of the demo can take up to a minute",
      imagen: {
        src: "illo-un-campero.png",
        alt: "Home page of Illo Un Campero, with a campero sandwich and the Order now button",
      },
    },
    {
      id: "mainake-xxi",
      nombre: "Mainake XXI",
      tipo: "Website for a real client",
      descripcion:
        "Website for a drinks distributor in Málaga, built end to end: design, development, content, SEO and going live.",
      miParte: "The whole project, from design to deployment",
      decisiones: [
        "A static site with Next.js (static export), with no server to maintain.",
        "Technical and local SEO, with Schema.org structured data (JSON-LD).",
        "I also built a version with an online shop (Supabase, Stripe, Resend, Zod, Zustand, Vitest and GitHub Actions). The client preferred to keep the site without a shop, which is the one in production.",
        "At the moment, together with the client, we are preparing an update to the website that includes a real-time catalog via their ERP.",
      ],
      tecnologias: ["Next.js 15", "React 19", "TypeScript", "Tailwind CSS", "Technical and local SEO", "JSON-LD"],
      enlaces: [{ texto: "Visit the website", url: "https://mainakexxi.es/" }],
      imagen: {
        src: "mainake-xxi.png",
        alt: "Home page of the Mainake XXI website, with a bar counter in the background",
      },
    },
    {
      id: "point-counter",
      nombre: "Point Counter",
      tipo: "Personal app",
      descripcion: "Padel and tennis scoreboard for Wear OS and Android. No ads and no account.",
      decisiones: [
        "The rules engine lives in its own module, shared between the watch and the phone, and is tested separately.",
        "Automated tests for the scoring rules and for the apps, run with CI on GitHub Actions.",
      ],
      resultado:
        "It is not on Google Play yet, because I don't have a developer account. The code and the installation instructions are on GitHub.",
      tecnologias: ["Kotlin", "Jetpack Compose", "Wear OS"],
      enlaces: [{ texto: "View the code", url: "https://github.com/MiguelMcx/PointCounter" }],
      imagen: {
        src: "point-counter.png",
        reloj: true,
        alt: "Point Counter scoreboard on a watch, showing 30 to 15 in the game",
      },
    },
    {
      id: "moodle-task-sync",
      nombre: "Moodle Task Sync",
      tipo: "Personal automation",
      descripcion:
        "A tool that retrieves Moodle assignments, submissions and grades, syncs the history with Notion, and sends Telegram summaries of pending work, upcoming deadlines and new grades.",
      decisiones: [
        "Playwright automates browsing in Chromium, while login is completed manually so the Moodle password is never stored.",
        "Notion sync includes a simulation mode to review changes before applying them.",
        "It can run daily on a computer or on a server with Docker.",
      ],
      tecnologias: ["Python", "Playwright", "Notion API", "Telegram Bot API", "Docker"],
      enlaces: [{ texto: "View the code", url: "https://github.com/MiguelMcx/moodle-task-sync" }],
    },
  ],
  otros: [
    {
      nombre: "Blurred Faces",
      texto:
        "A computer vision app that detects and blurs faces in real time from a webcam using Python, OpenCV and YuNet (ONNX). I built it to learn OpenCV and image recognition, running the detector locally on CPU and relying on documentation, videos and forums, without depending on external AI services.",
      enlace: { texto: "View on GitHub", url: "https://github.com/MiguelMcx/Blurred-Faces" },
    },
    {
      nombre: "Pomodoro Timer",
      texto: "Pomodoro timer for Android, built with Kotlin and Jetpack Compose.",
    },
    {
      nombre: "Lead generation with n8n",
      texto:
        "An automated workflow that gets potential clients from Google Maps, normalises and classifies them, messages them through Meta with different messages and classifies them again based on their responses.",
    },
  ],
  sobreMi: {
    texto: [
      "I'm from Málaga, Spain. I completed the Higher Vocational Diploma in Cross-Platform Application Development (DAM) at CPIFP Alan Turing and I'm now taking a specialisation course in AI and Big Data.",
      "I did internships at ViewNext IBM and, with Erasmus+, in the international team at Rewe Digital in Germany, working in English (B1 level).",
      "Artificial intelligence is what interests me most right now, and I'm exploring agents and skills.",
    ],
    grupos: [
      {
        titulo: "In my projects",
        items: [
          "Angular",
          "TypeScript",
          "Java",
          "Spring Boot",
          "Kotlin",
          "Jetpack Compose",
          "Next.js",
          "Tailwind CSS",
          "Supabase",
          "Stripe",
          "n8n",
        ],
      },
      { titulo: "Studying now", items: ["Python", "Artificial intelligence", "Big Data"] },
      { titulo: "Exploring", items: ["AI agents", "Skills"] },
    ],
  },
  ui: {
    saltar: "Skip to content",
    navPrincipal: "Main",
    proyectos: "Projects",
    sobreMi: "About me",
    contacto: "Contact",
    cambiarTema: "Switch between light and dark theme",
    verProyectos: "View projects",
    escribirme: "Email me",
    descargarCv: "Download CV",
    nuevaPestana: " (opens in a new tab)",
    otrosTrabajos: "Other work",
    miParte: "My part",
    decisiones: "Technical decisions",
    resultado: "Result",
    tecnologias: "Technologies",
    otroIdioma: { codigo: "ES", nombre: "es", etiqueta: "Versión en español" },
    pie: "Built with Astro ",
  },
};

export const contenido: Record<Idioma, Contenido> = { es, en };
