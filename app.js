/* ==========================================================================
   VICTOR GBAYESOLA — PORTFOLIO CORE ENGINE (RADNAABAZAR STYLE)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // Only lock scroll if preloader element is present
  if (document.getElementById('preloader')) {
    document.body.classList.add('preloading');
    window.scrollTo(0, 0);
  } else {
    document.body.classList.remove('preloading');
  }

  initLenisScroll();
  initPreloader();
  initThemeEngine();
  initLanguageEngine();
  initCursorGlow();
  initCursorFollower(); // Fancy.design cursor
  initFloatingEcosystem(); // Parallax floating UI in hero
  initMonolithToggles();
  initMonolithDragScroll();
  initMechanicsAccordion();
  initTofTypewriter();
  initHeroParticleTitle();
  initTofLetterboxCarousel();
  initDitherCinematicHero();
  initTofHorizontalParallax();
  initTofFaqAccordion();
  initTofHeaderScroll();
  initEditorialWordHighlight();
  initHorizontalWorkStrip();
  initMinimalFaqAccordion();
  initAnimatedTestimonials(); // Interactive client reviews slider
  initNichesHoverSlider(); // Redesigned services hover slider
  initScrollRockAnimation(); // Floating lava rock animation
  initMusicVibeWidget();
  initMobileNavigation();
  initScrollIntersectionReveals();
  initTimelinePathing(); // Glowing career timeline progress line
  initInteractiveMarquee(); // Fancy.design marquee
  initTextScrambler(); // Hover text scrambler
  initArcticParticles(); // Igloo.inc ice drift particles
});

/* ==========================================================================
   1. STATE-PERSISTING THEME CONTROLLER
   ========================================================================== */
function initThemeEngine() {
  const themeToggleBtn = document.getElementById('theme-toggle');
  if (!themeToggleBtn) return;
  
  // Set default theme state
  const savedTheme = localStorage.getItem('theme') || 'dark';
  document.documentElement.setAttribute('data-theme', savedTheme);
  
  themeToggleBtn.addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const targetTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    document.documentElement.setAttribute('data-theme', targetTheme);
    localStorage.setItem('theme', targetTheme);
  });
}

/* ==========================================================================
   2. ENGLISH / SPANISH (EN/ES) TRANSLATIONS ENGINE
   ========================================================================== */
const TRANSLATIONS = {
  en: {
    preloader_text: "hey there — let's build something",
    nav_about: "About",
    nav_projects: "Work",
    nav_habits: "Life Hub",
    nav_experience: "Experience",
    nav_contact: "Contact",
    
    hero_status: "Available for Q4 / Q1 Engagements",
    hero_title: "Architecting digital products that feel <span class='accent-gradient'>inevitable & human</span>.",
    hero_subtitle: "Product Designer & Creative Technologist partnering with scale-ups and founders to turn complex systems into high-conversion interfaces and living brand identities.",
    hero_location: "Lagos, Nigeria - Working Globally",
    hero_focus: "UI/UX x Interaction x Strategy",
    hero_cta_projects: "See My Work",
    hero_cta_contact: "Start a Project",
    
    badge_mvps: "Designed & Shipped",
    
    about_subtitle: "What I Do",
    about_heading: "Three Disciplines. One Designer.",
    about_ux_title: "UX & Interface Design",
    about_ux_desc: "I craft pixel-perfect interfaces, scalable design systems, and thoughtful micro-interactions — the kind of details that turn first-time visitors into loyal users.",
    about_econ_title: "Research & Data",
    about_econ_desc: "I ground every design decision in real user data. Behavioral research, usability testing, and analytics help me build interfaces that perform — not just look good.",
    about_strategy_title: "Brand & Growth Strategy",
    about_strategy_desc: "From pitch decks that close rounds to brand systems that scale — I help founders translate complex ideas into visual stories investors and customers believe in.",
    
    projects_subtitle: "Selected Work",
    projects_title: "Case Studies",
    projects_hint: "Hover to preview each project.",
    
    project_1_title: "QuickBite",
    project_1_cat: "Mobile App — UX/UI",
    project_1_desc: "Redesigned the entire ordering experience for a fast-growing food delivery brand. Streamlined checkout, introduced smart rewards, and reduced user drop-off by 35%.",
    project_1_tool_1: "Product Design",
    project_1_tool_2: "Mobile UX",
    project_1_tool_3: "Prototyping",
    
    project_2_title: "Pulse Analytics",
    project_2_cat: "Dashboard — Data Viz",
    project_2_desc: "Built an interactive analytics dashboard that makes complex economic data accessible. Designed clear visual hierarchies for metrics, trends, and behavioral patterns.",
    project_2_tool_1: "Data Visualization",
    project_2_tool_2: "UX Research",
    project_2_tool_3: "Dashboard UI",
    
    project_3_title: "Ventura",
    project_3_cat: "Brand & Pitch Strategy",
    project_3_desc: "Created the complete brand identity and investor pitch materials for a venture-backed startup ecosystem. Helped secure seed-stage funding through strategic visual storytelling.",
    project_3_tool_1: "Brand Identity",
    project_3_tool_2: "Pitch Design",
    project_3_tool_3: "Visual Strategy",
    
    view_case: "View Case Study",
    
    habits_subtitle: "Beyond the Screen",
    habits_title: "How I Spend My Days",
    habits_desc: "Design is what I do. Here's who I am outside of it.",
    
    routine_title: "A Typical Day",
    routine_run: "Morning Run (5K)",
    routine_brew: "Espresso + Deep Work",
    routine_figma: "Design Sprints in Figma",
    routine_econ: "Research & Data Analysis",
    routine_guitar: "Guitar & Downtime",
    
    stats_title: "By the Numbers",
    stat_coffee: "Cups of Coffee This Year",
    stat_books: "Books Read (Goal: 24)",
    stat_figma: "Figma Components Shipped",
    stat_anime: "Episodes Watched",
    
    music_title: "Currently Playing",
    goals_title: "On the Roadmap",
    goal_1: "Become fluent in Spanish 🇪🇸",
    goal_2: "Ship a machine learning project 🐍",
    goal_3: "Solo trek through Kyoto 🇯🇵",
    
    exp_subtitle: "Experience",
    exp_title: "Where I've Been",
    role_1_desc: "Leading end-to-end product design for startups and venture-backed companies. Designing interfaces, building design systems, and crafting pitch decks that help founders raise.",
    role_2_desc: "Turned complex data into usable interfaces. Led UX research that improved dashboard usability and task completion rates by 42%.",
    role_3_desc: "Cut my teeth designing for fast-moving startups — wireframes, prototypes, user flows, and everything in between.",
    
    contact_subtitle: "Let's Talk",
    contact_title: "Have a project in mind?",
    contact_desc: "Whether you need a product designed from scratch, a brand system that scales, or a pitch deck that closes — I'd love to hear about it.",
    contact_name_placeholder: "Your Name",
    contact_email_placeholder: "Email Address",
    contact_message_placeholder: "Tell me about your project...",
    contact_submit: "Send Message",
    contact_success: "Got it! I'll get back to you within 24 hours.",
    
    marquee_cta: "LET'S TALK 💬",
    marquee_base: "DESIGN · STRATEGY · RESEARCH · BRANDING · ",
    cursor_view_case: "VIEW ↗",
    cursor_theme: "THEME ☀️",
    cursor_lang: "LANGUAGE 🌐",
    cursor_explore: "EXPLORE 🔍",
    cursor_write: "WRITE ✏️",
    cursor_send: "SEND 🚀",
    cursor_visit: "VISIT 🔗",
    cursor_talk: "LET'S GO 💬",
    
    metrics_tagline: "I don't just make things look good — I make them work. Research-driven design that moves metrics and grows brands.",
    metric_1_num: "50+",
    metric_1_title: "Products Shipped",
    metric_1_desc: "From first wireframe to production launch — complete visual systems designed to convert and scale.",
    metric_2_num: "100%",
    metric_2_title: "Pixel Precision",
    metric_2_desc: "Every layout, every interaction, every component — designed with obsessive attention to detail.",
    metric_3_num: "5+",
    metric_3_title: "Years in the Game",
    metric_3_desc: "Half a decade of partnering with ambitious founders to turn complex problems into elegant, user-friendly products.",
    
    expertise_sidebar_top: "WHAT I DO",
    expertise_sidebar_bottom: "End-to-end creative execution for digital products",
    service_1: "Product & UI Architecture",
    service_2: "Creative Frontend Dev",
    service_3: "Brand Identity",
    service_4: "3D & Spatial Interaction",
    service_5: "Venture & Pitch Strategy",
    
    methodology_subtitle: "How I Work",
    methodology_title: "Every great product starts with a clear process. Here's mine.",
    phase_1_num: "01",
    phase_1_title: "Research & Discovery",
    phase_1_desc: "Before I touch Figma, I dig into the problem. User interviews, competitive analysis, data review — I build on evidence, not assumptions.",
    phase_2_num: "02",
    phase_2_title: "Design & Build",
    phase_2_desc: "I design responsive, component-driven systems from scratch. Clean layouts, intentional hierarchy, smooth interactions — every pixel earns its place.",
    phase_3_num: "03",
    phase_3_title: "Launch & Grow",
    phase_3_desc: "Good design is a growth lever. I help founders package their vision into pitch decks that raise, MVPs that convert, and brands that stick.",
    
    testimonials_subtitle: "Kind Words",
    testimonials_title: "Don't take my word for it.",
    review_1_quote: '"Victor redesigned our entire checkout flow and the results were immediate — 35% fewer drop-offs in the first month. He doesn\'t just design pretty screens, he solves real problems."',
    review_1_author: "Sarah Chen",
    review_1_role: "Co-Founder & COO, QuickBite",
    review_2_quote: '"Finding a designer who genuinely understands data is rare. Victor built us a dashboard that\'s not just beautiful — it\'s the most functional analytics tool our team has ever used."',
    review_2_author: "Marcus Vance",
    review_2_role: "VP of Product, Pulse Analytics",
    review_3_quote: '"Victor helped us close our seed round. His pitch deck design and brand system gave investors the confidence that our product was as strong as our vision."',
    review_3_author: "Elena Rostova",
    review_3_role: "Founder, Ventura Ecosystems",
    
    footer_copyright: "&copy; 2026 Victor Gbayesola. Designed with care, built with intent."
  },
  es: {
    preloader_text: "hey — vamos a crear algo grande",
    nav_about: "Sobre Mí",
    nav_projects: "Trabajo",
    nav_habits: "Mi Día a Día",
    nav_experience: "Trayectoria",
    nav_contact: "Contacto",
    
    hero_status: "Disponible para Nuevos Proyectos",
    hero_title: "Diseño interfaces que son <span class='accent-gradient'>visualmente impactantes e intuitivamente humanas</span>.",
    hero_subtitle: "Diseñador de productos especializado en interfaces de alta fidelidad, interacciones fluidas y sistemas centrados en el usuario que elevan cómo las personas se conectan con la tecnología.",
    hero_location: "Lagos, Nigeria - Trabajo Global",
    hero_focus: "UI/UX x Interacción x Estrategia",
    hero_cta_projects: "Ver Mi Trabajo",
    hero_cta_contact: "Iniciar un Proyecto",
    
    badge_mvps: "Diseñados y Lanzados",
    
    about_subtitle: "Lo Que Hago",
    about_heading: "Tres Disciplinas. Un Diseñador.",
    about_ux_title: "Diseño UX e Interfaces",
    about_ux_desc: "Creo interfaces pixel-perfect, sistemas de diseño escalables y micro-interacciones cuidadas — el tipo de detalles que convierten visitantes en usuarios leales.",
    about_econ_title: "Investigación y Datos",
    about_econ_desc: "Cada decisión de diseño está fundamentada en datos reales. Investigación de comportamiento, pruebas de usabilidad y analítica me ayudan a crear interfaces que rinden — no solo lucen bien.",
    about_strategy_title: "Marca y Estrategia de Crecimiento",
    about_strategy_desc: "Desde pitch decks que cierran rondas hasta sistemas de marca que escalan — ayudo a fundadores a traducir ideas complejas en historias visuales que inversores y clientes creen.",
    
    projects_subtitle: "Trabajo Selecto",
    projects_title: "Casos de Estudio",
    projects_hint: "Pasa el cursor para previsualizar cada proyecto.",
    
    project_1_title: "QuickBite",
    project_1_cat: "App Móvil — UX/UI",
    project_1_desc: "Rediseñé la experiencia completa de pedidos para una marca de comida en rápido crecimiento. Simplifiqué el checkout, introduje recompensas inteligentes y reduje el abandono un 35%.",
    project_1_tool_1: "Diseño de Producto",
    project_1_tool_2: "UX Móvil",
    project_1_tool_3: "Prototipado",
    
    project_2_title: "Pulse Analytics",
    project_2_cat: "Dashboard — Visualización",
    project_2_desc: "Construí un dashboard analítico interactivo que hace accesibles datos económicos complejos. Diseñé jerarquías visuales claras para métricas, tendencias y patrones.",
    project_2_tool_1: "Visualización de Datos",
    project_2_tool_2: "Investigación UX",
    project_2_tool_3: "Interfaz Dashboard",
    
    project_3_title: "Ventura",
    project_3_cat: "Marca y Estrategia de Pitch",
    project_3_desc: "Creé la identidad de marca completa y materiales de pitch para un ecosistema de startups respaldado por inversores. Ayudé a asegurar financiación pre-semilla con storytelling visual.",
    project_3_tool_1: "Identidad de Marca",
    project_3_tool_2: "Diseño de Pitch",
    project_3_tool_3: "Estrategia Visual",
    
    view_case: "Ver Caso de Estudio",
    
    habits_subtitle: "Más Allá de la Pantalla",
    habits_title: "Cómo Paso Mis Días",
    habits_desc: "El diseño es lo que hago. Esto es quién soy fuera de él.",
    
    routine_title: "Un Día Típico",
    routine_run: "Carrera Matutina (5K)",
    routine_brew: "Espresso + Trabajo Profundo",
    routine_figma: "Sprints de Diseño en Figma",
    routine_econ: "Investigación y Análisis",
    routine_guitar: "Guitarra y Descanso",
    
    stats_title: "En Números",
    stat_coffee: "Tazas de Café Este Año",
    stat_books: "Libros Leídos (Meta: 24)",
    stat_figma: "Componentes Figma Entregados",
    stat_anime: "Episodios Vistos",
    
    music_title: "Sonando Ahora",
    goals_title: "En la Hoja de Ruta",
    goal_1: "Hablar español con fluidez 🇪🇸",
    goal_2: "Lanzar un proyecto de machine learning 🐍",
    goal_3: "Trekking en solitario por Kioto 🇯🇵",
    
    exp_subtitle: "Experiencia",
    exp_title: "Mi Trayectoria",
    role_1_desc: "Liderando diseño de producto de principio a fin para startups y empresas respaldadas por venture capital. Interfaces, sistemas de diseño y pitch decks que ayudan a fundadores a levantar rondas.",
    role_2_desc: "Convertí datos complejos en interfaces utilizables. Lideré investigación UX que mejoró la usabilidad del dashboard y las tasas de completado un 42%.",
    role_3_desc: "Empecé diseñando para startups en rápido movimiento — wireframes, prototipos, flujos de usuario y todo lo intermedio.",
    
    contact_subtitle: "Hablemos",
    contact_title: "¿Tienes un proyecto en mente?",
    contact_desc: "Ya sea que necesites diseñar un producto desde cero, un sistema de marca que escale, o un pitch deck que cierre — me encantaría escucharte.",
    contact_name_placeholder: "Tu Nombre",
    contact_email_placeholder: "Correo Electrónico",
    contact_message_placeholder: "Cuéntame sobre tu proyecto...",
    contact_submit: "Enviar Mensaje",
    contact_success: "¡Recibido! Te responderé en menos de 24 horas.",
    
    marquee_cta: "¡HABLEMOS! 💬",
    marquee_base: "DISEÑO · ESTRATEGIA · INVESTIGACIÓN · MARCA · ",
    cursor_view_case: "VER ↗",
    cursor_theme: "TEMA ☀️",
    cursor_lang: "IDIOMA 🌐",
    cursor_explore: "EXPLORAR 🔍",
    cursor_write: "ESCRIBIR ✏️",
    cursor_send: "ENVIAR 🚀",
    cursor_visit: "VISITAR 🔗",
    cursor_talk: "¡VAMOS! 💬",
    
    metrics_tagline: "No solo hago que las cosas se vean bien — hago que funcionen. Diseño basado en investigación que mueve métricas y hace crecer marcas.",
    metric_1_num: "50+",
    metric_1_title: "Productos Lanzados",
    metric_1_desc: "Del primer wireframe al lanzamiento — sistemas visuales completos diseñados para convertir y escalar.",
    metric_2_num: "100%",
    metric_2_title: "Precisión Pixel",
    metric_2_desc: "Cada layout, cada interacción, cada componente — diseñado con atención obsesiva al detalle.",
    metric_3_num: "5+",
    metric_3_title: "Años en el Juego",
    metric_3_desc: "Media década colaborando con fundadores ambiciosos para convertir problemas complejos en productos elegantes y fáciles de usar.",
    
    expertise_sidebar_top: "LO QUE HAGO",
    expertise_sidebar_bottom: "Ejecución creativa integral para productos digitales",
    service_1: "Diseño Web",
    service_2: "Desarrollo Web",
    service_3: "Identidad de Marca",
    service_4: "Diseño 3D",
    service_5: "Dirección de Arte",
    
    methodology_subtitle: "Cómo Trabajo",
    methodology_title: "Todo gran producto empieza con un proceso claro. Este es el mío.",
    phase_1_num: "01",
    phase_1_title: "Investigación y Descubrimiento",
    phase_1_desc: "Antes de tocar Figma, profundizo en el problema. Entrevistas con usuarios, análisis competitivo, revisión de datos — construyo sobre evidencia, no suposiciones.",
    phase_2_num: "02",
    phase_2_title: "Diseño y Construcción",
    phase_2_desc: "Diseño sistemas responsivos basados en componentes desde cero. Layouts limpios, jerarquía intencional, interacciones fluidas — cada píxel se gana su lugar.",
    phase_3_num: "03",
    phase_3_title: "Lanzamiento y Crecimiento",
    phase_3_desc: "El buen diseño es una palanca de crecimiento. Ayudo a fundadores a empaquetar su visión en pitch decks que levantan rondas, MVPs que convierten y marcas que perduran.",
    
    testimonials_subtitle: "Testimonios",
    testimonials_title: "No me creas a mí — escúchalos a ellos.",
    review_1_quote: '"Victor rediseñó todo nuestro flujo de checkout y los resultados fueron inmediatos — 35% menos abandonos en el primer mes. No solo diseña pantallas bonitas, resuelve problemas reales."',
    review_1_author: "Sarah Chen",
    review_1_role: "Co-Fundadora y COO, QuickBite",
    review_2_quote: '"Encontrar un diseñador que realmente entienda datos es raro. Victor nos construyó un dashboard que no solo es hermoso — es la herramienta analítica más funcional que nuestro equipo ha usado."',
    review_2_author: "Marcus Vance",
    review_2_role: "VP de Producto, Pulse Analytics",
    review_3_quote: '"Victor nos ayudó a cerrar nuestra ronda semilla. Su diseño del pitch deck y sistema de marca dieron a los inversores la confianza de que nuestro producto era tan fuerte como nuestra visión."',
    review_3_author: "Elena Rostova",
    review_3_role: "Fundadora, Ventura Ecosystems",
    
    footer_copyright: "&copy; 2026 Victor Gbayesola. Diseñado con cuidado, construido con intención."
  }
};

