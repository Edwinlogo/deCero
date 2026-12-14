import '@fontsource/inter/400.css';
import '@fontsource/inter/600.css';
import '@fontsource/inter/700.css';
import '@fontsource/inter/800.css';
import '@fontsource/bebas-neue/latin-400.css';
import './landing.css';
import { CONFIG, money } from './config.js';

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

// Mapa rápido de nombre de color -> hex oficial
const COLOR_HEX = new Map(
  CONFIG.colors.map((c) => [c.name.toLowerCase(), c.hex]),
);

// Lista plana de las 10 referencias con su línea asociada
const ALL_GARMENTS = CONFIG.productLines.flatMap((line) =>
  line.references.map((ref) => ({ ...ref, lineId: line.id, lineLabel: line.label })),
);

// 1. Vitrina interactiva del Hero con fotos reales de las prendas
const heroImg = $('#hero-garment-img');
const heroBadge = $('#hero-line-badge');
const heroTitle = $('#hero-garment-title');
const heroTagline = $('#hero-garment-tagline');
const heroPrice = $('#hero-garment-price');
const heroSpecs = $('#hero-garment-specs');
const heroThumbs = $('#hero-thumbs');
const heroTry3d = $('#hero-try-3d');

// Empezamos destacando Qatar (08) o la primera referencia
let heroIndex = Math.max(0, ALL_GARMENTS.findIndex((g) => g.id === 'qatar-oversize'));

function buildStudioUrl({ line = '', ref = '', audience = '', color = '', collarColor = '' } = {}, embed = false) {
  const qs = new URLSearchParams();
  if (embed) qs.set('embed', '1');
  if (line) qs.set('line', line);
  if (ref) qs.set('ref', ref);
  if (audience) qs.set('audience', audience);
  if (color) qs.set('color', color);
  if (collarColor) qs.set('collarColor', collarColor);
  const query = qs.toString();
  return query ? `/personalizador.html?${query}` : '/personalizador.html';
}

function renderHeroGarment(idx) {
  heroIndex = (idx + ALL_GARMENTS.length) % ALL_GARMENTS.length;
  const g = ALL_GARMENTS[heroIndex];

  heroBadge.className = `line-badge ${g.lineId}`;
  heroBadge.textContent = `${g.lineLabel} · ${g.catalogNum}`;
  heroImg.src = g.image;
  heroImg.alt = `${g.label} — ${g.lineLabel} DE CERO`;
  heroTitle.textContent = g.label;
  heroTagline.textContent = g.tagline || '';
  heroPrice.textContent = money(g.price);

  if (heroTry3d) {
    const aud = g.defaultAudience || g.audiences[0] || 'Hombre';
    const color = g.defaultColor || '';
    const collarColor = g.defaultCollarColor || '';
    heroTry3d.dataset.line = g.lineId;
    heroTry3d.dataset.ref = g.id;
    heroTry3d.dataset.audience = aud;
    heroTry3d.dataset.color = color;
    heroTry3d.dataset.collarColor = collarColor;
    heroTry3d.href = buildStudioUrl({ line: g.lineId, ref: g.id, audience: aud, color, collarColor });
  }

  heroSpecs.innerHTML = `
    <span class="spec-chip">${g.gsm}</span>
    <span class="spec-chip">${g.composition}</span>
    <span class="spec-chip">${g.sizesLabel}</span>
  `;

  $$('.thumb-btn', heroThumbs).forEach((btn, i) => {
    btn.classList.toggle('active', i === heroIndex);
  });
}

ALL_GARMENTS.forEach((g, idx) => {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'thumb-btn';
  btn.title = `${g.catalogNum} · ${g.label}`;
  btn.setAttribute('aria-label', `Ver ${g.label}`);
  btn.innerHTML = `<img src="${g.image}" alt="${g.label}" loading="lazy" />`;
  btn.addEventListener('click', () => renderHeroGarment(idx));
  heroThumbs.append(btn);
});

$('#hero-prev')?.addEventListener('click', () => renderHeroGarment(heroIndex - 1));
$('#hero-next')?.addEventListener('click', () => renderHeroGarment(heroIndex + 1));
renderHeroGarment(heroIndex);

