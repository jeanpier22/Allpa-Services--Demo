/* ====== Datos de servicios ====== */
const services = [
  {
    icon: "🌐",
    title: "Presencia Digital Profesional",
    desc: "Página web oficial del candidato con toda su información.",
    items: [
      "Historia y trayectoria",
      "Propuestas organizadas por temas",
      "Agenda de actividades y noticias",
      "Galería de fotos y videos",
      "Formulario de propuestas ciudadanas",
      "Descarga del plan de gobierno",
      "Donaciones (si aplica legalmente)",
    ],
  },
  {
    icon: "🤖",
    title: "Asistente Virtual con IA (24/7)",
    desc: "Chatbot entrenado exclusivamente con la información del candidato.",
    items: [
      "Responde quién es y su experiencia",
      "Propuestas de seguridad, salud y más",
      "Informa sobre próximos eventos",
      "Guía para ser voluntario o denunciar",
      "Disponible en WhatsApp, Messenger, Instagram y Web",
    ],
  },
  {
    icon: "💬",
    title: "Automatización de WhatsApp",
    desc: "Atención automática e instantánea las 24 horas.",
    items: [
      "Respuestas instantáneas",
      "Registro de simpatizantes",
      "Envío de invitaciones",
      "Recordatorios y confirmación de asistencia",
      "Difusión de propuestas",
    ],
  },
  {
    icon: "📊",
    title: "Encuestas Inteligentes",
    desc: "Consultas ciudadanas con almacenamiento para análisis.",
    items: [
      "¿Cuál es el principal problema de su barrio?",
      "¿Qué tema considera prioritario?",
      "¿Qué obra necesita su comunidad?",
      "Calificación de servicios públicos",
    ],
  },
  {
    icon: "🗂️",
    title: "CRM Electoral",
    desc: "Plataforma para administrar toda tu red de contactos.",
    items: [
      "Simpatizantes y voluntarios",
      "Líderes vecinales y coordinadores",
      "Donantes",
      "Seguimiento de conversaciones",
    ],
  },
  {
    icon: "📈",
    title: "Panel de Inteligencia",
    desc: "Dashboard con métricas clave de la campaña.",
    items: [
      "Personas contactadas y conversaciones",
      "Barrios con mayor interacción",
      "Temas más consultados",
      "Encuestas respondidas y tendencias",
    ],
  },
  {
    icon: "🎯",
    title: "Campañas Automatizadas",
    desc: "Mensajes segmentados según el perfil del ciudadano.",
    items: [
      "Interés en educación → contenido de educación",
      "Interés en seguridad → contenido de seguridad",
      "Segmentación automática de audiencias",
    ],
  },
  {
    icon: "📱",
    title: "Gestión de Redes Sociales con IA",
    desc: "Contenido y publicación programada en todas tus redes.",
    items: [
      "Calendario de publicaciones",
      "Diseño de contenido, reels y carruseles",
      "Videos cortos",
      "Respuestas automáticas y programación",
    ],
  },
  {
    icon: "✍️",
    title: "Generación de Contenido",
    desc: "La IA produce material oficial en minutos.",
    items: [
      "Discursos y comunicados",
      "Notas de prensa y publicaciones",
      "Respuestas para entrevistas",
      "Guiones para videos y mensajes de WhatsApp",
    ],
  },
  {
    icon: "👂",
    title: "Monitoreo de Opinión",
    desc: "Análisis automático de comentarios en redes.",
    items: [
      "Facebook, Instagram, TikTok, X y YouTube",
      "Detecta opiniones positivas y negativas",
      "Temas de preocupación",
      "Preguntas frecuentes",
    ],
  },
  {
    icon: "🙋",
    title: "Sistema para Captar Voluntarios",
    desc: "Formulario inteligente con organización automática.",
    items: [
      "Nombre y distrito",
      "Disponibilidad",
      "Profesión y habilidades",
      "Todo organizado automáticamente",
    ],
  },
  {
    icon: "📅",
    title: "Gestión de Eventos",
    desc: "Registro automático para cada actividad.",
    items: ["Mítines", "Reuniones", "Conferencias", "Caminatas", "Capacitaciones"],
  },
  {
    icon: "🏙️",
    title: "Centro de Atención Ciudadana",
    desc: "Los ciudadanos reportan problemas, clasificados por categoría.",
    items: ["Baches e inseguridad", "Basura y alumbrado", "Agua", "Transporte"],
  },
  {
    icon: "📚",
    title: "Base de Conocimiento del Candidato",
    desc: "IA entrenada para no salir del mensaje oficial.",
    items: [
      "Plan de gobierno y propuestas",
      "Discursos y entrevistas",
      "Biografía",
      "Noticias",
    ],
  },
  {
    icon: "🔍",
    title: "Análisis de Datos",
    desc: "Reportes estratégicos para tomar decisiones.",
    items: [
      "Temas que más preocupan",
      "Distritos con mayor interacción",
      "Horarios de mayor actividad",
      "Tendencias e intereses de la población",
    ],
  },
  {
    icon: "📰",
    title: "Portal para Prensa",
    desc: "Sitio exclusivo con todo el material de prensa.",
    items: [
      "Fotografías y logotipos",
      "Biografía",
      "Material de prensa y videos",
      "Comunicados",
    ],
  },
  {
    icon: "📨",
    title: "Plataforma de Peticiones Ciudadanas",
    desc: "La IA clasifica automáticamente cada solicitud.",
    items: ["Ideas", "Solicitudes", "Denuncias", "Proyectos"],
  },
  {
    icon: "🎓",
    title: "Capacitación para el Equipo",
    desc: "Entrenamiento del equipo del candidato.",
    items: [
      "Uso de IA",
      "Atención digital",
      "Automatizaciones",
      "Gestión de campañas",
    ],
  },
  {
    icon: "🎨",
    title: "Marca Personal Digital",
    desc: "Construcción completa de la identidad digital.",
    items: [
      "Colores y tipografía",
      "Diseño y página web",
      "Redes sociales",
      "Estrategia de contenido",
    ],
  },
  {
    icon: "🔗",
    title: "Automatización Total",
    desc: "Todas las plataformas conectadas y sincronizadas.",
    items: [
      "WhatsApp, Facebook, Instagram, TikTok",
      "Correo y formularios",
      "Google Sheets",
      "CRM sincronizado automáticamente",
    ],
  },
];