function initLanguageEngine() {
  const savedLang = localStorage.getItem('lang') || 'en';
  setLanguage(savedLang);
}

function setLanguage(lang) {
  if (!TRANSLATIONS[lang]) return;
  
  localStorage.setItem('lang', lang);
  document.documentElement.setAttribute('data-lang', lang);
  
  // Clear any cached scramble texts so they are recaptured in the new language
  document.querySelectorAll('[data-scramble-original]').forEach(el => {
    el.removeAttribute('data-scramble-original');
  });
  
  // Toggle active language switch pills
  document.querySelectorAll('.lang-btn').forEach(btn => btn.classList.remove('active'));
  const activeBtn = document.getElementById(`lang-${lang}`);
  if (activeBtn) activeBtn.classList.add('active');
  
  // Query all translatable nodes
  const nodes = document.querySelectorAll('[data-translate]');
  nodes.forEach(node => {
    const key = node.getAttribute('data-translate');
    const translation = TRANSLATIONS[lang][key];
    
    if (translation) {
      // If translation has HTML code inside, use innerHTML
      if (translation.includes('<')) {
        node.innerHTML = translation;
      } else {
        node.textContent = translation;
      }
      
      // Update form placeholders if input or label
      if (node.tagName === 'LABEL') {
        const inputId = node.getAttribute('for');
        const input = document.getElementById(inputId);
        if (input) {
          input.setAttribute('placeholder', ' ');
        }
      }
    }
  });

  // Update dynamic translations inside interactive marquee
  updateInteractiveMarqueeContent();

  // Highlight active link in header if applicable
  updateActiveNavigationItem();

  // Make hero title characters elastic bouncy
  const heroHeadline = document.getElementById('hero-headline');
  if (heroHeadline) {
    makeTextBouncy(heroHeadline);
  }
}

/* ==========================================================================
   3. HIGH-PERFORMANCE MOUSE GLOW TRACKER (60FPS THROTTLED)
   ========================================================================== */
function initCursorGlow() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const glowElement = document.getElementById('cursor-glow');
  if (!glowElement) return;

  let mouseX = 0;
  let mouseY = 0;
  let currentX = 0;
  let currentY = 0;
  let isMoving = false;

  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    
    if (!isMoving) {
      glowElement.style.opacity = '1';
      isMoving = true;
      requestAnimationFrame(updateGlowPosition);
    }
  });

  function updateGlowPosition() {
    // Soft interpolation for micro-fluid glide inertia
    currentX += (mouseX - currentX) * 0.08;
    currentY += (mouseY - currentY) * 0.08;
    
    glowElement.style.transform = `translate3d(${currentX}px, ${currentY}px, 0)`;
    
    // Continue animating if mouse coordinates are not perfectly aligned
    if (Math.abs(mouseX - currentX) > 0.1 || Math.abs(mouseY - currentY) > 0.1) {
      requestAnimationFrame(updateGlowPosition);
    } else {
      isMoving = false;
    }
  }
}

/* ==========================================================================
   3.5 FLOATING UI ECOSYSTEM (HERO PARALLAX)
   ========================================================================== */
function initFloatingEcosystem() {
  if (typeof gsap === 'undefined') return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const elements = gsap.utils.toArray('.floating-ui-element');
  const heroSection = document.querySelector('.hero-section');
  if (!elements.length || !heroSection) return;

  // 1. Continuous breathing animation (subtle floating)
  elements.forEach((el, index) => {
    const yOffset = index % 2 === 0 ? 12 : -15;
    gsap.to(el, {
      y: yOffset,
      duration: 3 + (index * 0.5),
      ease: "sine.inOut",
      yoyo: true,
      repeat: -1
    });
  });

  // 2. Mouse Parallax Effect
  heroSection.addEventListener('mousemove', (e) => {
    const { clientX, clientY } = e;
    const centerX = window.innerWidth / 2;
    const centerY = window.innerHeight / 2;
    
    // Normalized coordinates (-1 to 1)
    const moveX = (clientX - centerX) / centerX;
    const moveY = (clientY - centerY) / centerY;

    elements.forEach(el => {
      const speed = parseFloat(el.getAttribute('data-speed')) || 0.05;
      gsap.to(el, {
        x: moveX * 100 * speed * 50,
        yPercent: moveY * 100 * speed * 50,
        duration: 1.5,
        ease: "power2.out"
      });
    });
  });
}

/* ==========================================================================
   4. GSAP SCROLLTRIGGER STACKED CARDS
   ========================================================================== */
function initStackedCards() {
  if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  gsap.registerPlugin(ScrollTrigger);

  const cards = gsap.utils.toArray('.stacked-card');
  
  if (cards.length === 0) return;

  // We want to scale down card N as card N+1 scrolls up over it.
  cards.forEach((card, index) => {
    if (index === cards.length - 1) return; // Last card doesn't get covered

    const innerCard = card.querySelector('.card-inner');
    
    gsap.to(innerCard, {
      scale: 0.92,
      opacity: 0.55,
      ease: "none",
      scrollTrigger: {
        trigger: cards[index + 1],
        start: "top bottom", // Start as soon as the next card enters the viewport
        end: `top top+=${120 + ((index + 1) * 40)}`, // Dynamically calculate the sticky top offset of the next card
        scrub: true
      }
    });
  });
}

/* ==========================================================================
   5. INTERACTIVE MUSIC PLAYER BENTO WIDGET
   ========================================================================== */
function initMusicVibeWidget() {
  const playPauseBtn = document.querySelector('.play-pause-btn');
  const vinylDisc = document.querySelector('.vinyl-disc');
  const visualizerBars = document.querySelectorAll('.music-bars-anim span');
  
  if (!playPauseBtn || !vinylDisc) return;
  
  let isPlaying = true; // Spinning by default
  
  playPauseBtn.addEventListener('click', () => {
    isPlaying = !isPlaying;
    
    if (isPlaying) {
      // Play / Spin
      playPauseBtn.className = 'fa-solid fa-pause play-pause-btn';
      vinylDisc.classList.add('spinning');
      visualizerBars.forEach(bar => bar.style.animationPlayState = 'running');
    } else {
      // Pause
      playPauseBtn.className = 'fa-solid fa-play play-pause-btn';
      vinylDisc.classList.remove('spinning');
      visualizerBars.forEach(bar => bar.style.animationPlayState = 'paused');
    }
  });
}

/* ==========================================================================
   6. CONTACT FORM CONTROLLER
   ========================================================================== */
function handleFormSubmit(event) {
  event.preventDefault();
  
  const form = document.getElementById('contact-form');
  const submitBtn = document.getElementById('submit-btn');
  const btnText = submitBtn.querySelector('span');
  const successAlert = document.getElementById('form-success');
  
  if (!form || !submitBtn) return;
  
  const nameInput = document.getElementById('contact-name');
  const emailInput = document.getElementById('contact-email');
  const messageInput = document.getElementById('contact-message');
  const originalText = btnText.textContent;

  if (!nameInput.value.trim() || !emailInput.value.trim() || !messageInput.value.trim()) {
    btnText.textContent = "Please fill all fields";
    setTimeout(() => btnText.textContent = originalText, 2000);
    submitBtn.disabled = false;
    submitBtn.style.opacity = '1';
    return;
  }

  // Animate button sending state
  submitBtn.disabled = true;
  submitBtn.style.opacity = '0.7';
  const currentLang = localStorage.getItem('lang') || 'en';
  btnText.textContent = currentLang === 'en' ? "Sending..." : "Enviando...";

  const formData = new FormData(form);

  fetch("https://api.web3forms.com/submit", {
    method: "POST",
    body: formData
  })
  .then(async (response) => {
    if (response.status === 200) {
      successAlert.style.display = 'flex';
      form.reset();
      
      setTimeout(() => {
        successAlert.style.opacity = '0';
        setTimeout(() => {
          successAlert.style.display = 'none';
          successAlert.style.opacity = '1';
        }, 500);
      }, 4000);
    } else {
      console.error(response);
      btnText.textContent = "Error sending message";
    }
  })
  .catch(error => {
    console.error(error);
    btnText.textContent = "Error sending message";
  })
  .finally(() => {
    submitBtn.disabled = false;
    submitBtn.style.opacity = '1';
    setTimeout(() => btnText.textContent = originalText, 2000);
  });
}

/* ==========================================================================
   7. MOBILE NAVIGATION DRAMA
   ========================================================================== */
function initMobileNavigation() {
  const toggleBtn = document.getElementById('mobile-toggle');
  const menu = document.getElementById('main-navigation');
  const links = document.querySelectorAll('.nav-item');
  
  if (!toggleBtn || !menu) return;
  
  toggleBtn.addEventListener('click', () => {
    const isActive = menu.classList.toggle('active');
    toggleBtn.classList.toggle('active', isActive);
    toggleBtn.setAttribute('aria-expanded', isActive);
    
    // Block main body scrolling when overlay is active
    document.body.style.overflow = isActive ? 'hidden' : '';
  });
  
  links.forEach(link => {
    link.addEventListener('click', () => {
      toggleBtn.classList.remove('active');
      menu.classList.remove('active');
      toggleBtn.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menu.classList.contains('active')) {
      toggleBtn.classList.remove('active');
      menu.classList.remove('active');
      toggleBtn.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    }
  });
}

/* ==========================================================================
   8. ACTIVE NAV LINK ON SCROLL (INTERSECTION OBSERVER)
   ========================================================================== */
function initScrollIntersectionReveals() {
  const sections = document.querySelectorAll('.grid-section, .projects-section-horizontal');
  const navItems = document.querySelectorAll('.nav-item');
  
  const observerOptions = {
    root: null,
    rootMargin: '-20% 0px -60% 0px', // strict viewport trigger window
    threshold: 0
  };
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navItems.forEach(item => {
          const href = item.getAttribute('href').substring(1);
          if (href === id) {
            item.classList.add('active');
          } else {
            item.classList.remove('active');
          }
        });
      }
    });
  }, observerOptions);
  
  sections.forEach(sec => observer.observe(sec));
}