// Helper para renderizar los puntos de color del inventario de cada prenda
function renderColorSwatches(ref) {
  if (!ref.inventoryColors || ref.inventoryColors.length === 0) {
    return `<p class="color-note">${ref.colorNote || 'Consulta colores disponibles con tu asesor.'}</p>`;
  }
  const dots = ref.inventoryColors
    .map((entry) => {
      if (typeof entry === 'string') {
        const hex = COLOR_HEX.get(entry.toLowerCase()) || '#d6c29f';
        return `<button type="button" class="color-dot" data-color-hex="${hex}" data-color-name="${entry}" style="background:${hex}" title="${entry}" aria-label="Elegir color ${entry}"></button>`;
      }
      return `<button type="button" class="color-dot ring" data-color-hex="${entry.hex}" data-collar-hex="${entry.ring}" data-color-name="${entry.name}" style="background:${entry.hex};border-color:${entry.ring}" title="${entry.name}" aria-label="Elegir color ${entry.name}"></button>`;
    })
    .join('');

  return `
    <div class="swatch-row">${dots}</div>
    ${ref.colorNote ? `<p class="color-note">${ref.colorNote}</p>` : ''}
  `;
}

// 2. Catálogo de prendas dinámico desde CONFIG con fotografías reales
const catalogGrid = $('#catalog-grid');
let activeLine = 'all';

const ARROW_SVG = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>`;

function renderCatalog() {
  catalogGrid.innerHTML = '';
  const items =
    activeLine === 'all'
      ? ALL_GARMENTS
      : ALL_GARMENTS.filter((g) => g.lineId === activeLine);

  items.forEach((ref) => {
    const defaultAud = ref.defaultAudience || ref.audiences[0] || 'Hombre';
    const defaultColor = ref.defaultColor || '';
    const defaultCollar = ref.defaultCollarColor || '';
    const card = document.createElement('article');
    card.className = 'prod-card';
    card.innerHTML = `
      <div class="prod-media">
        <img src="${ref.image}" alt="${ref.label} — ${ref.lineLabel} DE CERO" loading="lazy" width="512" height="307" />
        <span class="line-badge ${ref.lineId}">${ref.lineLabel} · ${ref.catalogNum}</span>
      </div>
      <div class="prod-body">
        <div>
          <div class="prod-title-row">
            <h3>${ref.label}</h3>
          </div>
          ${ref.tagline ? `<p class="prod-tagline">${ref.tagline}</p>` : ''}
        </div>

        <div class="prod-specs">
          <div>
            <span class="prod-spec-label">Composición</span>
            <span class="prod-spec-val">${ref.composition}</span>
          </div>
          <div>
            <span class="prod-spec-label">Gramaje</span>
            <span class="prod-spec-val">${ref.gsm}</span>
          </div>
          <div class="prod-spec-full">
            <span class="prod-spec-label">Tallas / Modelo</span>
            <span class="prod-spec-val">${ref.sizesLabel}</span>
          </div>
        </div>

        <div class="prod-colors">
          <div class="prod-color-head">
            <span class="prod-spec-label">Colores del inventario</span>
            <span class="prod-color-selected" data-selected-color></span>
          </div>
          ${renderColorSwatches(ref)}
        </div>

        <div class="prod-foot">
          <div class="prod-price-wrap">
            <span class="prod-price">${money(ref.price)}</span>
            <small>Prenda sin estampado</small>
          </div>
          <a
            class="prod-link"
            href="${buildStudioUrl({ line: ref.lineId, ref: ref.id, audience: defaultAud, color: defaultColor, collarColor: defaultCollar })}"
            data-open-studio
            data-line="${ref.lineId}"
            data-ref="${ref.id}"
            data-audience="${defaultAud}"
            data-color="${defaultColor}"
            data-collar-color="${defaultCollar}"
          >
            <span>Personalizar</span>
            ${ARROW_SVG}
          </a>
        </div>
      </div>
    `;
    const link = $('.prod-link', card);
    const selectedColorEl = $('[data-selected-color]', card);
    $$('.color-dot[data-color-hex]', card).forEach((dot) => {
      dot.addEventListener('click', () => {
        const wasActive = dot.classList.contains('active');
        $$('.color-dot', card).forEach((d) => {
          d.classList.remove('active');
          d.setAttribute('aria-pressed', 'false');
        });
        let nextColor = defaultColor;
        let nextCollar = defaultCollar;
        if (!wasActive) {
          dot.classList.add('active');
          dot.setAttribute('aria-pressed', 'true');
          nextColor = dot.dataset.colorHex || defaultColor;
          nextCollar = dot.dataset.collarHex || (ref.customCollar ? nextColor : defaultCollar);
          if (selectedColorEl) selectedColorEl.textContent = dot.dataset.colorName || '';
        } else if (selectedColorEl) {
          selectedColorEl.textContent = '';
        }
        link.dataset.color = nextColor;
        link.dataset.collarColor = nextCollar;
        link.href = buildStudioUrl({
          line: ref.lineId,
          ref: ref.id,
          audience: defaultAud,
          color: nextColor,
          collarColor: nextCollar,
        });
      });
    });
    catalogGrid.append(card);
  });
}

$$('#line-filters .filter-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    activeLine = btn.dataset.line;
    $$('#line-filters .filter-btn').forEach((b) => {
      const isAct = b === btn;
      b.classList.toggle('active', isAct);
      b.setAttribute('aria-selected', String(isAct));
    });
    renderCatalog();
  });
});
renderCatalog();

// 3. Tarifas de áreas de impresión desde CONFIG con iconos minimalistas
const SPACE_NOTES = {
  pequeno: 'Ideal para escudos, logos en pecho izquierdo o detalles en mangas.',
  mediano: 'Perfecto para gráficos centrales equilibrados en frente o espalda.',
  grande: 'Se adapta automáticamente en orientación horizontal o vertical según tu imagen.',
  especial: 'Sin límite de tamaño. Se calcula el valor exacto por cada cm² de tu diseño.',
};

const SPACE_ICONS = {
  pequeno: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="7" y="7" width="10" height="10" rx="2"/></svg>`,
  mediano: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="16" height="16" rx="2.5"/></svg>`,
  grande: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="2.5" width="16" height="19" rx="2"/><path d="M8 7h8"/><path d="M8 12h8"/><path d="M8 17h5"/></svg>`,
  especial: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 3 3 21"/><path d="M15 3h6v6"/><path d="M9 21H3v-6"/></svg>`,
};

