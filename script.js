/* ==========================================================================
   Portafolio personal — script.js
   JavaScript puro, sin librerías.

   Todo lo que puedes personalizar desde aquí está marcado con "EDITA AQUÍ":
     - PROJECTS : tarjetas de la sección Proyectos
     - ROLES    : frases rotatorias del hero (efecto máquina de escribir)
   El resto (menú móvil, copiar correo, año del footer...) funciona solo.
   ========================================================================== */

"use strict";

/* --------------------------------------------------------------------------
   1) PROYECTOS (EDITA AQUÍ)
   --------------------------------------------------------------------------
   Cada proyecto es un objeto con:
     - title       : título de la tarjeta
     - description : descripción corta (1-2 frases)
     - tags        : lista de tecnologías (se muestran como etiquetas)
     - links       : lista de enlaces { label, url, icon }
                     icon puede ser "external" (flecha) o "github" (logo).
                     Si un proyecto no tiene demo, deja solo el enlace al código.

   La numeración (01, 02, 03...) se genera automáticamente según el orden.
   Para añadir un proyecto, copia un bloque {...} y pégalo en la lista.
-------------------------------------------------------------------------- */
const PROJECTS = [
  {
    // Proyecto real y destacado: en escritorio ocupa toda la fila del grid
    featured: true,
    title: "PlantaScan",
    description:
      "Escáner de plantas con IA: tomas una foto y recibes al instante el estado general, la especie probable, un diagnóstico de hojas, hidratación, luz y plagas, y un plan de cuidados paso a paso. App mobile-first con historial local y proxy seguro en Cloudflare Workers.",
    tags: ["HTML", "CSS", "JavaScript", "Cloudflare Workers", "DeepSeek API"],
    links: [
      { label: "Ver demo", url: "https://misaglight04-ux.github.io/plantascan-web/", icon: "external" },
      { label: "Código", url: "https://github.com/misaglight04-ux/plantascan-web", icon: "github" },
    ],
  },
  {
    title: "Pixel Runner",
    description:
      "Videojuego 2D tipo endless runner hecho sobre Canvas: obstáculos aleatorios, récord guardado en el navegador y controles para teclado y táctil.",
    tags: ["JavaScript", "Canvas", "Game Dev"],
    links: [
      { label: "Ver demo", url: "https://misaglight04-ux.github.io/pixel-runner", icon: "external" },
      { label: "Código", url: "https://github.com/misaglight04-ux/pixel-runner", icon: "github" },
    ],
  },
  {
    title: "Auto-Organizador",
    description:
      "Script de automatización que ordena la carpeta de descargas por tipo de archivo, renombra documentos y genera un informe diario.",
    tags: ["Python", "Automatización", "CLI"],
    links: [
      { label: "Código", url: "https://github.com/misaglight04-ux/auto-organizador", icon: "github" },
    ],
  },
  {
    title: "DevNotes",
    description:
      "Aplicación web para tomar apuntes con etiquetas, búsqueda instantánea y modo offline usando el almacenamiento local del navegador.",
    tags: ["HTML", "CSS", "JavaScript", "localStorage"],
    links: [
      { label: "Ver demo", url: "https://misaglight04-ux.github.io/devnotes", icon: "external" },
      { label: "Código", url: "https://github.com/misaglight04-ux/devnotes", icon: "github" },
    ],
  },
  {
    title: "Clima Ahora",
    description:
      "Pequeña app que consulta una API pública de clima: búsqueda por ciudad, pronóstico básico y fondo que cambia según el clima.",
    tags: ["JavaScript", "API REST", "Fetch"],
    links: [
      { label: "Ver demo", url: "https://misaglight04-ux.github.io/clima-ahora", icon: "external" },
      { label: "Código", url: "https://github.com/misaglight04-ux/clima-ahora", icon: "github" },
    ],
  },
];

/* --------------------------------------------------------------------------
   2) ROLES DEL HERO (EDITA AQUÍ)
   Frases que se escriben y borran en bucle bajo tu nombre.
-------------------------------------------------------------------------- */
const ROLES = [
  "Desarrollador web en formación",
  "Creador de videojuegos",
  "Automatizando tareas con código",
];

/* --------------------------------------------------------------------------
   Iconos SVG inline (no hace falta tocar nada de aquí abajo)
-------------------------------------------------------------------------- */
const ICONS = {
  external:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7"/><path d="M8 7h9v9"/></svg>',
  github:
    '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.1.79-.25.79-.56v-2.17c-3.2.7-3.87-1.36-3.87-1.36-.53-1.33-1.29-1.69-1.29-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.71 1.26 3.37.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.1 11.1 0 0 1 5.79 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.12 3.05.74.81 1.18 1.83 1.18 3.09 0 4.41-2.69 5.38-5.25 5.67.41.35.78 1.05.78 2.12v3.15c0 .31.21.67.8.56A10.52 10.52 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z"/></svg>',
};