function updateActiveNavigationItem() {
  // Force sync visual states on language shift
  const hash = window.location.hash;
  if (!hash) return;
  
  document.querySelectorAll('.nav-item').forEach(item => {
    if (item.getAttribute('href') === hash) {
      item.classList.add('active');
    } else {
      item.classList.remove('active');
    }
  });
}

/* ==========================================================================
   9. DYNAMIC TEXT CURSOR FOLLOWER (FANCY.DESIGN STYLE)
   ========================================================================== */
function initCursorFollower() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const follower = document.getElementById('cursor-follower');
  const textEl = follower ? follower.querySelector('.cursor-text') : null;
  if (!follower || !textEl) return;

  let mouseX = 0;
  let mouseY = 0;
  let followerX = 0;
  let followerY = 0;
  let isActive = false;
  let isMoving = false;

  // Track coordinates
  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    
    if (!isActive) {
      follower.classList.add('active');
      isActive = true;
    }
    
    if (!isMoving) {
      isMoving = true;
      requestAnimationFrame(updateFollowerPosition);
    }
  });

  // Hide cursor when leaving window bounds
  document.addEventListener('mouseleave', () => {
    follower.classList.remove('active');
    isActive = false;
  });

  function updateFollowerPosition() {
    // Smooth fluid glide trailing behind actual cursor
    followerX += (mouseX - followerX) * 0.12;
    followerY += (mouseY - followerY) * 0.12;
    
    follower.style.transform = `translate3d(${followerX}px, ${followerY}px, 0)`;
    
    if (Math.abs(mouseX - followerX) > 0.1 || Math.abs(mouseY - followerY) > 0.1) {
      requestAnimationFrame(updateFollowerPosition);
    } else {
      isMoving = false;
    }
  }

  // Bind hover triggers to DOM elements
  bindCursorHoverEvents();
}

function bindCursorHoverEvents() {
  const follower = document.getElementById('cursor-follower');
  const textEl = follower ? follower.querySelector('.cursor-text') : null;
  if (!follower || !textEl) return;

  function getTranslation(key) {
    const lang = localStorage.getItem('lang') || 'en';
    return TRANSLATIONS[lang][key] || "";
  }

  // Hover mapping definitions
  const hoverMappings = [
    { selector: '.project-slide-card', key: 'cursor_view_case', type: 'expanded' },
    { selector: '.bento-card', key: 'cursor_explore', type: 'expanded' },
    { selector: '.habit-card', key: 'cursor_explore', type: 'expanded' },
    { selector: '.theme-toggle-btn', key: 'cursor_theme', type: 'expanded' },
    { selector: '.lang-btn', key: 'cursor_lang', type: 'expanded' },
    { selector: '#marquee-banner', key: 'cursor_talk', type: 'expanded' },
    { selector: '#submit-btn', key: 'cursor_send', type: 'expanded' },
    { selector: '.direct-link, .footer-links a, .brand-logo', key: 'cursor_visit', type: 'expanded' },
    { selector: 'input, textarea', key: 'cursor_write', type: 'small-expand' }
  ];

  // Helper to attach event listeners
  hoverMappings.forEach(map => {
    document.querySelectorAll(map.selector).forEach(el => {
      el.addEventListener('mouseenter', () => {
        const textValue = getTranslation(map.key);
        textEl.textContent = textValue;
        
        follower.className = 'cursor-follower active'; // reset classes
        follower.classList.add(map.type);
      });
      
      el.addEventListener('mouseleave', () => {
        follower.className = 'cursor-follower active'; // back to default dot
        textEl.textContent = '';
      });
      
      // Dynamic update helper if hovered while language toggles
      el.addEventListener('mousemove', () => {
        if (follower.classList.contains('expanded') || follower.classList.contains('small-expand')) {
          const textValue = getTranslation(map.key);
          if (textEl.textContent !== textValue) {
            textEl.textContent = textValue;
          }
        }
      });
    });
  });
}

/* ==========================================================================
   10. INTERACTIVE MARQUEE BANNER (FANCY.DESIGN STYLE)
   ========================================================================== */
function initInteractiveMarquee() {
  const banner = document.getElementById('marquee-banner');
  const track = document.getElementById('marquee-track');
  if (!banner || !track) return;

  let isHovered = false;

  banner.addEventListener('mouseenter', () => {
    isHovered = true;
    updateInteractiveMarqueeContent();
  });

  banner.addEventListener('mouseleave', () => {
    isHovered = false;
    updateInteractiveMarqueeContent();
  });
  
  // Also support touch inputs
  banner.addEventListener('touchstart', () => {
    isHovered = true;
    updateInteractiveMarqueeContent();
  });
  banner.addEventListener('touchend', () => {
    isHovered = false;
    updateInteractiveMarqueeContent();
  });

  // Initial population
  updateInteractiveMarqueeContent();

  // Intersection Observer to pause animation when offscreen
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        track.style.animationPlayState = 'running';
      } else {
        track.style.animationPlayState = 'paused';
      }
    });
  }, { threshold: 0.01 });

  observer.observe(banner);
}

function updateInteractiveMarqueeContent() {
  const banner = document.getElementById('marquee-banner');
  const track = document.getElementById('marquee-track');
  if (!banner || !track) return;

  const isHovered = banner.matches(':hover') || banner.classList.contains('touching'); // fallback
  const lang = localStorage.getItem('lang') || 'en';
  
  let labelText = TRANSLATIONS[lang]['marquee_base'];
  if (banner.matches(':hover')) {
    labelText = TRANSLATIONS[lang]['marquee_cta'] + " · ";
  }

  // Populate track with repeated elements to ensure smooth infinite loop coverage
  track.innerHTML = '';
  const repeatCount = 20; // safe loop width fill
  for (let i = 0; i < repeatCount; i++) {
    const item = document.createElement('span');
    item.className = 'marquee-item';
    item.innerHTML = labelText;
    track.appendChild(item);
  }
}

function scrollToContact() {
  const contactSection = document.getElementById('contact');
  if (contactSection) {
    contactSection.scrollIntoView({ behavior: 'smooth' });
  }
}

/* ==========================================================================
   11. ARCTIC FLOATING ICE CRYSTALS ENGINE (IGLOO.INC STYLE)
   ========================================================================== */
function initArcticParticles() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const container = document.getElementById('arctic-particles');
  const footer = document.querySelector('.app-footer');
  if (!container || !footer) return;

  let particlesCreated = false;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        container.style.display = 'block';
        if (!particlesCreated) {
          createParticles();
          particlesCreated = true;
        }
      } else {
        container.style.display = 'none';
      }
    });
  }, { threshold: 0.01 });

  observer.observe(footer);

  function createParticles() {
    const particleCount = 20;
    const containerWidth = container.offsetWidth || window.innerWidth;

    for (let i = 0; i < particleCount; i++) {
      const particle = document.createElement('div');
      particle.className = 'ice-crystal';

      // Randomize ice crystal parameters
      const size = Math.random() * 4 + 2; // 2px to 6px
      const startX = Math.random() * containerWidth;
      const driftX = (Math.random() - 0.5) * 80; // random side drift
      const duration = Math.random() * 8 + 6; // 6s to 14s drift time
      const delay = Math.random() * -12; // negative delay to start pre-populated!
      const maxOpacity = Math.random() * 0.4 + 0.15; // 0.15 to 0.55 opacity

      particle.style.width = `${size}px`;
      particle.style.height = `${size}px`;
      particle.style.left = `${startX}px`;
      
      // Set custom CSS variables for keyframe animations
      particle.style.setProperty('--drift-duration', `${duration}s`);
      particle.style.setProperty('--drift-delay', `${delay}s`);
      particle.style.setProperty('--drift-x', `${driftX}px`);
      particle.style.setProperty('--max-opacity', maxOpacity);

      container.appendChild(particle);
    }
  }

  // Handle resizing of containment bounds
  window.addEventListener('resize', () => {
    if (!particlesCreated) return;
    const crystals = container.querySelectorAll('.ice-crystal');
    const width = container.offsetWidth || window.innerWidth;
    crystals.forEach(c => {
      c.style.left = `${Math.random() * width}px`;
    });
  });
}

/* ==========================================================================
   12. TYPEWRITER PRELOADER & ELASTIC TYPOGRAPHY SYSTEMS
   ========================================================================== */

function initPreloader() {
  const preloader = document.getElementById('preloader');
  const typewriterText = document.getElementById('typewriter-text');
  if (!preloader || !typewriterText) {
    document.body.classList.remove('preloading');
    if (window.lenisInstance) window.lenisInstance.start();
    return;
  }

  const lang = localStorage.getItem('lang') || 'en';
  const textToType = TRANSLATIONS[lang] ? TRANSLATIONS[lang]['preloader_text'] : TRANSLATIONS['en']['preloader_text'];
  
  typewriterText.innerHTML = '';
  let index = 0;

  function typeCharacter() {
    if (index < textToType.length) {
      const char = textToType[index];
      const charSpan = document.createElement('span');
      charSpan.className = 'preloader-char';
      
      if (char === ' ') {
        charSpan.innerHTML = '&nbsp;';
      } else {
        charSpan.textContent = char;
      }
      
      typewriterText.appendChild(charSpan);
      index++;
      // Premium typing pacing
      setTimeout(typeCharacter, 60);
    } else {
      // Typing finished, wait, then trigger elastic staggered letter bounce
      setTimeout(triggerPreloaderBounceWave, 250);
    }
  }

  function triggerPreloaderBounceWave() {
    const chars = typewriterText.querySelectorAll('.preloader-char');
    chars.forEach((char, i) => {
      char.style.animationDelay = `${i * 0.03}s`;
      char.classList.add('bounce');
    });

    // Stagger slide up transition of preloader overlay screen after bounce completes
    setTimeout(dismissPreloader, 500);
  }

  function dismissPreloader() {
    preloader.classList.add('fade-out');
    document.body.classList.remove('preloading');
    if (window.lenisInstance) {
      window.lenisInstance.start();
    }
    const rock = document.getElementById('lava-rock-container');
    if (rock) {
      rock.style.opacity = document.documentElement.getAttribute('data-theme') === 'light' ? '0.12' : '0.8';
    }
  }

  // Initiate typewriter
  setTimeout(typeCharacter, 400);
}

/**
 * Parses an element's DOM recursively, wrapping raw text words in word spans, 
 * and characters in character spans. Preserves structural wrapper markup such as styling tags.
 * This prevents text split layouts from breaking words across multiple lines.
 */
function makeTextBouncy(element) {
  if (!element) return;

  function processNode(node) {
    if (node.nodeType === Node.TEXT_NODE) {
      const text = node.textContent;
      const parts = text.split(/(\s+)/);
      const fragment = document.createDocumentFragment();
      
      parts.forEach(part => {
        if (part === '') return;
        if (/^\s+$/.test(part)) {
          fragment.appendChild(document.createTextNode(part));
        } else {
          const wordSpan = document.createElement('span');
          wordSpan.className = 'bouncy-word';
          
          for (let i = 0; i < part.length; i++) {
            const char = part[i];
            const charSpan = document.createElement('span');
            charSpan.className = 'bouncy-char';
            charSpan.textContent = char;
            wordSpan.appendChild(charSpan);
          }
          fragment.appendChild(wordSpan);
        }
      });
      return fragment;
    } else if (node.nodeType === Node.ELEMENT_NODE) {
      const childNodes = Array.from(node.childNodes);
      node.innerHTML = '';
      childNodes.forEach(child => {
        node.appendChild(processNode(child));
      });
      return node;
    }
    return node;
  }
  
  const childNodes = Array.from(element.childNodes);
  element.innerHTML = '';
  childNodes.forEach(child => {
    element.appendChild(processNode(child));
  });
}

/* ==========================================================================
   13. LENIS SMOOTH INERTIA SCROLL SYSTEM
   ========================================================================== */
window.lenisInstance = null;

function initLenisScroll() {
  if (typeof Lenis === 'undefined') return;

  window.lenisInstance = new Lenis({
    duration: 1.2,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    direction: 'vertical',
    gestureDirection: 'vertical',
    smooth: true,
    mouseMultiplier: 1,
    smoothTouch: false,
    touchMultiplier: 2,
    infinite: false,
  });

  if (document.getElementById('preloader')) {
    window.lenisInstance.stop();
  } else {
    window.lenisInstance.start();
    document.body.classList.remove('preloading');
  }

  function raf(time) {
    if (window.lenisInstance) {
      window.lenisInstance.raf(time);
    }
    requestAnimationFrame(raf);
  }

  requestAnimationFrame(raf);
}

/* ==========================================================================
   14. INTERACTIVE HOVER TEXT SCRAMBLER (ORGNZM.STUDIO STYLE)
   ========================================================================== */
function initTextScrambler() {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()';
  
  const targets = document.querySelectorAll('.nav-item, .btn-primary, .btn-secondary, #submit-btn, .footer-links a, .direct-link');
  
  targets.forEach(target => {
    let textContainer = target;
    const innerSpan = target.querySelector('span[data-translate]');
    
    if (innerSpan) {
      textContainer = innerSpan;
    } else if (target.tagName === 'A' && target.querySelector('span')) {
      const span = target.querySelector('span');
      if (span) textContainer = span;
    }
    
    let interval = null;
    
    target.addEventListener('mouseenter', () => {
      const originalText = textContainer.getAttribute('data-scramble-original') || textContainer.textContent.trim();
      if (!textContainer.getAttribute('data-scramble-original')) {
        textContainer.setAttribute('data-scramble-original', originalText);
      }
      
      let iteration = 0;
      clearInterval(interval);
      
      interval = setInterval(() => {
        textContainer.textContent = originalText
          .split('')
          .map((char, index) => {
            if (char === ' ') return ' ';
            if (index < iteration) {
              return originalText[index];
            }
            return chars[Math.floor(Math.random() * chars.length)];
          })
          .join('');
        
        if (iteration >= originalText.length) {
          clearInterval(interval);
          textContainer.textContent = originalText;
        }
        
        iteration += 1 / 3;
      }, 30);
    });
  });
}

/* ==========================================================================
   15. INTERACTIVE TESTIMONIALS SLIDER
   ========================================================================== */