const spacesGrid = $('#spaces-grid');
CONFIG.printSpaces.forEach((sp) => {
  const card = document.createElement('article');
  card.className = 'space-card' + (sp.id === 'grande' ? ' highlight' : '');
  const priceText = sp.unlimited ? `${money(sp.pricePerCm2)} / cm²` : money(sp.price);
  card.innerHTML = `
    <div class="space-top">
      <span class="space-size">${sp.unlimited ? 'A medida' : sp.desc}</span>
      <span class="space-icon" aria-hidden="true">${SPACE_ICONS[sp.id] || ''}</span>
    </div>
    <h3>${sp.label}</h3>
    <div class="space-price">${priceText}</div>
    <p class="space-note">${SPACE_NOTES[sp.id] || ''}</p>
  `;
  spacesGrid.append(card);
});

// 4. Año actual en el footer
const yearEl = $('#year');
if (yearEl) yearEl.textContent = String(new Date().getFullYear());

// 5. Menú móvil accesible
const navMenuBtn = $('#nav-menu-btn');
const mobileNav = $('#mobile-nav');

function setMobileNavOpen(open) {
  if (!mobileNav || !navMenuBtn) return;
  mobileNav.hidden = !open;
  navMenuBtn.setAttribute('aria-expanded', String(open));
  navMenuBtn.setAttribute('aria-label', open ? 'Cerrar menú de navegación' : 'Abrir menú de navegación');
}

navMenuBtn?.addEventListener('click', (e) => {
  e.stopPropagation();
  setMobileNavOpen(mobileNav.hidden);
});

