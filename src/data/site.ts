// Todo el contenido del portafolio está aquí.
// Para cambiar un texto, un enlace o un proyecto, edita este archivo: no hace falta tocar el diseño.
// Los campos vacíos ("" o []) no se muestran en la web.

export const perfil = {
  nombre: "Miguel Macías",
  titulo: "Desarrollador de aplicaciones multiplataforma",
  intro:
    "Hago aplicaciones web, móviles y de servidor. Ahora me especializo en inteligencia artificial y Big Data.",
  busco: "Busco prácticas o trabajo en Málaga o en remoto.",
  descripcionSeo:
    "Portafolio de Miguel Macías, desarrollador de aplicaciones multiplataforma en Málaga. Estudia IA y Big Data y busca prácticas o trabajo en Málaga o en remoto.",
  // Rellena estos tres datos para que aparezcan en la sección de contacto:
  email: "miguelmacias1105@gmail.com",
  linkedin: "https://www.linkedin.com/in/miguelmaciasdelpino/",
  cv: "", // por ejemplo "/cv-miguel-macias.pdf" (guarda el PDF en la carpeta public)
  github: "https://github.com/MiguelMcx",
};

// Estados del pedido en la plataforma Illo Un Campero, usados en la cabecera de la web.
export const pedido = [
  { estado: "Pendiente", texto: "Estudio IA y Big Data" },
  { estado: "Cocinando", texto: "Construyo proyectos" },
  { estado: "En reparto", texto: "Busco prácticas o empleo" },
  { estado: "Entregado", texto: "Málaga o en remoto" },
];

export type Enlace = { texto: string; url: string };

export type Proyecto = {
  id: string;
  nombre: string;
  tipo: string;
  descripcion: string;
  puntos: string[];
  tecnologias: string[];
  enlaces: Enlace[];
  aviso?: string;
  miParte?: string;
  imagen?: { src: string; alt: string };
};

export const proyectos: Proyecto[] = [
  {
    id: "illo-un-campero",
    nombre: "Illo Un Campero",
    tipo: "Trabajo de fin de grado, en equipo de tres",
    descripcion:
      "Plataforma de pedidos online para restaurantes locales, con web, API y app Android.",
    puntos: [],
    tecnologias: ["Angular", "Spring Boot", "Kotlin", "Stripe"],
    enlaces: [
      { texto: "Ver la demo", url: "https://illouncampero.vercel.app" },
      { texto: "Presentación", url: "https://miguelmcx.github.io/illouncampero_Presentacion/" },
      { texto: "Web", url: "https://github.com/MiguelMcx/Illo-UnCamperoWeb" },
      { texto: "API", url: "https://github.com/MiguelMcx/Illo-UnCamperoBackend" },
      { texto: "App Android", url: "https://github.com/MiguelMcx/Illo-UnCamperoMovil" },
    ],
    aviso: "La primera carga de la demo puede tardar hasta un minuto.",
    miParte: "Hice el backend y la API REST, además de parte de la web y la app Android, y la documentación y presentación final.",
    imagen: { src: "/img/illo-un-campero.png", alt: "Página de inicio de Illo Un Campero, con un campero y el botón Pedir ahora" },
  },
  {
    id: "mainake-xxi",
    nombre: "Mainake XXI",
    tipo: "Web para un cliente real",
    descripcion:
      "Web de una distribuidora de bebidas de Málaga. Me encargué de todo el proyecto: diseño, desarrollo, contenido y puesta en producción.",
    puntos: [],
    tecnologias: [],
    enlaces: [{ texto: "Visitar la web", url: "https://mainakexxi.es/" }],
    imagen: { src: "/img/mainake-xxi.png", alt: "Portada de la web de Mainake XXI, con una barra de bar de fondo" },
  },
  {
    id: "point-counter",
    nombre: "Point Counter",
    tipo: "Aplicación personal",
    descripcion: "Marcador de pádel y tenis para Wear OS y Android. Sin anuncios ni cuenta.",
    puntos: [],
    tecnologias: ["Kotlin", "Jetpack Compose", "Wear OS"],
    enlaces: [{ texto: "Ver el código", url: "https://github.com/MiguelMcx/PointCounter" }],
    imagen: { src: "/img/point-counter.png", alt: "Marcador de Point Counter en un reloj, con 30 a 15 en el juego" },
  },
  {
    id: "fptrack",
    nombre: "FPTrack",
    tipo: "Proyecto personal",
    descripcion: "API REST para planificar y seguir las prácticas de FP: empresas, alumnos, horas e informes.",
    puntos: [],
    tecnologias: ["Node.js", "Express", "TypeScript", "Prisma", "Supabase"],
    enlaces: [{ texto: "Ver el código", url: "https://github.com/MiguelMcx/FPTrack" }],
  },
];

export const otros = [
  {
    nombre: "Pomodoro Timer",
    texto: "Temporizador Pomodoro para Android con Kotlin y Jetpack Compose.",
  },
  {
    nombre: "AdventJS",
    texto: "Soluciones en TypeScript a los retos de AdventJS.",
  },
  {
    nombre: "Búsqueda de leads con n8n",
    texto: "Flujo automatizado que busca clientes potenciales.",
  },
];

export const sobreMi = {
  texto: [
    "Estudié Desarrollo de Aplicaciones Multiplataforma en el CPIFP Alan Turing y presenté mi trabajo de fin de grado en el curso 2025/26. Ahora curso la especialización en IA y Big Data.",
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
        "Firebase",
        "Stripe",
        "n8n",
      ],
    },
    { titulo: "Estudiando ahora", items: ["Python", "Inteligencia artificial", "Big Data"] },
    { titulo: "Explorando", items: ["Agentes de IA", "Skills"] },
  ],
};
