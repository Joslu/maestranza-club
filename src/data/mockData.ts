export type Reading = {
  id: string;
  title: string;
  author: string;
  totalPages: number;
  coverUrl?: string;
  meetingAt: string;
  meetingStartsAt: string;
  meetingEndsAt: string;
  location: string;
  description: string;
  prompt: {
    eyebrow: string;
    title: string;
    description: string;
  };
  meetingNotes: {
    eyebrow: string;
    title: string;
    items: string[];
  };
  materials: ReadingMaterial[];
};

export type ReadingMaterial = {
  id: string;
  title: string;
  description: string;
  href: string;
  type: "Artículo" | "Compra" | "Video" | "Contexto" | "Nota";
};

export type Member = {
  id: string;
  name: string;
  initials: string;
};

export type ClubHistoryItem = {
  id: string;
  year: string;
  title: string;
  description: string;
};

export type PastReading = {
  id: string;
  title: string;
  author: string;
  emoji: string;
  year?: number;
  startDate?: string;
  endDate?: string;
};

// LANDING: textos y labels visibles en la pagina publica.
// Edita aqui el copy general del sitio, navegacion y secciones publicas.
export const landingContent = {
  brand: "Maestranza",
  nav: {
    reading: "Lectura actual",
    club: "El club",
    access: "Entrar",
  },
  hero: {
    eyebrow: "Club de lectura",
    title: "Maestranza.",
    description:
      "Tiene varias acepciones, la que más nos gusta es: la gente que te ayuda.",
    primaryAction: "Ver lectura actual",
    secondaryAction: "Conocer el club",
  },
  status: {
    title: "Estado del club",
    membersLabel: "miembros",
    location: "Tlaxcala",
    imageSrc: "/images/m3.webp",
    imageAlt: "Integrantes del club durante una dinámica de lectura",
  },
  currentReadingSection: {
    eyebrow: "Lectura actual",
    title: "El libro que reúne al club este mes",
    description:
      "Cada ciclo tiene una lectura común y una fecha de encuentro.",
  },
  readingSchedule: {
    icon: "☕",
    eyebrow: "Próximo encuentro",
    meetingLabel: "Próxima reunión",
    locationLabel: "Lugar",
    rhythmLabel: "Ritmo",
    rhythmValue: "Un picnic",
  },
  clubSection: {
    eyebrow: "Historia",
    title: "Un club pequeño, un archivo que empieza a tomar forma",
    description:
      "Esta primera versión ordena la memoria del club: cómo empezó, qué rituales sostiene y hacia dónde se mueve.",
  },
  membersSection: {
    icon: "✦",
    eyebrow: "Integrantes",
  },
  visualArchive: {
    eyebrow: "Archivo visual",
    previousLabel: "Ver imagen anterior",
    nextLabel: "Ver siguiente imagen",
    imageLabelPrefix: "Ver imagen",
  },
  archiveSection: {
    eyebrow: "Archivo",
    title: "Libros que ya pasaron por la mesa",
    countSuffix: "lecturas registradas",
    columns: {
      index: "No.",
      signal: "Señal",
      date: "Fecha",
      book: "Libro",
      author: "Autor",
    },
    noDateLabel: "Archivo",
    pageLabel: "Página",
    pageConnector: "de",
    previousLabel: "Ver página anterior de libros",
    nextLabel: "Ver siguiente página de libros",
  },
};

// LANDING: imagenes del carrusel "Archivo visual".
// Las imagenes viven en public/images y se referencian como /images/archivo.webp.
export const clubMoments = [
  {
    alt: "Una nota escrita a mano durante una dinámica del club",
    src: "/images/m1.webp",
  },
   {
    alt: "Nosotros",
    src: "/images/m5.webp",
  },
  {
    alt: "Mesa compartida con comida y bebidas durante una reunión del club",
    src: "/images/m2.webp",
  },
    {
    alt: "Libro",
    src: "/images/m6.webp",
  },
  {
    alt: "Materiales y objetos de una dinámica del club",
    src: "/images/m4.webp",
  },
    {
    alt: "Escribiendo",
    src: "/images/m7.webp",
  },
];