function initAnimatedTestimonials() {
  const imagesContainer = document.getElementById('anim-testim-images');
  const nameEl = document.getElementById('anim-testim-name');
  const desigEl = document.getElementById('anim-testim-desig');
  const quoteEl = document.getElementById('anim-testim-quote');
  const prevBtn = document.getElementById('anim-testim-prev');
  const nextBtn = document.getElementById('anim-testim-next');

  if (!imagesContainer || !nameEl) return;

  const testimonials = [
    {
      quote: "Victor's UI/UX redesign of our fintech app was a game-changer. He simplified complex financial data into an incredibly intuitive interface. Our user retention skyrocketed by 40%.",
      name: "Oluwaseun Adebayo",
      designation: "Founder & CEO at PayNaira",
      src: "assets/testim_oluwaseun.jpg"
    },
    {
      quote: "Victor transformed our complex checkout pipeline into a remarkably clean, high-fidelity experience. User drop-offs dropped by 35% in the first month.",
      name: "Sarah Chen",
      designation: "Co-Founder & COO at QuickBite Group",
      src: "assets/testim_sarah.jpg"
    },
    {
      quote: "His branding and visual strategy for our organic products gave us the premium feel we desperately needed. Sales doubled purely because of the new brand trust.",
      name: "Chiamaka Nwosu",
      designation: "Marketing Director at NatureEdge",
      src: "assets/testim_chiamaka.jpg"
    },
    {
      quote: "His ability to bridge quantitative behavioral research with visual dashboard systems is rare. The interface is clean, intuitive, and highly functional.",
      name: "Marcus Vance",
      designation: "VP of Product at Pulse Analytics",
      src: "assets/testim_marcus.jpg"
    },
    {
      quote: "Victor's design precision and strategic narrative helped us secure our seed funding. The investor pitch deck and visual MVP were masterfully executed.",
      name: "Elena Rostova",
      designation: "Founder at Ventura Ecosystems",
      src: "assets/testim_elena.jpg"
    }
  ];

  let active = 0;
  let autoplayInterval;

  // Generate Image Elements
  const imageElements = testimonials.map((testim, index) => {
    const img = document.createElement('img');
    img.src = testim.src;
    img.alt = testim.name;
    img.draggable = false;
    img.className = 'anim-testim-img';
    // Pre-calculate a random rotation for inactive state (-10 to 10 deg)
    img.dataset.rot = Math.floor(Math.random() * 21) - 10;
    imagesContainer.appendChild(img);
    return img;
  });

  function render() {
    // Render images
    imageElements.forEach((img, index) => {
      const isActive = index === active;
      if (isActive) {
        img.style.opacity = '1';
        img.style.transform = `scale(1) translateZ(0) rotateY(0) translateY(0)`;
        img.style.zIndex = '999';
      } else {
        img.style.opacity = '0.7';
        img.style.transform = `scale(0.95) translateZ(-100px) rotate(${img.dataset.rot}deg)`;
        img.style.zIndex = testimonials.length + 2 - index;
      }
    });

    // Render Text Wrapper Entrance
    const textWrap = document.getElementById('anim-testim-text-wrap');
    textWrap.style.opacity = '0';
    textWrap.style.transform = 'translateY(20px)';
    
    setTimeout(() => {
      nameEl.textContent = testimonials[active].name;
      desigEl.textContent = testimonials[active].designation;
      
      // Render Words (Staggered)
      quoteEl.innerHTML = '';
      const words = testimonials[active].quote.split(' ');
      words.forEach((word, index) => {
        const span = document.createElement('span');
        span.className = 'anim-testim-word';
        span.innerHTML = word + '&nbsp;';
        quoteEl.appendChild(span);
        
        // Trigger reflow and apply reveal class with stagger
        setTimeout(() => {
          span.classList.add('revealed');
        }, 20 * index);
      });

      textWrap.style.opacity = '1';
      textWrap.style.transform = 'translateY(0)';
    }, 200);
  }

  function handleNext() {
    active = (active + 1) % testimonials.length;
    render();
  }

  function handlePrev() {
    active = (active - 1 + testimonials.length) % testimonials.length;
    render();
  }

  prevBtn.addEventListener('click', () => {
    handlePrev();
    resetAutoplay();
  });
  
  nextBtn.addEventListener('click', () => {
    handleNext();
    resetAutoplay();
  });

  function resetAutoplay() {
    clearInterval(autoplayInterval);
    autoplayInterval = setInterval(handleNext, 5000);
  }

  // Initial render
  render();
  resetAutoplay();
}

/* ==========================================================================
   16. SCROLL-ANIMATED LAVA ROCK PARALLAX & BOBBING
   ========================================================================== */
function initScrollRockAnimation() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const container = document.getElementById('lava-rock-container');
  const rock = document.getElementById('lava-rock');
  if (!container || !rock) return;

  if (window.lenisInstance) {
    function tick() {
      if (!window.lenisInstance) return;
      
      const scroll = window.lenisInstance.scroll;
      
      // 1. Z-axis Rotation: Spin the rock slower/faster based on scroll position
      const targetRotation = scroll * 0.08;
      
      // 2. Parallax Shift: Slide the rock vertically slightly in opposite direction
      const targetTranslation = Math.sin(scroll * 0.0015) * 35;
      
      // 3. Passive Bobbing: Floating offset when stationary (harmonic sine wave)
      const bobbing = Math.cos(Date.now() * 0.0015) * 8;
      
      // 4. Fade Out on Scroll: Disappear as we scroll down
      const opacity = Math.max(0, 0.8 - (scroll / 1200));

      // Update styling
      rock.style.transform = `rotate(${targetRotation}deg) translateY(${targetTranslation + bobbing}px)`;
      container.style.opacity = opacity;
      
      requestAnimationFrame(tick);
    }
    
    requestAnimationFrame(tick);
  }
}

/* ==========================================================================
   17. SECTOR EXPERTISE / SERVICES SLIDER INTERACTION
   ========================================================================== */
function initNichesHoverSlider() {
  const container = document.querySelector('.niches-container-split');
  if (!container) return;

  const items = container.querySelectorAll('.niche-item');
  const imgs = container.querySelectorAll('.display-img');

  if (!items.length || !imgs.length) return;

  items.forEach(item => {
    item.addEventListener('mouseenter', () => {
      const targetIndex = item.getAttribute('data-service-index');

      items.forEach(el => el.classList.remove('active'));
      item.classList.add('active');

      imgs.forEach((img, idx) => {
        if (String(idx) === targetIndex) {
          img.classList.add('active');
          if (img.tagName === 'VIDEO') {
            img.play().catch(() => {});
          }
        } else {
          img.classList.remove('active');
        }
      });
    });
  });
}

/* ==========================================================================
   18. GLOWING TIMELINE PATH PROGRESS
   ========================================================================== */
function initTimelinePathing() {
  const grid = document.querySelector('.experience-timeline-grid');
  const rows = document.querySelectorAll('.timeline-row');
  
  if (!grid || !rows.length) return;

  function updateTimeline() {
    const gridRect = grid.getBoundingClientRect();
    const viewportHeight = window.innerHeight;
    
    // Growth boundaries
    const startTrigger = viewportHeight * 0.75;
    const endTrigger = viewportHeight * 0.25;
    
    const gridTop = gridRect.top;
    const gridHeight = gridRect.height;
    
    // Calculate progress fraction
    const scrollDist = startTrigger - gridTop;
    let progress = scrollDist / gridHeight;
    progress = Math.max(0, Math.min(1, progress));
    
    grid.style.setProperty('--timeline-progress', `${progress * 100}%`);
    
    // Light up nodes that the glowing line has reached
    rows.forEach(row => {
      const dot = row.querySelector('.marker-dot');
      if (!dot) return;
      
      const dotRect = dot.getBoundingClientRect();
      // If the dot is above the trigger line, illuminate it!
      if (dotRect.top < startTrigger) {
        row.classList.add('illuminated');
      } else {
        row.classList.remove('illuminated');
      }
    });
  }

  // Bind to Lenis scrolling for seamless updates
  if (window.lenisInstance) {
    window.lenisInstance.on('scroll', updateTimeline);
  } else {
    window.addEventListener('scroll', updateTimeline);
  }
  
  // Trigger initial check
  setTimeout(updateTimeline, 200);
}
/* ==========================================================================
   14. SKILLS TABS LOGIC
   ========================================================================== */
function initSkillsTabs() {
  const tabBtns = document.querySelectorAll('.skill-tab-btn');
  const tabPanes = document.querySelectorAll('.skill-pane');

  if (tabBtns.length === 0) return;

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Remove active from all
      tabBtns.forEach(b => b.classList.remove('active'));
      tabPanes.forEach(p => p.classList.remove('active'));

      // Add active to clicked
      btn.classList.add('active');
      const targetId = `pane-${btn.getAttribute('data-tab')}`;
      const targetPane = document.getElementById(targetId);
      if (targetPane) {
        targetPane.classList.add('active');
      }
    });
  });
}

/* ==========================================================================
   15. HERO PARALLAX LOGIC
   ========================================================================== */
function initHeroParallax() {
  if (typeof gsap === 'undefined') return;
  const heroSection = document.querySelector('.hero-section');
  if (!heroSection) return;

  const bgText = heroSection.querySelector('.hero-bg-text');
  const heroGrid = heroSection.querySelector('.hero-grid');

  if (bgText && heroGrid) {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: heroSection,
        start: "top top",
        end: "bottom top",
        scrub: 1
      }
    });

    // Move background text UP very slowly (deep parallax)
    tl.to(bgText, {
      yPercent: -20,
      ease: "none"
    }, 0);

    // Move foreground elements UP faster (midground parallax)
    tl.to(heroGrid, {
      yPercent: 15,
      ease: "none"
    }, 0);
  }
}

/* ==========================================================================
   16. FOOTER SPARKLES (tsParticles)
   ========================================================================== */
function initFooterSparkles() {
  if (typeof tsParticles === 'undefined') return;

  // Use the exact config translated from the React SparklesCore component
  tsParticles.load("footer-sparkles", {
    background: {
      color: {
        value: "transparent",
      },
    },
    fullScreen: {
      enable: false,
      zIndex: 0,
    },
    fpsLimit: 120,
    interactivity: {
      events: {
        onClick: {
          enable: true,
          mode: "push",
        },
        onHover: {
          enable: false,
          mode: "repulse",
        },
        resize: true,
      },
      modes: {
        push: {
          quantity: 4,
        },
        repulse: {
          distance: 200,
          duration: 0.4,
        },
      },
    },
    particles: {
      bounce: {
        horizontal: { value: 1 },
        vertical: { value: 1 },
      },
      collisions: {
        absorb: { speed: 2 },
        bounce: {
          horizontal: { value: 1 },
          vertical: { value: 1 },
        },
        enable: false,
        maxSpeed: 50,
        mode: "bounce",
        overlap: {
          enable: true,
          retries: 0,
        },
      },
      color: {
        value: "#ffffff",
      },
      move: {
        angle: { offset: 0, value: 90 },
        direction: "none",
        enable: true,
        outModes: {
          default: "out",
        },
        random: false,
        speed: { min: 0.1, max: 1 },
        straight: false,
      },
      number: {
        density: {
          enable: true,
          width: 400,
          height: 400,
        },
        limit: { mode: "delete", value: 0 },
        value: 120,
      },
      opacity: {
        value: { min: 0.1, max: 1 },
        animation: {
          count: 0,
          enable: true,
          speed: 4,
          sync: false,
          mode: "auto",
          startValue: "random",
          destroy: "none",
        },
      },
      shape: {
        type: "circle",
      },
      size: {
        value: { min: 1, max: 3 },
      },
    },
    detectRetina: true,
  });
}

document.addEventListener('DOMContentLoaded', () => {
  initSkillsTabs();
  initHeroParallax();
  initFooterSparkles();
});


document.addEventListener("DOMContentLoaded", () => {
  if (typeof initCertificationsSlider === "function") {
    initCertificationsSlider();
  }
});


/* ==========================================================================
   CERTIFICATIONS SLIDER
   ========================================================================== */
function initCertificationsSlider() {
  const slider = document.getElementById("certs-slider");
  const prevBtn = document.getElementById("cert-prev");
  const nextBtn = document.getElementById("cert-next");
  const dotsContainer = document.getElementById("cert-dots");
  
  if (!slider || !prevBtn || !nextBtn || !dotsContainer) return;

  const slides = slider.querySelectorAll(".cert-slide");
  const totalSlides = slides.length;
  let currentIndex = 0;

  // Create dots
  slides.forEach((_, index) => {
    const dot = document.createElement("button");
    dot.classList.add("slider-dot");
    if (index === 0) dot.classList.add("active");
    dot.addEventListener("click", () => goToSlide(index));
    dotsContainer.appendChild(dot);
  });

  const dots = dotsContainer.querySelectorAll(".slider-dot");

  function updateDots() {
    dots.forEach(d => d.classList.remove("active"));
    dots[currentIndex].classList.add("active");
  }

  function goToSlide(index) {
    currentIndex = index;
    const slideWidth = slider.clientWidth;
    slider.scrollTo({
      left: slideWidth * currentIndex,
      behavior: "smooth"
    });
    updateDots();
  }

  prevBtn.addEventListener("click", () => {
    currentIndex = (currentIndex > 0) ? currentIndex - 1 : totalSlides - 1;
    goToSlide(currentIndex);
  });

  nextBtn.addEventListener("click", () => {
    currentIndex = (currentIndex < totalSlides - 1) ? currentIndex + 1 : 0;
    goToSlide(currentIndex);
  });

  // Wrap images for parallax to prevent breaking CSS hover scaling
  slides.forEach((slide) => {
    const img = slide.querySelector("img");
    if (img && !img.parentElement.classList.contains("parallax-wrapper")) {
      const wrapper = document.createElement("div");
      wrapper.className = "parallax-wrapper";
      wrapper.style.width = "100%";
      wrapper.style.height = "100%";
      wrapper.style.display = "flex";
      wrapper.style.justifyContent = "center";
      wrapper.style.alignItems = "center";
      
      slide.insertBefore(wrapper, img);
      wrapper.appendChild(img);
    }
  });

  // Function to apply parallax
  function updateParallax() {
    const slideWidth = slider.clientWidth;
    const scrollLeft = slider.scrollLeft;

    slides.forEach((slide) => {
      const wrapper = slide.querySelector(".parallax-wrapper");
      if (wrapper) {
        const slideOffset = slide.offsetLeft - scrollLeft;
        const ratio = slideOffset / slideWidth;
        // Max shift of 25% for a nice 3D gliding effect
        const parallaxX = -ratio * 25; 
        wrapper.style.transform = `translateX(${parallaxX}%)`;
      }
    });
  }

  // Update dots and parallax on manual scroll
  slider.addEventListener("scroll", () => {
    const slideWidth = slider.clientWidth;
    const newIndex = Math.round(slider.scrollLeft / slideWidth);
    if (newIndex !== currentIndex && newIndex >= 0 && newIndex < totalSlides) {
      currentIndex = newIndex;
      updateDots();
    }
    
    // Apply parallax
    requestAnimationFrame(updateParallax);
  });

  // Initial parallax apply
  updateParallax();

  // Autoplay functionality
  let autoplayInterval;
  
  function startAutoplay() {
    stopAutoplay();
    autoplayInterval = setInterval(() => {
      currentIndex = (currentIndex < totalSlides - 1) ? currentIndex + 1 : 0;
      goToSlide(currentIndex);
    }, 4000);
  }
  
  function stopAutoplay() {
    if (autoplayInterval) clearInterval(autoplayInterval);
  }

  // Start autoplay initially
  startAutoplay();

  // Pause autoplay on interaction (hover/touch)
  const sliderContainer = document.querySelector(".certs-slider-container");
  if (sliderContainer) {
    sliderContainer.addEventListener("mouseenter", stopAutoplay);
    sliderContainer.addEventListener("mouseleave", startAutoplay);
    sliderContainer.addEventListener("touchstart", stopAutoplay, { passive: true });
    sliderContainer.addEventListener("touchend", startAutoplay, { passive: true });
  }
}