/* Escapa caracteres especiales de HTML para insertar texto con seguridad */
function escapeHTML(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/* --------------------------------------------------------------------------
   3) RENDER DE PROYECTOS
   Genera las tarjetas dentro de #projects-grid a partir de PROJECTS.
-------------------------------------------------------------------------- */
function renderProjects() {
  const grid = document.getElementById("projects-grid");
  if (!grid) return;

  grid.innerHTML = PROJECTS.map((project, index) => {
    // Numeración automática: 01, 02, 03...
    const number = String(index + 1).padStart(2, "0");

    const tags = (project.tags || [])
      .map((tag) => `<li class="tag">${escapeHTML(tag)}</li>`)
      .join("");

    const links = (project.links || [])
      .map(
        (link, linkIndex) => `
          <a class="project-link${linkIndex === 0 ? " project-link--primary" : ""}"
             href="${escapeHTML(link.url)}" target="_blank" rel="noopener noreferrer">
            ${ICONS[link.icon] || ICONS.external}
            <span>${escapeHTML(link.label)}</span>
          </a>`
      )
      .join("");

    // --reveal-delay escalona la aparición de las tarjetas al hacer scroll
    const featuredClass = project.featured ? " project-card--featured" : "";
    return `
      <article class="project-card reveal${featuredClass}" style="--reveal-delay: ${index * 90}ms">
        <div class="project-card__top">
          <span class="project-card__number">${number}</span>
          <span class="project-card__line" aria-hidden="true"></span>
          ${project.featured ? '<span class="project-card__flag">Destacado</span>' : ""}
        </div>
        <h3 class="project-card__title">${escapeHTML(project.title)}</h3>
        <p class="project-card__desc">${escapeHTML(project.description)}</p>
        <ul class="project-card__tags" aria-label="Tecnologías usadas">${tags}</ul>
        <div class="project-card__links">${links}</div>
      </article>`;
  }).join("");
}

/* --------------------------------------------------------------------------
   4) EFECTO DE LUZ QUE SIGUE AL CURSOR EN LAS TARJETAS
   Guarda la posición del ratón en las variables CSS --mx / --my,
   que styles.css usa para dibujar el halo (::before de .project-card).
-------------------------------------------------------------------------- */
function initCardSpotlight() {
  const cards = document.querySelectorAll(".project-card");

  cards.forEach((card) => {
    card.addEventListener("pointermove", (event) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${event.clientX - rect.left}px`);
      card.style.setProperty("--my", `${event.clientY - rect.top}px`);
    });
  });
}

/* --------------------------------------------------------------------------
   5) ANIMACIONES AL HACER SCROLL
   IntersectionObserver añade .is-visible cuando el elemento entra en pantalla.
-------------------------------------------------------------------------- */
function initScrollReveal() {
  const elements = document.querySelectorAll(".reveal");
  if (!elements.length) return;

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Sin soporte o con movimiento reducido: mostrar todo de inmediato
  if (reduceMotion || !("IntersectionObserver" in window)) {
    elements.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        obs.unobserve(entry.target); // solo se anima una vez
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );

  elements.forEach((el) => observer.observe(el));
}

/* --------------------------------------------------------------------------
   6) EFECTO MÁQUINA DE ESCRIBIR EN EL HERO
   Escribe y borra cada frase de ROLES en bucle.
-------------------------------------------------------------------------- */
function initTyping() {
  const el = document.getElementById("typed-role");
  if (!el || !ROLES.length) return;

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduceMotion) {
    el.textContent = ROLES[0]; // sin animación: muestra solo la primera frase
    return;
  }

  const TYPE_MS = 55;    // velocidad al escribir
  const DELETE_MS = 28;  // velocidad al borrar
  const HOLD_MS = 1800;  // pausa con la frase completa
  const GAP_MS = 350;    // pausa antes de la siguiente frase

  let roleIndex = 0;
  let charIndex = 0;
  let deleting = false;

  function tick() {
    const current = ROLES[roleIndex];
    el.textContent = current.slice(0, charIndex);

    let delay = deleting ? DELETE_MS : TYPE_MS;

    if (!deleting && charIndex === current.length) {
      // Frase completa: esperar y empezar a borrar
      deleting = true;
      delay = HOLD_MS;
    } else if (deleting && charIndex === 0) {
      // Frase borrada del todo: pasar a la siguiente
      deleting = false;
      roleIndex = (roleIndex + 1) % ROLES.length;
      delay = GAP_MS;
    } else {
      charIndex += deleting ? -1 : 1;
    }

    window.setTimeout(tick, delay);
  }

  tick();
}

/* --------------------------------------------------------------------------
   7) MENÚ MÓVIL
   Abre/cierra el panel de navegación en pantallas pequeñas.
-------------------------------------------------------------------------- */
function initMobileNav() {
  const toggle = document.querySelector(".nav-toggle");
  const menu = document.getElementById("nav-menu");
  if (!toggle || !menu) return;

  function closeMenu() {
    menu.classList.remove("is-open");
    toggle.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Abrir menú de navegación");
  }

  toggle.addEventListener("click", () => {
    const isOpen = menu.classList.toggle("is-open");
    toggle.classList.toggle("is-open", isOpen);
    toggle.setAttribute("aria-expanded", String(isOpen));
    toggle.setAttribute("aria-label", isOpen ? "Cerrar menú de navegación" : "Abrir menú de navegación");
  });

  // Cerrar al pulsar cualquier enlace del menú
  menu.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));

  // Cerrar con la tecla Escape (devolviendo el foco al botón)
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menu.classList.contains("is-open")) {
      closeMenu();
      toggle.focus();
    }
  });

  // Cerrar al hacer clic fuera del menú y del botón
  document.addEventListener("click", (event) => {
    if (!menu.classList.contains("is-open")) return;
    if (!menu.contains(event.target) && !toggle.contains(event.target)) closeMenu();
  });

  // Cerrar si se agranda la ventana a tamaño de escritorio
  window.addEventListener("resize", () => {
    if (window.innerWidth > 760) closeMenu();
  });
}

/* --------------------------------------------------------------------------
   8) CABECERA CON FONDO AL HACER SCROLL
   Añade .is-scrolled al bajar para que se vea el borde inferior.
-------------------------------------------------------------------------- */
function initHeaderScroll() {
  const header = document.querySelector(".site-header");
  if (!header) return;

  const update = () => header.classList.toggle("is-scrolled", window.scrollY > 12);

  update();
  window.addEventListener("scroll", update, { passive: true });
}

/* --------------------------------------------------------------------------
   9) ENLACE ACTIVO EN LA NAVEGACIÓN
   Marca con aria-current="true" el enlace de la sección visible.
-------------------------------------------------------------------------- */
function initActiveNav() {
  const links = Array.from(document.querySelectorAll(".nav-menu a[href^='#']"));
  if (!links.length || !("IntersectionObserver" in window)) return;

  // Mapa: id de sección -> enlace del menú que le corresponde
  const linkById = new Map(
    links.map((link) => [link.getAttribute("href").slice(1), link])
  );
  const sections = document.querySelectorAll("main section[id]");

  function setActive(id) {
    links.forEach((link) => {
      if (id && linkById.get(id) === link) link.setAttribute("aria-current", "true");
      else link.removeAttribute("aria-current");
    });
  }

  // Banda estrecha en el centro de la pantalla: la sección que la cruza es la activa
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        if (linkById.has(entry.target.id)) setActive(entry.target.id);
        else setActive(null); // p. ej. el hero (#inicio) no tiene enlace en el menú
      });
    },
    { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
  );

  sections.forEach((section) => observer.observe(section));
}

/* --------------------------------------------------------------------------
   10) BOTÓN "COPIAR" DEL CORREO
   Copia el valor de data-copy-email al portapapeles con un aviso visual.
-------------------------------------------------------------------------- */
function initCopyEmail() {
  const button = document.querySelector("[data-copy-email]");
  const status = document.getElementById("copy-status");
  if (!button || !status) return;

  const email = button.dataset.copyEmail;
  let resetTimer;

  function showStatus(message, isError = false) {
    status.textContent = message;
    status.style.color = isError ? "#ff8a8a" : "";
    status.classList.add("is-visible");
    window.clearTimeout(resetTimer);
    resetTimer = window.setTimeout(() => status.classList.remove("is-visible"), 2200);
  }

  // Alternativa para contextos donde navigator.clipboard no está disponible
  function fallbackCopy() {
    const textarea = document.createElement("textarea");
    textarea.value = email;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.select();
    let copied = false;
    try {
      copied = document.execCommand("copy");
    } catch (err) {
      copied = false;
    }
    document.body.removeChild(textarea);
    return copied;
  }

  button.addEventListener("click", async () => {
    let copied = false;

    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(email);
        copied = true;
      }
    } catch (err) {
      copied = false;
    }

    if (!copied) copied = fallbackCopy();

    if (copied) showStatus("¡Copiado!");
    else showStatus("No se pudo copiar", true);
  });
}

/* --------------------------------------------------------------------------
   11) AÑO AUTOMÁTICO EN EL FOOTER
-------------------------------------------------------------------------- */
function initFooterYear() {
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
}

/* --------------------------------------------------------------------------
   ARRANQUE
-------------------------------------------------------------------------- */
document.addEventListener("DOMContentLoaded", () => {
  renderProjects();      // 1. Pintar las tarjetas de proyectos
  initCardSpotlight();   // 2. Halo que sigue al cursor sobre las tarjetas
  initScrollReveal();    // 3. Animaciones de aparición al hacer scroll
  initTyping();          // 4. Frases rotatorias del hero
  initMobileNav();       // 5. Menú hamburguesa en móvil
  initHeaderScroll();    // 6. Borde de la cabecera al bajar
  initActiveNav();       // 7. Enlace activo según la sección visible
  initCopyEmail();       // 8. Botón de copiar correo
  initFooterYear();      // 9. Año actual en el footer
});