// DASHBOARD + LANDING: lectura actual.
// Este bloque alimenta la tarjeta publica del libro y el dashboard privado.
export const currentReading: Reading = {
  id: "lectura-actual",
  title: "El verano en que mi madre tuvo los ojos verdes",
  author: "Tatiana Țîbuleac",
  totalPages: 256,
  coverUrl: "/images/current-reading-cover.webp",
  meetingAt: "8 de agosto, 12:00 p. m.",
  meetingStartsAt: "2026-08-08T12:00:00-06:00",
  meetingEndsAt: "2026-08-08T14:00:00-06:00",
  location: "Laguna de Acuitlapilco, Tlaxcala",
  description:
    "Una fuerte narrativa sobre el testimonio que conjuga el resentimiento, la impotencia y la fragilidad de las relaciones maternofiliale.",
  // DASHBOARD: consigna de lectura.
  prompt: {
    eyebrow: "Consigna",
    title: "Trae lo que te llevas del club cuando se cierra la sesión.",
    description:
      "Una frase que escuchaste aquí, una conversación que te acompañó en tu semana o algo que aprendiste a mirar diferente gracias a la mirada de los demás.",
  },
  // DASHBOARD: actividades o cosas para llevar al encuentro.
  meetingNotes: {
    eyebrow: "Nota del encuentro",
    title: "Recuerda",
    items: [
      "Llevar tus frases preferidas del libro.",
      "Días antes de la reunión, mandar a Gus la canción que escucharías en el bus de regreso a casa después de un día pesado.",
      "Llevar repelente para insectos amigable con el medio ambiente.",
    ],
  },
  // DASHBOARD: materiales complementarios. Evita alojar EPUBs/PDFs con copyright.
  materials: [
    {
      id: "conseguir-libro",
      type: "Compra",
      title: "Dónde conseguir el libro",
      description:
        "Busca una copia legal en librería, biblioteca o plataforma de lectura.",
      href: "https://www.gandhi.com.mx/el-verano-en-que-mi-madre-tuvo-los-ojos-verdes-9788417553036/p",
    },
    {
      id: "autora-contexto",
      type: "Contexto",
      title: "Sobre Tatiana Țîbuleac",
      description:
        "Un punto de partida para ubicar a la autora y su obra antes del encuentro.",
      href: "https://elemmental.com/2021/07/09/tatiana-tibuleac-y-la-escritura-del-dolor/",
    },
    {
      id: "nota-club",
      type: "Nota",
      title: "Nota del club",
      description:
        "Cumplimos 2 años, gracias por hacer parte ❤️🫰.",
      href: "#nota-materiales",
    },
  ],
};

// LANDING + DASHBOARD: integrantes del club.
// El contador del landing sale automaticamente de members.length.
export const members: Member[] = [
  { id: "gustavo", name: "Gustavo", initials: "G" },
  { id: "diego", name: "Diego", initials: "D" },
  { id: "demian", name: "Demián", initials: "D" },
  { id: "liz", name: "Liz", initials: "L" },
  { id: "renata", name: "Renata", initials: "R" },
  { id: "jose-luis", name: "José Luis", initials: "JL" },
  { id: "paola", name: "Paola", initials: "P" },
  { id: "sofia", name: "Sofía", initials: "S" },
  { id: "karla", name: "Karla", initials: "K" },
  { id: "alita", name: "Alita", initials: "A" },
  { id: "viri", name: "Viri", initials: "V" },
  { id: "mel", name: "Mel", initials: "M" },
  { id: "alelu", name: "Alelu", initials: "A" },
  { id: "pamela", name: "Pamela", initials: "P" },
  { id: "scarlett", name: "Scarlett", initials: "S" },
  { id: "sam", name: "Sam", initials: "S" },
  { id: "ricardo", name: "Ricardo", initials: "R" },
];

// LANDING: historia del club.
export const clubHistory: ClubHistoryItem[] = [
  {
    id: "origen",
    year: "Origen",
    title: "Necesito hablar de lo que pienso",
    description:
      "Estaba escuchando una conversación sobre Chanel y su estrategia de quemar bolsas que no vendieron para no tener que bajarles el precio. Gran parte de mi vida me he sentido solo. Decidí dejar de estarlo.",
  },
  {
    id: "ritual",
    year: "Ritual",
    title: "¿Prefieres ver morir o ver nacer una estrella?",
    description:
      "Cuando comenzamos las reuniones nos hacemos esta pregunta y la respondemos mentalmente, por temas astrofísicos responderla se vuelve imposible (¿?) Pero la alegoría nos confronta con el eros y tanatos ¿hacía cuál tendemos? ¿es permanente nuestra afinidad por uno u otro? ¿podemos darnos una idea de nostroxs mismxs a través de esa primera respuesta? Yo creo que sí. La ventaja de poder conversar y compartir es cambiar constantemente. Cuando la reunión termina volvemos a hacernos la misma pregunta ¿Prefieres ver morir o ver nacer una estrella? Respondemos en voz alta. ¿Algo que ocurrió o se dijo dentro de la sesión nos hizo reconsiderar nuestra primera respuesta? Ojalá, en algún momento así sea.",
  },
  {
    id: "ahora",
    year: "Ahora",
    title: "Cualquier día que ese sea",
    description:
      "Obtenido de una dinámica: Querencia, Unión, Alegría, Acogedor, Comunidad, Resonancia, Apapacho, Aprendizaje, Conocimiento, Realidad, Constancia, Ilustración, Quietud, Abrazo, Aliento, Introspección, Color, Tiempo, Perspectiva, Escape, Random. ",
  },
];