/* ====== Render de tarjetas ====== */
const grid = document.getElementById("servicesGrid");

function renderCards(list) {
  grid.innerHTML = list
    .map(
      (s, i) => `
    <article class="card" style="animation-delay:${i * 0.04}s" data-search="${(
        s.title +
        " " +
        s.desc +
        " " +
        s.items.join(" ")
      ).toLowerCase()}">
      <span class="card__num">${String(s._n).padStart(2, "0")}</span>
      <div class="card__icon">${s.icon}</div>
      <h3>${s.title}</h3>
      <p class="card__desc">${s.desc}</p>
      <ul class="card__list">
        ${s.items.map((it) => `<li>${it}</li>`).join("")}
      </ul>
      <span class="card__more">Ver más</span>
    </article>`
    )
    .join("");

  // Toggle desplegable
  grid.querySelectorAll(".card").forEach((card) => {
    card.addEventListener("click", () => {
      card.classList.toggle("open");
      const more = card.querySelector(".card__more");
      more.textContent = card.classList.contains("open") ? "Ver menos" : "Ver más";
    });
  });
}

// Numeramos los servicios
services.forEach((s, i) => (s._n = i + 1));
renderCards(services);

/* ====== Buscador ====== */
const searchInput = document.getElementById("searchInput");
const noResults = document.getElementById("noResults");

searchInput.addEventListener("input", (e) => {
  const q = e.target.value.trim().toLowerCase();
  const filtered = services.filter((s) =>
    (s.title + " " + s.desc + " " + s.items.join(" ")).toLowerCase().includes(q)
  );
  renderCards(filtered);
  noResults.hidden = filtered.length !== 0;
});

/* ====== Nav móvil ====== */
const navToggle = document.getElementById("navToggle");
const navLinks = document.getElementById("navLinks");
navToggle.addEventListener("click", () => navLinks.classList.toggle("open"));
navLinks.querySelectorAll("a").forEach((a) =>
  a.addEventListener("click", () => navLinks.classList.remove("open"))
);

/* ====== Nav con sombra al hacer scroll ====== */
const nav = document.getElementById("nav");
const toTop = document.getElementById("toTop");
window.addEventListener("scroll", () => {
  nav.classList.toggle("scrolled", window.scrollY > 10);
  toTop.classList.toggle("show", window.scrollY > 500);
});
toTop.addEventListener("click", () =>
  window.scrollTo({ top: 0, behavior: "smooth" })
);

/* ====== Año dinámico en footer ====== */
document.getElementById("year").textContent = new Date().getFullYear();