document.addEventListener("DOMContentLoaded", () => {
  initCertificationsSlider();
});



/* ==========================================================================
   PINNED HORIZONTAL PROJECTS SHOWCASE
   ========================================================================== */
function initHorizontalProjectsScroll() {
  if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const section = document.querySelector('.projects-horizontal-section');
  const track = document.getElementById('projects-track');
  if (!section || !track) return;

  gsap.registerPlugin(ScrollTrigger);

  // Kill existing ScrollTrigger with this id if re-initialized
  const existingST = ScrollTrigger.getById('projectsHorizontalPin');
  if (existingST) existingST.kill();

  const mm = gsap.matchMedia();

  mm.add("(min-width: 992px)", () => {
    const getScrollDistance = () => {
      const distance = track.scrollWidth - window.innerWidth + 120;
      return -(Math.max(0, distance));
    };

    gsap.to(track, {
      x: getScrollDistance,
      ease: "none",
      scrollTrigger: {
        id: 'projectsHorizontalPin',
        trigger: section,
        start: "top top",
        end: () => "+=" + Math.abs(getScrollDistance()),
        pin: true,
        scrub: 1,
        invalidateOnRefresh: true,
        anticipatePin: 1
      }
    });
  });
}

function initProjectsCursorFollower() {
  const section = document.querySelector('.projects-horizontal-section');
  const pill = document.getElementById('projects-cursor-pill');
  if (!section || !pill) return;

  section.addEventListener('mouseenter', () => {
    pill.classList.add('visible');
  });

  section.addEventListener('mouseleave', () => {
    pill.classList.remove('visible');
  });

  section.addEventListener('mousemove', (e) => {
    pill.style.transform = "translate3d(" + e.clientX + "px, " + e.clientY + "px, 0) translate(-50%, -50%)";
  });
}


/* ==========================================================================
   DELIVERY MECHANICS ACCORDION CONTROLLER
   ========================================================================== */
function initMechanicsAccordion() {
  const items = document.querySelectorAll('.mechanic-accordion-item');
  if (!items.length) return;

  items.forEach(item => {
    const trigger = item.querySelector('.mechanic-trigger');
    const panel = item.querySelector('.mechanic-panel');
    if (!trigger || !panel) return;

    trigger.addEventListener('click', () => {
      const isExpanded = trigger.getAttribute('aria-expanded') === 'true';

      // Close all other items
      items.forEach(otherItem => {
        const otherTrigger = otherItem.querySelector('.mechanic-trigger');
        const otherPanel = otherItem.querySelector('.mechanic-panel');
        if (otherTrigger && otherPanel && otherItem !== item) {
          otherTrigger.setAttribute('aria-expanded', 'false');
          otherPanel.classList.remove('open');
          otherPanel.style.maxHeight = null;
        }
      });

      // Toggle current
      if (isExpanded) {
        trigger.setAttribute('aria-expanded', 'false');
        panel.classList.remove('open');
        panel.style.maxHeight = null;
      } else {
        trigger.setAttribute('aria-expanded', 'true');
        panel.classList.add('open');
        panel.style.maxHeight = panel.scrollHeight + 'px';
      }
    });
  });
}


/* ==========================================================================
   MONOLITH CONTROLLERS: ACCORDION & HORIZONTAL DRAG
   ========================================================================== */
function initMonolithToggles() {
  const rows = document.querySelectorAll('.mechanic-row');
  if (!rows.length) return;

  rows.forEach(row => {
    const toggle = row.querySelector('.mechanic-toggle');
    const drawer = row.querySelector('.mechanic-drawer');
    if (!toggle || !drawer) return;

    toggle.addEventListener('click', () => {
      const isExpanded = toggle.getAttribute('aria-expanded') === 'true';

      // Close all
      rows.forEach(otherRow => {
        const otherToggle = otherRow.querySelector('.mechanic-toggle');
        const otherDrawer = otherRow.querySelector('.mechanic-drawer');
        if (otherToggle && otherDrawer && otherRow !== row) {
          otherToggle.setAttribute('aria-expanded', 'false');
          otherDrawer.classList.remove('open');
          otherDrawer.style.maxHeight = null;
        }
      });

      if (isExpanded) {
        toggle.setAttribute('aria-expanded', 'false');
        drawer.classList.remove('open');
        drawer.style.maxHeight = null;
      } else {
        toggle.setAttribute('aria-expanded', 'true');
        drawer.classList.add('open');
        drawer.style.maxHeight = drawer.scrollHeight + 'px';
      }
    });
  });
}

function initMonolithDragScroll() {
  const slider = document.querySelector('.cases-track-viewport');
  if (!slider) return;

  let isDown = false;
  let startX;
  let scrollLeft;

  slider.addEventListener('mousedown', (e) => {
    isDown = true;
    slider.classList.add('active');
    startX = e.pageX - slider.offsetLeft;
    scrollLeft = slider.scrollLeft;
  });

  slider.addEventListener('mouseleave', () => {
    isDown = false;
  });

  slider.addEventListener('mouseup', () => {
    isDown = false;
  });

  slider.addEventListener('mousemove', (e) => {
    if (!isDown) return;
    e.preventDefault();
    const x = e.pageX - slider.offsetLeft;
    const walk = (x - startX) * 1.8; // scroll speed multiplier
    slider.scrollLeft = scrollLeft - walk;
  });
}


/* ==========================================================================
   TOF-SPEC INTERACTION CONTROLLER (RECORDING 2026-10-14 SPEC)
   ========================================================================== */

function initTofTypewriter() {
  const el = document.getElementById('tof-typewriter-text');
  if (!el) return;

  const phrases = [
    "Product Designer & Creative Technologist",
    "Quantitative UX & Behavioral Strategist",
    "High-Fidelity Interface Architect",
    "Venture Pitch & Seed Growth Systems"
  ];

  let phraseIdx = 0;
  let charIdx = 0;
  let isDeleting = false;
  let typingSpeed = 70;

  function type() {
    const current = phrases[phraseIdx];

    if (isDeleting) {
      el.textContent = current.substring(0, charIdx - 1);
      charIdx--;
      typingSpeed = 28;
    } else {
      el.textContent = current.substring(0, charIdx + 1);
      charIdx++;
      typingSpeed = 65;
    }

    if (!isDeleting && charIdx === current.length) {
      isDeleting = true;
      typingSpeed = 2200;
    } else if (isDeleting && charIdx === 0) {
      isDeleting = false;
      phraseIdx = (phraseIdx + 1) % phrases.length;
      typingSpeed = 350;
    }

    setTimeout(type, typingSpeed);
  }

  type();
}

function initTofLetterboxCarousel() {
  const frame = document.getElementById('tof-letterbox-frame');
  const container = document.querySelector('.tof-letterbox-container');
  const heroSection = document.querySelector('.tof-hero-section');
  if (!frame || !container) return;

  const slides = frame.querySelectorAll('.tof-slide');
  if (slides.length > 1) {
    let current = 0;
    setInterval(() => {
      slides[current].classList.remove('active');
      current = (current + 1) % slides.length;
      slides[current].classList.add('active');
    }, 4500);
  }

  // ═══ 1. GSAP SCROLLTRIGGER PARALLAX SCRUB (Tofunmi Signature Effect) ═══
  if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined' && heroSection) {
    gsap.registerPlugin(ScrollTrigger);

    // Subtle scale and vertical float on the letterbox frame as user scrolls through hero
    gsap.fromTo(container,
      { scale: 0.96, y: 0 },
      {
        scale: 1.02,
        y: -32,
        ease: 'none',
        scrollTrigger: {
          trigger: heroSection,
          start: 'top top',
          end: 'bottom top',
          scrub: true
        }
      }
    );

    // Parallax window scrub: inner media slides vertically inside the frame
    const parallaxInners = container.querySelectorAll('.tof-parallax-inner');
    if (parallaxInners.length) {
      gsap.fromTo(parallaxInners,
        { yPercent: -8 },
        {
          yPercent: 8,
          ease: 'none',
          scrollTrigger: {
            trigger: heroSection,
            start: 'top top',
            end: 'bottom top',
            scrub: true
          }
        }
      );
    }

    // Headline and typewriter lift softly on scroll for depth separation
    const headline = heroSection.querySelector('.tof-hero-headline');
    const tw = heroSection.querySelector('.tof-typewriter-wrap');
    if (headline) {
      gsap.to(headline, {
        y: -36,
        opacity: 0.78,
        ease: 'none',
        scrollTrigger: {
          trigger: heroSection,
          start: 'top top',
          end: 'bottom top',
          scrub: true
        }
      });
    }
    if (tw) {
      gsap.to(tw, {
        y: -20,
        opacity: 0.82,
        ease: 'none',
        scrollTrigger: {
          trigger: heroSection,
          start: 'top top',
          end: 'bottom top',
          scrub: true
        }
      });
    }
  }

  // ═══ 2. SUBTLE MOUSE TILT (On Inner Frame Only, No Transform Conflict) ═══
  if (heroSection && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    heroSection.addEventListener('mousemove', (e) => {
      const rect = heroSection.getBoundingClientRect();
      const xNorm = (e.clientX - rect.left) / rect.width - 0.5;
      const yNorm = (e.clientY - rect.top) / rect.height - 0.5;
      frame.style.transform = `perspective(1000px) rotateY(${xNorm * 3}deg) rotateX(${-yNorm * 3}deg)`;
    });

    heroSection.addEventListener('mouseleave', () => {
      frame.style.transform = 'perspective(1000px) rotateY(0deg) rotateX(0deg)';
    });
  }
}

/* ==========================================================================
   TOF HORIZONTAL PARALLAX SHOWCASE (GSAP SCROLLTRIGGER PINNED + SCRUB)
   ========================================================================== */
function initTofHorizontalParallax() {
  if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') {
    console.warn('GSAP or ScrollTrigger not loaded');
    return;
  }
  
  gsap.registerPlugin(ScrollTrigger);

  const section = document.querySelector('.tof-horizontal-parallax-section');
  const track = document.getElementById('tof-h-track');
  if (!section || !track) {
    // Silent no-op when horizontal rail is not present on the page
    return;
  }

  // Kill any existing triggers for this section
  const oldST = ScrollTrigger.getById('tofHorizontalProjectsPin');
  if (oldST) oldST.kill();

  const mm = gsap.matchMedia();

  // Desktop Pinning + Horizontal Parallax Scrub
  mm.add("(min-width: 992px)", () => {
    const getScrollDistance = () => {
      // Calculates exact translation so the final card is 100% visible on screen with generous right margin
      return Math.max(0, track.scrollWidth - window.innerWidth + 80);
    };

    // 1. Pinned Horizontal Track Translation
    const horizontalTween = gsap.to(track, {
      x: () => -getScrollDistance(),
      ease: "none",
      scrollTrigger: {
        id: "tofHorizontalProjectsPin",
        trigger: section,
        start: "top top",
        end: () => "+=" + (getScrollDistance() * 1.15),
        pin: true,
        scrub: 0.8,
        invalidateOnRefresh: true,
        anticipatePin: 1
      }
    });

    // 2. Counter-Scrub Parallax on Inner Media Windows
    const parallaxMedia = track.querySelectorAll('.tof-h-parallax-media');
    parallaxMedia.forEach((media) => {
      gsap.fromTo(media,
        { xPercent: -10 },
        {
          xPercent: 10,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: () => "+=" + getScrollDistance(),
            scrub: 0.8
          }
        }
      );
    });

    // Refresh ScrollTrigger once images/fonts load
    window.addEventListener('load', () => {
      ScrollTrigger.refresh();
    });
  });
}