document.addEventListener('click', (e) => {
  if (mobileNav && !mobileNav.hidden && !e.target.closest('.nav-wrap')) {
    setMobileNavOpen(false);
  }
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && mobileNav && !mobileNav.hidden) {
    setMobileNavOpen(false);
    navMenuBtn?.focus();
  }
});

$$('#mobile-nav a').forEach((link) => {
  link.addEventListener('click', () => setMobileNavOpen(false));
});

// 6. Integración del Diseñador 3D conservando la barra superior DE CERO
const studioView = $('#personalizador-view');
const studioFrame = $('#studio-frame');
const navStudioBtn = $('#nav-studio-btn');
const navBackBtn = $('#nav-back-btn');
const navCartBtn = $('#nav-cart-btn');
const navCartCount = $('#nav-cart-count');

let studioLoaded = false;

function openStudio({ line = '', ref = '', audience = '', color = '', collarColor = '' } = {}, pushHash = true) {
  setMobileNavOpen(false);
  document.body.classList.add('studio-open');
  studioView.hidden = false;
  navStudioBtn.hidden = true;
  navBackBtn.hidden = false;
  navCartBtn.hidden = false;

  const hasSelection = Boolean(line || ref || audience || color || collarColor);
  if (!studioLoaded) {
    studioFrame.src = buildStudioUrl({ line, ref, audience, color, collarColor }, true);
    studioLoaded = true;
  } else if (hasSelection) {
    studioFrame.contentWindow?.postMessage(
      { type: 'decero-select-product', line, ref, audience, color, collarColor },
      '*',
    );
  }

  if (pushHash && window.location.hash !== '#personalizador') {
    history.pushState({ studio: true }, '', '#personalizador');
  }
}

function closeStudio(scrollTarget = null) {
  document.body.classList.remove('studio-open');
  studioView.hidden = true;
  navStudioBtn.hidden = false;
  navBackBtn.hidden = true;
  navCartBtn.hidden = true;

  if (scrollTarget) {
    const el = document.querySelector(scrollTarget);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  }
}

// Interceptar clics en cualquier botón/enlace "Personalizar" o "Diseñar en 3D"
document.addEventListener('click', (e) => {
  const trigger = e.target.closest('[data-open-studio]');
  if (!trigger) return;
  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  e.preventDefault();
  openStudio({
    line: trigger.dataset.line || '',
    ref: trigger.dataset.ref || '',
    audience: trigger.dataset.audience || '',
    color: trigger.dataset.color || '',
    collarColor: trigger.dataset.collarColor || '',
  });
});

// Botón "Volver al catálogo" en la barra superior
navBackBtn?.addEventListener('click', () => {
  closeStudio('#catalogo');
  if (window.location.hash === '#personalizador') {
    history.replaceState(null, '', '#catalogo');
  }
});

// Clic en el logo o enlaces de navegación regresa a la sección de la landing
$$('.nav-wrap a[href^="#"]').forEach((link) => {
  link.addEventListener('click', (e) => {
    if (!document.body.classList.contains('studio-open')) return;
    e.preventDefault();
    const target = link.getAttribute('href');
    closeStudio(target);
    history.replaceState(null, '', target);
  });
});

// Carrito sincronizado en la barra superior
navCartBtn?.addEventListener('click', () => {
  studioFrame.contentWindow?.postMessage({ type: 'decero-open-cart' }, '*');
});

window.addEventListener('message', (e) => {
  const msg = e.data;
  if (msg && msg.type === 'decero-cart-count' && navCartCount) {
    navCartCount.textContent = String(msg.count ?? 0);
  }
});

// Soporte para botón Atrás / Adelante del navegador y acceso directo por hash #personalizador
window.addEventListener('popstate', () => {
  if (window.location.hash === '#personalizador') {
    openStudio({}, false);
  } else if (document.body.classList.contains('studio-open')) {
    closeStudio(window.location.hash || '#inicio');
  }
});

if (window.location.hash === '#personalizador') {
  openStudio({}, false);
}
