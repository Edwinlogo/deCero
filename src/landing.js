import '@fontsource/inter/400.css';
import '@fontsource/inter/600.css';
import '@fontsource/inter/700.css';
import '@fontsource/inter/800.css';
import '@fontsource/anton/400.css';
import './landing.css';
import { CONFIG, money } from './config.js';

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

const lum = (hex) => {
  const n = parseInt((hex || '#ffffff').slice(1), 16);
  const r = (n >> 16) & 255;
  const g = (n >> 8) & 255;
  const b = n & 255;
  return (0.299 * r + 0.587 * g + 0.114 * b) / 255;
};

// 1. Selector interactivo de colores en el Hero
const swatchesEl = $('#hero-swatches');
const shirtBody = $('#shirt-body');
const shirtPrint = $('#shirt-print');
const colorNameEl = $('#preview-color-name');

function setHeroColor(c) {
  shirtBody.setAttribute('fill', c.hex);
  shirtPrint.setAttribute('fill', lum(c.hex) > 0.55 ? '#111827' : '#ffffff');
  colorNameEl.textContent = c.name;
  $$('.hero-swatch', swatchesEl).forEach((b) =>
    b.classList.toggle('active', b.dataset.hex.toLowerCase() === c.hex.toLowerCase()),
  );
}

CONFIG.colors.forEach((c) => {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'hero-swatch';
  btn.style.background = c.hex;
  btn.dataset.hex = c.hex;
  btn.title = c.name;
  btn.setAttribute('aria-label', `Color ${c.name}`);
  btn.addEventListener('click', () => setHeroColor(c));
  swatchesEl.append(btn);
});
setHeroColor(CONFIG.colors.find((c) => c.name === 'Negro') || CONFIG.colors[0]);

// 2. Catálogo de prendas dinámico desde CONFIG
const catalogGrid = $('#catalog-grid');
let activeLine = 'all';

function renderCatalog() {
  catalogGrid.innerHTML = '';
  const lines = activeLine === 'all'
    ? CONFIG.productLines
    : CONFIG.productLines.filter((l) => l.id === activeLine);

  lines.forEach((line) => {
    line.references.forEach((ref) => {
      const card = document.createElement('article');
      card.className = 'prod-card';
      card.innerHTML = `
        <div class="prod-top">
          <span class="line-badge ${line.id}">${line.label}</span>
          ${ref.customCollar ? '<span class="collar-tag">Cuello personalizable</span>' : ''}
        </div>
        <h3>${ref.label}</h3>
        <div class="prod-aud">
          ${ref.audiences.map((a) => `<span>${a}</span>`).join('')}
        </div>
        <div class="prod-foot">
          <span class="prod-price">${money(ref.price)}</span>
          <a class="prod-link" href="/personalizador.html">Personalizar →</a>
        </div>
      `;
      catalogGrid.append(card);
    });
  });
}

$$('#line-filters .filter-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    activeLine = btn.dataset.line;
    $$('#line-filters .filter-btn').forEach((b) => b.classList.toggle('active', b === btn));
    renderCatalog();
  });
});
renderCatalog();

// 3. Tarifas de áreas de impresión desde CONFIG
const SPACE_NOTES = {
  pequeno: 'Ideal para escudos, logos en pecho izquierdo o detalles en mangas.',
  mediano: 'Perfecto para gráficos centrales equilibrados en frente o espalda.',
  grande: 'Se adapta automáticamente en orientación horizontal o vertical según tu imagen.',
  especial: 'Sin límite de tamaño. Se calcula el valor exacto por cada cm² de tu diseño.',
};

const spacesGrid = $('#spaces-grid');
CONFIG.printSpaces.forEach((sp) => {
  const card = document.createElement('article');
  card.className = 'space-card' + (sp.id === 'grande' ? ' highlight' : '');
  const priceText = sp.unlimited ? `${money(sp.pricePerCm2)} / cm²` : money(sp.price);
  card.innerHTML = `
    <span class="space-size">${sp.unlimited ? 'Sin límite de tamaño' : sp.desc}</span>
    <h3>${sp.label}</h3>
    <div class="space-price">${priceText}</div>
    <p class="space-note">${SPACE_NOTES[sp.id] || ''}</p>
  `;
  spacesGrid.append(card);
});

// 4. Año actual en el footer
const yearEl = $('#year');
if (yearEl) yearEl.textContent = String(new Date().getFullYear());