function initTofFaqAccordion() {
  const faqSection = document.getElementById('mechanics');
  if (!faqSection) return;

  // 1. Headline Slit Reveal Controller
  const headline = faqSection.querySelector('.stf-title[data-slit="true"]');
  if (headline) {
    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver((entries) => {
        if (entries.some(e => e.isIntersecting)) {
          requestAnimationFrame(() => {
            faqSection.setAttribute('data-intro', 'done');
          });
          observer.disconnect();
        }
      }, { threshold: 0.15 });
      observer.observe(faqSection);
      setTimeout(() => faqSection.setAttribute('data-intro', 'done'), 2200);
    } else {
      faqSection.setAttribute('data-intro', 'done');
    }
  }

  // 2. Real-time Search Controller
  const searchInput = faqSection.querySelector('#stf-q');
  const clearBtn = faqSection.querySelector('.stf-clear');
  const countEl = faqSection.querySelector('.stf-count');
  const emptyEl = faqSection.querySelector('.stf-empty');
  const emptyQuerySpan = faqSection.querySelector('.stf-empty-query');
  const resetBtn = faqSection.querySelector('.stf-reset');

  const items = faqSection.querySelectorAll('.stf-item');
  if (!items.length) return;

  const itemData = Array.from(items).map((item) => {
    const qLabel = item.querySelector('.stf-q-text');
    const answerP = item.querySelector('.stf-text p');
    return {
      item,
      qText: qLabel ? qLabel.textContent : '',
      aText: answerP ? answerP.textContent : '',
      labels: item.querySelectorAll('.stf-q-text'),
      answerP
    };
  });

  function escapeRegex(str) {
    return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }

  function highlightMatches(text, words) {
    if (!words.length || !text) return text;
    let marked = text;
    words.forEach(w => {
      const escaped = escapeRegex(w);
      const regex = new RegExp('(' + escaped + ')', 'gi');
      marked = marked.replace(regex, '<mark class="stf-mark">$1</mark>');
    });
    return marked;
  }

  function filterQuestions(query) {
    const q = query.trim().toLowerCase();
    const words = q.split(/\s+/).filter(Boolean);

    if (clearBtn) {
      clearBtn.style.display = q ? 'inline-block' : 'none';
    }

    let matchCount = 0;
    itemData.forEach(({ item, qText, aText, labels, answerP }) => {
      const combined = (qText + ' ' + aText).toLowerCase();
      const isMatch = !words.length || words.every(w => combined.includes(w));

      if (isMatch) {
        matchCount++;
        item.style.display = '';
        labels.forEach(lbl => {
          lbl.innerHTML = words.length ? highlightMatches(qText, words) : qText;
        });
        if (answerP) {
          answerP.innerHTML = words.length ? highlightMatches(aText, words) : aText;
        }
      } else {
        item.style.display = 'none';
      }
    });

    if (countEl) {
      countEl.textContent = words.length ? matchCount + ' of ' + itemData.length + ' questions' : '';
    }

    if (emptyEl) {
      if (words.length && matchCount === 0) {
        emptyEl.style.display = 'block';
        if (emptyQuerySpan) emptyQuerySpan.textContent = query.trim();
      } else {
        emptyEl.style.display = 'none';
      }
    }
  }

  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      filterQuestions(e.target.value);
    });

    searchInput.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        searchInput.value = '';
        filterQuestions('');
      }
      if (e.key === 'ArrowDown') {
        const firstVisible = Array.from(items).find(it => it.style.display !== 'none');
        if (firstVisible) {
          const btn = firstVisible.querySelector('.stf-btn');
          if (btn) btn.focus();
        }
      }
    });
  }

  if (clearBtn) {
    clearBtn.addEventListener('click', () => {
      if (searchInput) searchInput.value = '';
      filterQuestions('');
      if (searchInput) searchInput.focus();
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      if (searchInput) searchInput.value = '';
      filterQuestions('');
      if (searchInput) searchInput.focus();
    });
  }

  // 3. Row Accordion State & Dual-Layer Ink Flood
  const closeTimers = {};

  function setItemState(item, state) {
    const id = item.id;
    if (closeTimers[id]) {
      clearTimeout(closeTimers[id]);
      delete closeTimers[id];
    }

    const btn = item.querySelector('.stf-btn');
    if (state === 'open') {
      item.setAttribute('data-state', 'open');
      if (btn) btn.setAttribute('aria-expanded', 'true');
    } else if (state === 'closing') {
      item.setAttribute('data-state', 'closing');
      if (btn) btn.setAttribute('aria-expanded', 'false');
      closeTimers[id] = setTimeout(() => {
        item.setAttribute('data-state', 'closed');
        delete closeTimers[id];
      }, 290);
    } else {
      item.setAttribute('data-state', 'closed');
      if (btn) btn.setAttribute('aria-expanded', 'false');
    }
  }

  items.forEach((item, index) => {
    const btn = item.querySelector('.stf-btn');
    if (!btn) return;

    btn.addEventListener('click', () => {
      const currentState = item.getAttribute('data-state');
      const isOpen = currentState === 'open';

      // Signature single open: wipe out other open items to the right
      items.forEach(other => {
        if (other !== item && other.getAttribute('data-state') === 'open') {
          setItemState(other, 'closing');
        }
      });

      if (isOpen) {
        setItemState(item, 'closing');
      } else {
        setItemState(item, 'open');
      }
    });

    // Keyboard roving focus between visible questions
    btn.addEventListener('keydown', (e) => {
      const visibleItems = Array.from(items).filter(it => it.style.display !== 'none');
      const curIndex = visibleItems.indexOf(item);
      let targetIndex = -1;

      if (e.key === 'ArrowDown') {
        targetIndex = (curIndex + 1) % visibleItems.length;
      } else if (e.key === 'ArrowUp') {
        targetIndex = (curIndex - 1 + visibleItems.length) % visibleItems.length;
      } else if (e.key === 'Home') {
        targetIndex = 0;
      } else if (e.key === 'End') {
        targetIndex = visibleItems.length - 1;
      }

      if (targetIndex >= 0 && visibleItems[targetIndex]) {
        e.preventDefault();
        const targetBtn = visibleItems[targetIndex].querySelector('.stf-btn');
        if (targetBtn) targetBtn.focus();
      }
    });

    // Copy link buttons
    const copyBtn = item.querySelector('.stf-copy');
    if (copyBtn) {
      copyBtn.addEventListener('click', async (e) => {
        e.stopPropagation();
        const hashId = item.id;
        const url = window.location.origin + window.location.pathname + '#' + hashId;
        try {
          await navigator.clipboard.writeText(url);
        } catch {
          const ta = document.createElement('textarea');
          ta.value = url;
          ta.setAttribute('readonly', '');
          ta.style.position = 'fixed';
          ta.style.opacity = '0';
          document.body.appendChild(ta);
          ta.select();
          try { document.execCommand('copy'); } catch (err) {}
          ta.remove();
        }
        copyBtn.textContent = 'Link copied';
        setTimeout(() => {
          copyBtn.textContent = 'Copy link';
        }, 1800);
      });
    }
  });

  // Check URL hash on load or hashchange
  function checkHash() {
    if (window.location.hash) {
      const target = document.querySelector(window.location.hash);
      if (target && target.classList.contains('stf-item')) {
        setTimeout(() => {
          setItemState(target, 'open');
          target.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }, 300);
      }
    }
  }

  checkHash();
  window.addEventListener('hashchange', checkHash);
}

function initTofHeaderScroll() {
  const header = document.querySelector('.tof-header');
  const toggleBtn = document.getElementById('mobile-toggle');
  const overlay = document.getElementById('tof-nav-overlay');
  const bar1 = document.querySelector('.tof-toggle-bar.bar-1');
  const bar2 = document.querySelector('.tof-toggle-bar.bar-2');
  const heroTrack = document.getElementById('hero');

  let isOpen = false;
  let lastScrollY = window.scrollY;
  let headerTicking = false;

  const setOverlayState = (open) => {
    isOpen = open;
    if (!overlay) return;
    overlay.classList.toggle('is-open', isOpen);
    overlay.setAttribute('aria-hidden', isOpen ? 'false' : 'true');
    document.body.classList.toggle('nav-overlay-open', isOpen);
    if (toggleBtn) toggleBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    if (isOpen) {
      if (header) header.classList.remove('is-hidden');
      if (bar1) bar1.style.transform = 'translateY(3.75px) rotate(45deg)';
      if (bar2) bar2.style.transform = 'translateY(-3.75px) rotate(-45deg)';
    } else {
      if (bar1) bar1.style.transform = 'none';
      if (bar2) bar2.style.transform = 'none';
    }
  };

  // Smart header background & hide-on-scroll-down (below hero only)
  if (header) {
    const updateHeader = () => {
      headerTicking = false;
      const y = window.scrollY;
      header.classList.toggle('is-scrolled', y > 30);

      if (isOpen) {
        header.classList.remove('is-hidden');
        lastScrollY = y;
        return;
      }

      const heroThreshold = heroTrack ? (heroTrack.offsetTop + heroTrack.offsetHeight - 80) : 160;
      const belowHero = y > heroThreshold;

      if (!belowHero) {
        header.classList.remove('is-hidden', 'is-dark-scrolled');
      } else {
        header.classList.add('is-dark-scrolled');
        if (y > lastScrollY + 6) {
          header.classList.add('is-hidden');
        } else if (y < lastScrollY - 6) {
          header.classList.remove('is-hidden');
        }
      }
      lastScrollY = y;
    };

    window.addEventListener('scroll', () => {
      if (!headerTicking) {
        headerTicking = true;
        requestAnimationFrame(updateHeader);
      }
    }, { passive: true });
  }

  // Navigation Overlay Toggle
  if (toggleBtn && overlay) {
    toggleBtn.addEventListener('click', () => setOverlayState(!isOpen));

    overlay.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setOverlayState(false));
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && isOpen) setOverlayState(false);
    });
  }

  // Universal smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      if (targetId && targetId !== '#') {
        const targetEl = document.querySelector(targetId);
        if (targetEl) {
          e.preventDefault();
          if (window.lenisInstance) {
            window.lenisInstance.scrollTo(targetEl, { offset: -60, duration: 1.2 });
          } else {
            targetEl.scrollIntoView({ behavior: 'smooth' });
          }
        }
      }
    });
  });
}

/* ==========================================================================
   EDITORIAL WORD-BY-WORD SCROLL HIGHLIGHT (#brand-intro)
   ========================================================================== */
function initEditorialWordHighlight() {
  const statement = document.getElementById('ty-bio-statement');
  const section = document.getElementById('brand-intro');
  if (!statement || !section) return;

  const rawText = statement.textContent.trim().replace(/\s+/g, ' ');
  if (!rawText) return;

  const words = rawText.split(' ');
  statement.textContent = '';
  const spans = words.map((word, idx) => {
    const span = document.createElement('span');
    span.className = 'ty-word';
    span.textContent = word;
    statement.appendChild(span);
    if (idx < words.length - 1) statement.appendChild(document.createTextNode(' '));
    return span;
  });

  const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) {
    spans.forEach((s) => s.classList.add('is-lit'));
    return;
  }

  let ticking = false;
  const updateWords = () => {
    ticking = false;
    const rect = section.getBoundingClientRect();
    const vh = window.innerHeight || 900;
    const start = vh * 0.85;
    const end = vh * 0.15;
    const total = start - end + rect.height * 0.35;
    const progress = Math.max(0, Math.min(1, (start - rect.top) / total));
    const litCount = Math.round(progress * spans.length);

    spans.forEach((span, idx) => {
      span.classList.toggle('is-lit', idx < litCount);
    });
  };

  const onScroll = () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(updateWords);
    }
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });
  updateWords();
}

/* ==========================================================================
   HORIZONTAL STAGGERED WORK STRIP (#projects)
   ========================================================================== */
function initHorizontalWorkStrip() {
  const wrap = document.getElementById('ty-work-strip-wrap');
  const strip = document.getElementById('ty-work-strip');
  const prevBtn = document.getElementById('ty-strip-prev');
  const nextBtn = document.getElementById('ty-strip-next');
  const pill = document.getElementById('ty-scroll-pill');
  if (!wrap || !strip) return;

  const updateButtons = () => {
    if (prevBtn) prevBtn.disabled = strip.scrollLeft <= 4;
    if (nextBtn) nextBtn.disabled = strip.scrollLeft >= strip.scrollWidth - strip.clientWidth - 4;
  };

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      strip.scrollBy({ left: -404, behavior: 'smooth' });
    });
  }
  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      strip.scrollBy({ left: 404, behavior: 'smooth' });
    });
  }

  strip.addEventListener('scroll', updateButtons, { passive: true });
  window.addEventListener('resize', updateButtons, { passive: true });
  updateButtons();

  // Click-and-drag horizontal scroll with drag-threshold click guard
  let isDown = false;
  let startX = 0;
  let startScrollLeft = 0;
  let dragged = false;

  strip.addEventListener('pointerdown', (e) => {
    if (e.pointerType !== 'mouse' || e.button !== 0) return;
    isDown = true;
    dragged = false;
    startX = e.clientX;
    startScrollLeft = strip.scrollLeft;
    strip.classList.add('is-dragging');
  });

  window.addEventListener('pointermove', (e) => {
    if (!isDown) return;
    const dx = e.clientX - startX;
    if (Math.abs(dx) > 6) dragged = true;
    strip.scrollLeft = startScrollLeft - dx;
  });

  const endDrag = () => {
    if (!isDown) return;
    isDown = false;
    strip.classList.remove('is-dragging');
  };
  window.addEventListener('pointerup', endDrag);
  window.addEventListener('pointercancel', endDrag);

  strip.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', (e) => {
      if (dragged) {
        e.preventDefault();
        dragged = false;
      }
    });
  });

  // Floating < Scroll > / View -> pill on fine pointers
  const finePointer = window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  if (pill && finePointer) {
    let pillRaf = 0;
    let mx = 0;
    let my = 0;

    wrap.addEventListener('pointerenter', () => pill.classList.add('is-visible'));
    wrap.addEventListener('pointerleave', () => pill.classList.remove('is-visible'));
    wrap.addEventListener('pointermove', (e) => {
      const rect = wrap.getBoundingClientRect();
      mx = e.clientX - rect.left;
      my = e.clientY - rect.top;
      const onCard = Boolean(e.target.closest('.ty-work-card'));
      pill.textContent = onCard ? 'View →' : '‹ Scroll ›';
      if (!pillRaf) {
        pillRaf = requestAnimationFrame(() => {
          pillRaf = 0;
          pill.style.setProperty('--pill-x', mx + 'px');
          pill.style.setProperty('--pill-y', my + 'px');
        });
      }
    });
  }
}

/* ==========================================================================
   MINIMAL BORDER-ONLY FAQ ACCORDION (#mechanics)
   ========================================================================== */