// LANDING: archivo de libros leidos.
export const pastReadings: PastReading[] = [
  { id: "lobo-de-mar", title: "Lobo de mar", author: "Jack London", emoji: "🐺" },
  { id: "por-quien-doblan-las-campanas", title: "Por quién doblan las campanas", author: "Ernest Hemingway", emoji: "🔔" },
  { id: "al-faro", title: "Al faro", author: "Virginia Woolf", emoji: "🚨" },
  { id: "la-invencion-de-morel", title: "La invención de Morel", author: "Adolfo Bioy Casares", emoji: "🏝️" },
  { id: "aura", title: "Aura", author: "Carlos Fuentes", emoji: "👁️" },
  { id: "las-cosas-que-perdimos-en-el-fuego", title: "Las cosas que perdimos en el fuego", author: "Mariana Enríquez", emoji: "🔥" },
  { id: "la-insoportable-levedad-del-ser", title: "La insoportable levedad del ser", author: "Milan Kundera", emoji: "🎈" },
  { id: "temporada-de-huracanes", title: "Temporada de huracanes", author: "Fernanda Melchor", emoji: "🌀" },
  { id: "sacrificios-humanos", title: "Sacrificios humanos", author: "María Fernanda Ampuero", emoji: "🩸" },
  { id: "noches-blancas", title: "Noches blancas", author: "Fiódor Dostoyevski", emoji: "🌙" },
  { id: "el-tunel", title: "El túnel", author: "Ernesto Sábato", emoji: "🕳️" },
  { id: "el-extranjero", title: "El extranjero", author: "Albert Camus", emoji: "☀️" },
  { id: "la-vida-mentirosa-de-los-adultos", title: "La vida mentirosa de los adultos", author: "Elena Ferrante", emoji: "🎭" },
  { id: "la-ridicula-idea-de-no-volver-a-verte", title: "La ridícula idea de no volver a verte", author: "Rosa Montero", emoji: "🤍" },
  { id: "los-detectives-salvajes", title: "Los detectives salvajes", author: "Roberto Bolaño", emoji: "🔍" },
  { id: "fahrenheit-451", title: "Fahrenheit 451", author: "Ray Bradbury", emoji: "📖" },
  { id: "el-concepto-de-la-angustia", title: "El concepto de la angustia", author: "Sören Kierkegaard", year: 2026, startDate: "01 Ene", endDate: "10 Feb", emoji: "🫀" },
  { id: "cadaver-exquisito", title: "Cadáver exquisito", author: "Agustina Bazterrica", year: 2026, startDate: "11 Feb", endDate: "06 Mar", emoji: "🥩" },
  { id: "pura-pasion", title: "Pura pasión", author: "Annie Ernaux", year: 2026, startDate: "10 Mar", endDate: "21 Mar", emoji: "❤️‍🔥" },
  { id: "sed", title: "Sed", author: "Amélie Nothomb", year: 2026, startDate: "26 Mar", endDate: "18 Abr", emoji: "🍷" },
  { id: "nefando", title: "Nefando", author: "Mónica Ojeda", year: 2026, startDate: "23 Abr", endDate: "30 May", emoji: "🖥️" },
  { id: "formas-de-volver-a-casa", title: "Formas de volver a casa", author: "Alejandro Zambra", year: 2026, startDate: "03 Jun", endDate: "04 Jul", emoji: "🏠" },
  { id: "la-noche-y-el-dia-de-ayami", title: "La noche y el día de Ayami", author: "Bae Suah", year: 2026, startDate: "15 Jun", endDate: "04 Jul", emoji: "🎭" }
];
