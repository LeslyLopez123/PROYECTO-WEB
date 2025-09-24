/* =========================
   Datos y utilidades
========================= */
const PALETTE = {
  turquesa: "#3b89ac",
  fucsia: "#22646e",
  lila: "#003851",
  guayacan: "#bfd2d9",
  menta: "#bfd2d9",
  ink: "#002535",
};

// Logo base64 (igual al de tu código React) dividido en segmentos para legibilidad

const LOGO_PATH = 'assets/img/logo-remove.png'; // ruta relativa a index.html


/** Servicios (idénticos a tu array en React) */
const SERVICES = [
  { id: "web-app",     name: "Desarrollo de Software a Medida", price: 4800000, img: LOGO_PATH, stock: 5,  promo: true,  desc: "..." },
  { id: "ui-ux",       name: "Diseño UI/UX",            price: 2600000, img: LOGO_PATH, stock: 8,  promo: false, desc: "..." },
  { id: "api-dev",     name: "APIs & Microservicios",   price: 4200000, img: LOGO_PATH, stock: 6,  promo: false, desc: "..." },
  { id: "ecommerce",   name: "Inteligencia Artificial y Machine Learning",              price: 3500000, img: LOGO_PATH, stock: 4,  promo: true,  desc: "..." },
  { id: "pwa",         name: "Big Data y Analytics",         price: 3000000, img: LOGO_PATH, stock: 7,  promo: false, desc: "..." },
  { id: "devops",      name: "Infraestructura Cloud y DevOps",          price: 2800000, img: LOGO_PATH, stock: 6,  promo: false, desc: "..." },
  { id: "dashboards",  name: "Dashboards de Datos",     price: 3200000, img: LOGO_PATH, stock: 5,  promo: true,  desc: "..." },
  { id: "seo-perf",    name: "Ciberseguridad y Consultoría de Seguridad",       price: 1800000, img: LOGO_PATH, stock: 9,  promo: false, desc: "..." },
  { id: "soporte",     name: "Soporte & Mantenimiento", price: 1200000, img: LOGO_PATH, stock: 12, promo: false, desc: "..." },
  { id: "capacitacion",name: "Capacitación & Workshops",price: 1500000, img: LOGO_PATH, stock: 10, promo: false, desc: "..." },
];


/** Formateo COP */
function formatCOP(value){
  try{
    return new Intl.NumberFormat("es-CO", { style: "currency", currency: "COP", maximumFractionDigits: 0 }).format(value);
  }catch{
    return `COP $${value}`;
  }
}

/* =========================
   Hero (fondo con logo)
========================= */
(function setupHero(){
  const banner = document.getElementById('heroBanner');
  if(!banner) return;

  banner.style.backgroundColor = '#ffffff';
  banner.style.backgroundImage  = `url("assets/img/logo-remove.png")`; // o LOGO_PATH
  banner.style.backgroundRepeat = 'no-repeat';
  banner.style.backgroundPosition = 'right 6% center';
  banner.style.backgroundSize = 'clamp(260px, 36vw, 520px) auto';
})();



/* =========================
   Footer dinámico
========================= */
document.getElementById('year').textContent = new Date().getFullYear();
const footerLogo = document.getElementById('footerLogo');
if (footerLogo) footerLogo.src = LOGO_PATH;

/* =========================
   Carrusel auto-scroll
========================= */
/* =========================
   Carrusel auto-scroll (solo listado)
========================= */
const track = document.getElementById('carouselTrack');
let scrollTimer = null;

function buildCarousel(){
  if(!track) return;
  track.innerHTML = '';

  // Duplicamos la lista para efecto infinito
  const data = [...SERVICES, ...SERVICES];

  data.forEach((svc) => {
    const card = document.createElement('div');            // <div> en lugar de <button>
    card.className = 'service-chip service-chip--static';  // clase estática (no clic)

    const imgWrap = document.createElement('div');
    imgWrap.className = 'service-chip__img';

    const img = document.createElement('img');
    img.src = svc.img; img.alt = svc.name;
    imgWrap.appendChild(img);

    const body = document.createElement('div');
    body.className = 'service-chip__body';

    const title = document.createElement('div');
    title.className = 'service-chip__title';
    title.textContent = svc.name;

    body.appendChild(title);
    card.appendChild(imgWrap);
    card.appendChild(body);
    track.appendChild(card);
  });

  // Auto desplazamiento hacia la derecha, sin scrollbar
  if(scrollTimer) clearInterval(scrollTimer);
  scrollTimer = setInterval(() => {
    track.scrollLeft += 1;
    const half = track.scrollWidth / 2;
    if(track.scrollLeft >= half) track.scrollLeft = 0;
  }, 16);

  // Pausar en hover (opcional)
  track.addEventListener('mouseenter', () => clearInterval(scrollTimer));
  track.addEventListener('mouseleave', () => {
    clearInterval(scrollTimer);
    scrollTimer = setInterval(() => {
      track.scrollLeft += 1;
      const half = track.scrollWidth / 2;
      if(track.scrollLeft >= half) track.scrollLeft = 0;
    }, 16);
  });
}

/* Inicialización (ya sin routing ni detalle) */
buildCarousel();


/* Inicialización */
buildCarousel();
parseHash();
window.addEventListener('hashchange', parseHash);