function initMinimalFaqAccordion() {
  const faqSection = document.getElementById('mechanics');
  if (!faqSection) return;
  const items = faqSection.querySelectorAll('.ty-faq-item');
  if (!items.length) return;

  items.forEach((item) => {
    const btn = item.querySelector('.ty-faq-trigger');
    if (!btn) return;
    btn.addEventListener('click', () => {
      const isOpen = item.getAttribute('data-open') === 'true';
      items.forEach((other) => {
        other.setAttribute('data-open', 'false');
        const otherBtn = other.querySelector('.ty-faq-trigger');
        if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
      });
      if (!isOpen) {
        item.setAttribute('data-open', 'true');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });
}

/* ==========================================================================
   HERO PARTICLE TITLE ENGINE (Dissolve & Gather Multi-Mode Canvas)
   Ported directly from ParticleTitle (Smoke, Vortex, Sand, Burst, Sweep, Absorb)
   ========================================================================== */
async function initHeroParticleTitle() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const headlineEl = document.getElementById('tof-hero-headline');
  const cv = document.getElementById('tof-hero-particle-canvas');
  if (!headlineEl || !cv) return;

  const ctx = cv.getContext('2d');
  if (!ctx) return;

  // 1. Session & Reload Detection: only run on fresh load or browser reload
  const isReload = (() => {
    try {
      const navEntries = performance.getEntriesByType('navigation');
      if (navEntries && navEntries.length > 0) {
        return navEntries[0].type === 'reload';
      }
      return performance.navigation && performance.navigation.type === 1;
    } catch (e) {
      return false;
    }
  })();

  const hasPlayed = sessionStorage.getItem('tof_hero_intro_settled') === 'true';

  if (hasPlayed && !isReload) {
    headlineEl.classList.remove('has-particle-canvas');
    headlineEl.classList.add('particle-settled');
    if (cv) cv.style.display = 'none';
    const blobs = headlineEl.querySelector('.tof-particle-blobs');
    if (blobs) blobs.style.opacity = '0.35';
    return;
  }

  // Wait for web fonts to decode so coordinates match with 100% sub-pixel accuracy
  try {
    if (document.fonts && document.fonts.ready) {
      await document.fonts.ready;
    }
  } catch (e) {}

  // Active theme colors
  const isDark = document.documentElement.classList.contains('dark') || document.documentElement.dataset.theme === 'dark';
  const pal = isDark ? {
    ink: [250, 250, 250],
    accent: [255, 85, 0]
  } : {
    ink: [9, 9, 11],
    accent: [255, 85, 0]
  };

  // Fluid math helpers
  const clamp = (t) => (t < 0 ? 0 : t > 1 ? 1 : t);
  const mix = (a, b, t) => a + (b - a) * t;
  const ease = (t) => {
    const c = clamp(t);
    return c < 0.5 ? 4 * c * c * c : 1 - Math.pow(-2 * c + 2, 3) / 2;
  };
  const smooth = (t) => {
    const c = clamp(t);
    return c * c * (3 - 2 * c);
  };

  function bowAt(a, b, bend, t) {
    const e = ease(t);
    const dx = b[0] - a[0];
    const dy = b[1] - a[1];
    const L = Math.hypot(dx, dy) || 1;
    const bow = Math.sin(e * Math.PI) * bend;
    return [mix(a[0], b[0], e) + (-dy / L) * bow, mix(a[1], b[1], e) + (dx / L) * bow, e];
  }

  const staticTextEl = headlineEl.querySelector('.tof-hero-title-static');
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  let W = headlineEl.clientWidth || 900;
  let H = headlineEl.clientHeight || 150;

  cv.width = Math.round(W * dpr);
  cv.height = Math.round(H * dpr);

  // Sample points on high-resolution offscreen canvas
  const textCv = document.createElement('canvas');
  textCv.width = cv.width;
  textCv.height = cv.height;
  const o = textCv.getContext('2d');
  if (!o) return;

  o.setTransform(dpr, 0, 0, dpr, 0, 0);

  const computedStyle = window.getComputedStyle(staticTextEl || headlineEl);
  const fontSize = parseFloat(computedStyle.fontSize) || 52;
  const fontWeight = computedStyle.fontWeight || '500';

  const isMobile = W < 640;
  o.textAlign = 'left';
  o.textBaseline = 'middle';

  if (isMobile) {
    o.font = `${fontWeight} ${fontSize}px Geist, "Inter", system-ui, sans-serif`;
    const m1 = o.measureText("Crafting products that feel");
    o.fillText("Crafting products that feel", W / 2 - m1.width / 2, H / 2 - fontSize * 0.6);

    o.font = `italic 400 ${fontSize * 1.05}px "Instrument Serif", Georgia, serif`;
    const m2 = o.measureText("inevitable.");
    o.fillText("inevitable.", W / 2 - m2.width / 2, H / 2 + fontSize * 0.6);
  } else {
    o.font = `${fontWeight} ${fontSize}px Geist, "Inter", system-ui, sans-serif`;
    const m1 = o.measureText("Crafting products that feel ");
    o.font = `italic 400 ${fontSize * 1.05}px "Instrument Serif", Georgia, serif`;
    const m2 = o.measureText("inevitable.");

    const totalW = m1.width + m2.width;
    const startX = W / 2 - totalW / 2;

    o.font = `${fontWeight} ${fontSize}px Geist, "Inter", system-ui, sans-serif`;
    o.fillText("Crafting products that feel ", startX, H / 2);

    o.font = `italic 400 ${fontSize * 1.05}px "Instrument Serif", Georgia, serif`;
    o.fillText("inevitable.", startX + m1.width, H / 2);
  }

  // Sample particle points with calibrated density (target ~320 particles for 120fps fluid speed)
  const imgData = o.getImageData(0, 0, cv.width, cv.height).data;
  let cs = Math.max(3, Math.round(3.6 * dpr));
  let pts = [];

  for (let y = 0; y < cv.height; y += cs) {
    for (let x = 0; x < cv.width; x += cs) {
      const idx = (y * cv.width + x) * 4;
      if (imgData[idx + 3] > 40) {
        const hx = x / dpr;
        const hy = y / dpr;
        const isAccent = (hx > W * 0.58 && hy > H * 0.35) || (isMobile && hy > H / 2);
        pts.push({ hx, hy, isAccent });
      }
    }
  }

  // Shuffle & limit to ~340 particles
  pts = pts.sort(() => Math.random() - 0.5).slice(0, 360);

  const cx = W / 2;
  const cy = H / 2;
  const rx = Math.min(540, W * 0.46);
  const ry = Math.min(220, H * 0.42);

  const particles = pts.map((p, i) => {
    const angle = Math.random() * Math.PI * 2;
    const dist = Math.pow(Math.random(), 0.55);
    const fx = cx + Math.cos(angle) * rx * dist * (Math.random() > 0.5 ? 1.15 : 0.85);
    const fy = cy + Math.sin(angle) * ry * dist * 1.25;
    const size = Math.random() < 0.65 ? 1.2 + Math.random() * 0.9 : 2.2 + Math.random() * 1.4;
    const delay = (Math.hypot(p.hx - cx, p.hy - cy) / Math.max(1, W)) * 0.45 + (i / pts.length) * 0.22;
    const bend = (Math.random() - 0.5) * 120;

    return {
      hx: p.hx,
      hy: p.hy,
      fx,
      fy,
      size,
      delay,
      bend,
      isAccent: p.isAccent
    };
  });

  // Enable particle canvas mode
  headlineEl.classList.add('has-particle-canvas');

  const DURATION = 2200; // 2.2 seconds: silky, intuitive, prompt
  const startTime = performance.now();
  let rafId = 0;

  function render(now) {
    const elapsed = now - startTime;
    const prog = clamp(elapsed / DURATION);

    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, cv.width, cv.height);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    // Synchronize progressive un-blur of the real DOM typography
    if (staticTextEl) {
      if (prog < 0.45) {
        staticTextEl.style.opacity = '0';
        staticTextEl.style.filter = 'blur(12px)';
      } else {
        const textReveal = smooth((prog - 0.45) / 0.55);
        staticTextEl.style.opacity = `${textReveal}`;
        staticTextEl.style.filter = `blur(${(1 - textReveal) * 10}px)`;
        staticTextEl.style.transform = `translateY(${(1 - textReveal) * 6}px)`;
      }
    }

    // Group particles into 2 batched paths: ink and terracotta accent
    // Exactly 2 draw calls per frame = buttery 120 FPS performance!
    const inkParts = [];
    const accentParts = [];

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      const lt = clamp((prog - p.delay * 0.45) / 0.55);
      if (lt <= 0) continue;

      const [qx, qy] = bowAt([p.fx, p.fy], [p.hx, p.hy], -p.bend, lt);
      const alpha = lt >= 1 ? Math.max(0, 1 - (prog - 0.85) / 0.15) : smooth(lt / 0.2);
      if (alpha <= 0.02) continue;

      const rad = (p.size * mix(1.7, 1.0, lt)) / 2;
      const targetList = p.isAccent ? accentParts : inkParts;
      targetList.push({ qx, qy, rad });
    }

    // 1. Draw ink particles
    if (inkParts.length) {
      ctx.fillStyle = `rgba(${pal.ink[0]}, ${pal.ink[1]}, ${pal.ink[2]}, 0.85)`;
      ctx.beginPath();
      for (let i = 0; i < inkParts.length; i++) {
        const pt = inkParts[i];
        ctx.moveTo(pt.qx + pt.rad, pt.qy);
        ctx.arc(pt.qx, pt.qy, pt.rad, 0, Math.PI * 2);
      }
      ctx.fill();
    }

    // 2. Draw accent terracotta particles
    if (accentParts.length) {
      ctx.fillStyle = `rgba(${pal.accent[0]}, ${pal.accent[1]}, ${pal.accent[2]}, 0.95)`;
      ctx.beginPath();
      for (let i = 0; i < accentParts.length; i++) {
        const pt = accentParts[i];
        ctx.moveTo(pt.qx + pt.rad, pt.qy);
        ctx.arc(pt.qx, pt.qy, pt.rad, 0, Math.PI * 2);
      }
      ctx.fill();
    }

    if (prog < 1) {
      rafId = requestAnimationFrame(render);
    } else {
      finishSettled();
    }
  }

  function finishSettled() {
    cancelAnimationFrame(rafId);
    try {
      sessionStorage.setItem('tof_hero_intro_settled', 'true');
    } catch (e) {}

    headlineEl.classList.remove('has-particle-canvas');
    headlineEl.classList.add('particle-settled');

    if (staticTextEl) {
      staticTextEl.style.opacity = '1';
      staticTextEl.style.filter = 'blur(0px)';
      staticTextEl.style.transform = 'translateY(0)';
    }

    if (cv) {
      cv.style.transition = 'opacity 0.45s ease';
      cv.style.opacity = '0';
      setTimeout(() => {
        if (cv) cv.style.display = 'none';
      }, 500);
    }

    const blobs = headlineEl.querySelector('.tof-particle-blobs');
    if (blobs) {
      blobs.style.transition = 'opacity 1s ease';
      blobs.style.opacity = '0.35';
    }
  }

  rafId = requestAnimationFrame(render);
}

/* ==========================================================================
   ELEKTRA WEB3 DESIGN GALLERY MODAL
   ========================================================================== */
const ELEKTRA_VIEWS = {
  core: {
    src: 'assets/elektra-core.jpg',
    title: 'Core App Experience — Instant Swap, Real-Time Chart & Asset Balance',
    alt: 'Elektra Web3 Core App Screens'
  },
  voice: {
    src: 'assets/elektra-voice.jpg',
    title: 'Conversational Voice AI — Natural-Language Transfer to Smart Contract',
    alt: 'Elektra Web3 Voice-Prompted Transfer Flow'
  },
  onboarding: {
    src: 'assets/elektra-onboarding.jpg',
    title: 'Onboarding & Asset Hub — Low-Fee Swaps & Multi-Currency Telemetry',
    alt: 'Elektra Web3 Onboarding Hub'
  },
  full: {
    src: 'assets/elektra-full.jpg',
    title: 'Complete 9-Screen Mobile Design System & User Architecture',
    alt: 'Elektra Web3 Complete 9-Screen System'
  }
};

function openElektraGalleryModal(view = 'core') {
  const modal = document.getElementById('elektra-gallery-modal');
  if (!modal) return;
  switchElektraView(view);
  modal.style.display = 'flex';
  document.body.style.overflow = 'hidden';
}

function closeElektraGalleryModal() {
  const modal = document.getElementById('elektra-gallery-modal');
  if (!modal) return;
  modal.style.display = 'none';
  document.body.style.overflow = '';
}

function switchElektraView(viewKey) {
  const data = ELEKTRA_VIEWS[viewKey] || ELEKTRA_VIEWS.core;
  const img = document.getElementById('elektra-modal-img');
  const subtitle = document.getElementById('elektra-modal-subtitle');
  
  if (img) {
    img.style.opacity = '0.3';
    setTimeout(() => {
      img.src = data.src;
      img.alt = data.alt;
      img.style.opacity = '1';
    }, 120);
  }
  if (subtitle) {
    subtitle.textContent = data.title;
  }

  const tabs = document.querySelectorAll('.elektra-tab');
  tabs.forEach(tab => {
    tab.style.background = 'transparent';
    tab.style.color = '#a1a1aa';
    tab.classList.remove('active');
  });
  const activeTab = document.getElementById('tab-' + viewKey);
  if (activeTab) {
    activeTab.style.background = 'var(--color-accent)';
    activeTab.style.color = '#ffffff';
    activeTab.classList.add('active');
  }
}

// Global modal event listeners
document.addEventListener('DOMContentLoaded', () => {
  const modal = document.getElementById('elektra-gallery-modal');
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeElektraGalleryModal();
    });
  }
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeElektraGalleryModal();
  });

  // Initialize Web3Forms contact form AJAX handling
  initContactForms();
});

/* ==========================================================================
   CONTACT FORM CONTROLLER (WEB3FORMS AJAX INTEGRATION)
   ========================================================================== */
function initContactForms() {
  const forms = document.querySelectorAll('.tof-form');
  if (!forms.length) return;

  forms.forEach(form => {
    // Avoid double-binding
    if (form.dataset.formBound === 'true') return;
    form.dataset.formBound = 'true';

    form.addEventListener('submit', async (e) => {
      e.preventDefault();

      const submitBtn = form.querySelector('.btn-submit');
      const btnSpan = submitBtn ? submitBtn.querySelector('span') : null;
      let statusEl = form.querySelector('.tof-form-status');
      
      if (!statusEl) {
        statusEl = document.createElement('div');
        statusEl.className = 'tof-form-status';
        form.appendChild(statusEl);
      }

      const originalText = btnSpan ? btnSpan.textContent : 'Send Message';

      // Validation
      const nameInput = form.querySelector('input[name="name"]');
      const emailInput = form.querySelector('input[name="email"]');
      const messageInput = form.querySelector('textarea[name="message"]');

      if (!nameInput?.value.trim() || !emailInput?.value.trim() || !messageInput?.value.trim()) {
        showStatus(statusEl, 'error', 'Please fill in all fields before sending.');
        return;
      }

      // Loading state
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.style.opacity = '0.7';
        submitBtn.style.cursor = 'not-allowed';
      }
      if (btnSpan) {
        btnSpan.textContent = 'Transmitting...';
      }
      statusEl.style.display = 'none';

      try {
        const formData = new FormData(form);
        const response = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          body: formData,
          headers: {
            'Accept': 'application/json'
          }
        });

        const data = await response.json();

        if (response.ok && data.success) {
          showStatus(statusEl, 'success', '✓ Message sent successfully! Victor will reach out within 24 hours.');
          form.reset();
        } else {
          showStatus(statusEl, 'error', data.message || 'Unable to transmit message. Please email directly at gbayesolavictor@gmail.com.');
        }
      } catch (err) {
        console.error('Contact form submission error:', err);
        showStatus(statusEl, 'error', 'Network connection issue. Please email directly at gbayesolavictor@gmail.com.');
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.style.opacity = '1';
          submitBtn.style.cursor = 'pointer';
        }
        if (btnSpan) {
          btnSpan.textContent = originalText;
        }
      }
    });
  });

  function showStatus(el, type, msg) {
    el.className = 'tof-form-status ' + type;
    el.innerHTML = msg;
    el.style.display = 'flex';
    el.style.opacity = '1';
    
    if (type === 'success') {
      setTimeout(() => {
        el.style.transition = 'opacity 0.6s ease';
        el.style.opacity = '0';
        setTimeout(() => {
          el.style.display = 'none';
          el.style.opacity = '1';
        }, 600);
      }, 7000);
    }
  }
}

// In case DOM is already loaded
/* ==========================================================================
   DITHERING SCROLL ANIMATED HERO (Native GSAP ScrollTrigger Choreography)
   Ported from @jahed's CinematicHero · Kinetic Tangerine + Obsidian
   ========================================================================== */
function initDitherCinematicHero() {
  const trackEl = document.getElementById('hero');
  if (!trackEl || !trackEl.classList.contains('dh-hero-track')) return;
  if (trackEl.dataset.dhInitialized === 'true') return;
  trackEl.dataset.dhInitialized = 'true';

  const header = document.querySelector('.tof-header');
  const mainCard = document.getElementById('dh-main-card');
  const mockupEl = document.getElementById('dh-iphone-mockup');

  // Helper to toggle dark glass header state cleanly
  const setHeaderDark = (isDark) => {
    if (!header) return;
    header.classList.toggle('dh-header-dark', isDark);
  };

  // Reduced motion: show a crisp static hero with zero scrubbed motion
  const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const twTextEl = document.getElementById('dh-tw-text');
  const twPhrases = [
    'Victor Gbayesola — Product Design & Strategy.',
    'Building interfaces that drive clarity, trust, and conversion.',
    'Quantitative UX, scalable design systems, and venture craft.'
  ];
  if (twTextEl) twTextEl.textContent = twPhrases[0];

  if (prefersReducedMotion || typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') {
    trackEl.querySelectorAll('.dh-gsap-reveal').forEach((el) => {
      el.style.visibility = 'visible';
      el.style.opacity = '1';
    });
    const counter = trackEl.querySelector('.dh-counter-val');
    if (counter) counter.textContent = '35';
    const ring = trackEl.querySelector('.dh-progress-ring');
    if (ring) ring.style.strokeDashoffset = '18';
    return;
  }

  // Smooth looping typewriter (pauses automatically when scrolled past Act 1)
  let heroProgress = 0;
  if (twTextEl) {
    let phraseIdx = 0;
    let charIdx = 0;
    let deleting = false;
    let twTimer = 0;
    twTextEl.textContent = '';

    const tickTypewriter = () => {
      if (heroProgress > 0.14) {
        twTimer = setTimeout(tickTypewriter, 260);
        return;
      }
      const phrase = twPhrases[phraseIdx];
      if (!deleting) {
        charIdx += 1;
        twTextEl.textContent = phrase.slice(0, charIdx);
        if (charIdx >= phrase.length) {
          deleting = true;
          twTimer = setTimeout(tickTypewriter, 2200);
        } else {
          twTimer = setTimeout(tickTypewriter, 42);
        }
      } else {
        charIdx -= 1;
        twTextEl.textContent = phrase.slice(0, charIdx);
        if (charIdx <= 0) {
          deleting = false;
          phraseIdx = (phraseIdx + 1) % twPhrases.length;
          twTimer = setTimeout(tickTypewriter, 360);
        } else {
          twTimer = setTimeout(tickTypewriter, 22);
        }
      }
    };

    twTimer = setTimeout(tickTypewriter, 750);
    window.addEventListener('beforeunload', () => clearTimeout(twTimer), { once: true });
  }

  gsap.registerPlugin(ScrollTrigger);

  // Kill previous trigger if hot-reloaded
  const existingST = ScrollTrigger.getById('dhCinematicHero');
  if (existingST) existingST.kill();

  // Keep ScrollTrigger in sync with Lenis smooth scroll
  if (window.lenisInstance && typeof window.lenisInstance.on === 'function' && !window._dhLenisBound) {
    window._dhLenisBound = true;
    window.lenisInstance.on('scroll', () => ScrollTrigger.update());
  }

  // 1. High-Performance Mouse Sheen & 3D iPhone Tilt
  let mouseRafId = 0;
  const handleMouseMove = (e) => {
    if (mouseRafId) cancelAnimationFrame(mouseRafId);
    mouseRafId = requestAnimationFrame(() => {
      if (!mainCard) return;
      const rect = mainCard.getBoundingClientRect();
      const mouseX = e.clientX - rect.left;
      const mouseY = e.clientY - rect.top;
      mainCard.style.setProperty('--mouse-x', `${mouseX}px`);
      mainCard.style.setProperty('--mouse-y', `${mouseY}px`);

      if (mockupEl) {
        const trackRect = trackEl.getBoundingClientRect();
        // Only tilt while the hero is actively on screen
        if (trackRect.bottom > 0 && trackRect.top < window.innerHeight) {
          const xVal = (e.clientX / window.innerWidth - 0.5) * 2;
          const yVal = (e.clientY / window.innerHeight - 0.5) * 2;
          gsap.to(mockupEl, {
            rotationY: xVal * 12,
            rotationX: -yVal * 12,
            ease: 'power3.out',
            duration: 1.1,
            overwrite: 'auto'
          });
        }
      }
    });
  };
  window.addEventListener('mousemove', handleMouseMove, { passive: true });

  // 1b. QuickBite iPhone Screen Switcher (Menu · Cart · Offer)
  const qbSlides = trackEl.querySelectorAll('.dh-qb-slide');
  const qbTabs = trackEl.querySelectorAll('.dh-qb-tab');
  let qbIndex = 0;
  let qbTimer = 0;
  let manualOverrideUntil = 0;
  let lastScrollSlide = -1;

  const showQbSlide = (idx) => {
    if (!qbSlides.length) return;
    qbIndex = ((idx % qbSlides.length) + qbSlides.length) % qbSlides.length;
    qbSlides.forEach((slide, i) => slide.classList.toggle('is-active', i === qbIndex));
    qbTabs.forEach((tab, i) => {
      const active = i === qbIndex;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', String(active));
    });
  };

  const startQbCycle = () => {
    if (prefersReducedMotion || qbSlides.length <= 1) return;
    clearInterval(qbTimer);
    qbTimer = setInterval(() => showQbSlide(qbIndex + 1), 3400);
  };

  if (qbSlides.length > 1 && qbTabs.length === qbSlides.length) {
    qbTabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        const target = parseInt(tab.getAttribute('data-qb-target') || '0', 10);
        manualOverrideUntil = Date.now() + 4000;
        lastScrollSlide = target;
        showQbSlide(target);
        startQbCycle();
      });
    });

    if (mockupEl) {
      mockupEl.addEventListener('mouseenter', () => clearInterval(qbTimer));
      mockupEl.addEventListener('mouseleave', startQbCycle);
    }
    startQbCycle();
  }

  // 2. GSAP Context: Intro + Seamless GPU-Only 3-Act Choreography
  const ctx = gsap.context(() => {
    // Initial hidden/start states (full-bleed Obsidian layer — never a floating empty rectangle)
    gsap.set('.dh-text-track', { autoAlpha: 0, y: 54, scale: 0.88, filter: 'blur(18px)', rotationX: -18 });
    gsap.set('.dh-text-days', { autoAlpha: 1, clipPath: 'inset(-30% 100% -30% -10%)' });
    gsap.set('.dh-hero-typewriter', { autoAlpha: 0, y: 14 });
    gsap.set('.dh-main-card', {
      y: 0,
      width: '100%',
      height: '100%',
      borderRadius: '0px',
      autoAlpha: 0,
      pointerEvents: 'none'
    });
    gsap.set(['.dh-card-left-text', '.dh-card-right-text', '.dh-mockup-scroll-wrapper', '.dh-floating-badge', '.dh-phone-widget'], { autoAlpha: 0 });
    gsap.set('.dh-cta-wrapper', { autoAlpha: 0, scale: 0.96, y: 24 });
    gsap.set('.dh-wave-art', { y: 44, scale: 1.06, transformOrigin: '50% 0%' });
    gsap.set(['.dh-cta-heading', '.dh-cta-desc', '.dh-dbutton-row', '.dh-animo-reel-wrap'], { autoAlpha: 0, y: 20 });

    // Opening Intro Timeline
    const introTl = gsap.timeline({ delay: 0.2 });
    introTl
      .to('.dh-text-track', { duration: 1.5, autoAlpha: 1, y: 0, scale: 1, filter: 'blur(0px)', rotationX: 0, ease: 'expo.out' })
      .to('.dh-text-days', { duration: 1.25, clipPath: 'inset(-30% -10% -30% -10%)', ease: 'power4.inOut' }, '-=0.95')
      .set('.dh-text-days', { clearProps: 'clipPath' })
      .to('.dh-hero-typewriter', { duration: 0.8, autoAlpha: 1, y: 0, ease: 'power2.out' }, '-=0.65');

    // Counter tween object (avoids DOM snap jitter on scrub reverse)
    const metricObj = { val: 0 };
    const counterEl = trackEl.querySelector('.dh-counter-val');

    // Master 3-Act Scroll Timeline (GPU-only transform/opacity, crisp scrub with Lenis)
    const scrollTl = gsap.timeline({
      scrollTrigger: {
        id: 'dhCinematicHero',
        trigger: trackEl,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.35,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          heroProgress = self.progress;
          setHeaderDark(self.progress > 0.16 && self.progress < 0.995);

          if (qbSlides.length === 3 && Date.now() > manualOverrideUntil && self.progress >= 0.28 && self.progress <= 0.74) {
            const targetSlide = self.progress < 0.43 ? 0 : self.progress < 0.58 ? 1 : 2;
            if (targetSlide !== lastScrollSlide) {
              lastScrollSlide = targetSlide;
              showQbSlide(targetSlide);
            }
          }
        },
        onLeave: () => setHeaderDark(false),
        onLeaveBack: () => setHeaderDark(false)
      }
    });

    // ACT 1 -> ACT 2: Kinetic headline split straight into full-bleed Obsidian + QuickBite 3D iPhone
    scrollTl
      .fromTo('.dh-text-track', { x: 0, y: 0, autoAlpha: 1 }, { x: -64, y: -22, autoAlpha: 0, ease: 'power2.inOut', duration: 1.15, immediateRender: false }, 0)
      .fromTo('.dh-text-days', { x: 0, y: 0, autoAlpha: 1 }, { x: 64, y: 18, autoAlpha: 0, ease: 'power2.inOut', duration: 1.15, immediateRender: false }, 0)
      .fromTo('.dh-hero-text-wrapper', { autoAlpha: 1 }, { autoAlpha: 0, ease: 'power2.inOut', duration: 1.15, immediateRender: false }, 0.05)
      .to('.dh-bg-grid', { autoAlpha: 0, ease: 'power2.inOut', duration: 1.0 }, 0)
      .fromTo('.dh-hero-typewriter', { y: 0, scale: 1, autoAlpha: 1 }, { y: 28, scale: 0.96, autoAlpha: 0, ease: 'power2.inOut', duration: 0.95, immediateRender: false }, 0)
      .set('.dh-main-card', { pointerEvents: 'auto' }, 0.2)
      .to('.dh-main-card', { autoAlpha: 1, ease: 'power2.inOut', duration: 1.1 }, 0.2)
      .fromTo('.dh-mockup-scroll-wrapper',
        { y: 90, autoAlpha: 0, scale: 0.9, rotationY: -7, rotationX: 4 },
        { y: 8, autoAlpha: 1, scale: 1, rotationY: -7, rotationX: 4, ease: 'power3.out', duration: 1.4 },
        0.25
      )
      .fromTo('.dh-phone-widget',
        { y: 20, autoAlpha: 0 },
        { y: 0, autoAlpha: 1, stagger: 0.08, ease: 'power2.out', duration: 0.9 },
        0.4
      )
      .to(metricObj, {
        val: 35,
        duration: 1.0,
        ease: 'expo.out',
        onUpdate: () => {
          if (counterEl) counterEl.textContent = String(Math.round(metricObj.val));
        }
      }, 0.5)
      .fromTo('.dh-floating-badge',
        { y: 36, autoAlpha: 0, scale: 0.9 },
        { y: 0, autoAlpha: 1, scale: 1, ease: 'power3.out', duration: 1.0, stagger: 0.12 },
        0.55
      )
      .fromTo('.dh-card-left-text', { x: -32, autoAlpha: 0 }, { x: 0, autoAlpha: 1, ease: 'power3.out', duration: 1.1 }, 0.45)
      .fromTo('.dh-card-right-text', { x: 32, autoAlpha: 0 }, { x: 0, autoAlpha: 1, ease: 'power3.out', duration: 1.1 }, 0.45)

      // ACT 2 DEPTH: Scroll-linked 3D iPhone tilt & badge/copy parallax
      .addLabel('act2Depth')
      .fromTo('.dh-mockup-scroll-wrapper',
        { rotationY: -7, rotationX: 4, y: 8 },
        { rotationY: 7, rotationX: -3, y: -10, ease: 'none', duration: 1.8 },
        'act2Depth'
      )
      .to('.dh-badge-tl', { y: -18, ease: 'none', duration: 1.8 }, 'act2Depth')
      .to('.dh-badge-br', { y: 16, ease: 'none', duration: 1.8 }, 'act2Depth')
      .to('.dh-card-left-text', { y: -10, ease: 'none', duration: 1.8 }, 'act2Depth')
      .to('.dh-card-right-text', { y: 10, ease: 'none', duration: 1.8 }, 'act2Depth')

      // ACT 2 -> ACT 3: Simultaneous seamless crossfade into living Dither Wave CTA
      .set('.dh-hero-text-wrapper', { autoAlpha: 0 })
      .to(['.dh-mockup-scroll-wrapper', '.dh-card-left-text', '.dh-card-right-text', '.dh-floating-badge', '.dh-main-card'], {
        y: -30,
        autoAlpha: 0,
        ease: 'power2.inOut',
        duration: 1.1
      }, 'toCta')
      .set('.dh-main-card', { pointerEvents: 'none' }, 'toCta+=1.1')
      .to('.dh-cta-wrapper', {
        autoAlpha: 1,
        scale: 1,
        y: 0,
        ease: 'power2.out',
        duration: 1.1
      }, 'toCta')
      .to('.dh-wave-art', {
        y: 0,
        scale: 1,
        ease: 'power2.out',
        duration: 1.3
      }, 'toCta')
      .to(['.dh-cta-heading', '.dh-cta-desc', '.dh-dbutton-row', '.dh-animo-reel-wrap'], {
        autoAlpha: 1,
        y: 0,
        stagger: 0.12,
        ease: 'power3.out',
        duration: 0.9
      }, 'toCta+=0.2')
      .to({}, { duration: 0.8 });
  }, trackEl);

  // Refresh ScrollTrigger once layout, fonts, and media settle
  const refreshAll = () => {
    if (typeof ScrollTrigger !== 'undefined') ScrollTrigger.refresh();
  };
  requestAnimationFrame(refreshAll);
  window.addEventListener('load', refreshAll, { once: true });

  // Cleanly re-evaluate metrics on resize
  let resizeTimer = 0;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(refreshAll, 180);
  }, { passive: true });
}

if (document.readyState === 'complete' || document.readyState === 'interactive') {
  initContactForms();
}


