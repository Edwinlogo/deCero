import '@fontsource/inter/latin-400.css';
import '@fontsource/inter/latin-600.css';
import '@fontsource/inter/latin-700.css';
import '@fontsource/inter/latin-800.css';
import '@fontsource/anton/latin-400.css';
import '@fontsource/bebas-neue/latin-400.css';
import '@fontsource/righteous/latin-400.css';
import '@fontsource/lobster/latin-400.css';
import '@fontsource/pacifico/latin-400.css';
import '@fontsource/permanent-marker/latin-400.css';
import './style.css';
import { registerSW } from 'virtual:pwa-register';

import { CONFIG, getReference } from './config.js';
import { state, on, emit, changed, normalizeProduct, serializeDesign, loadDesign, addElement, resetHistory, registerImage } from './state.js';
import { createViewer } from './viewer.js';
import { initUI } from './ui.js';
import { kvGet, kvSet } from './storage.js';

registerSW({ immediate: true });

const params = new URLSearchParams(window.location.search);
if (params.get('embed') === '1') {
  document.body.classList.add('embedded');
}

const BRAND_LOGO_ID = 'brand-logo-decero';
const BRAND_LOGO_SRC = '/images/logo-decero.png';

function isLegacyDemoDraft(draft) {
  if (!draft?.elements) return false;
  const front = draft.elements.front || [];
  const others = ['back', 'sleeveL', 'sleeveR'].reduce((n, s) => n + (draft.elements[s]?.length || 0), 0);
  return others === 0 && front.length === 1 && front[0].type === 'text' && front[0].text === 'DE CERO\nSTUDIO';
}

async function addBrandDemoLogo() {
  await registerImage(BRAND_LOGO_ID, BRAND_LOGO_SRC);
  addElement({
    type: 'image',
    imgId: BRAND_LOGO_ID,
    name: 'Logo DE CERO',
    isBrandLogo: true,
    spaceMode: 'auto',
    x: 0,
    y: -0.28,
    s: 0.92,
  }, 'front');
  state.selectedId = null;
  resetHistory();
}

function applyProductSelection({ line, ref, audience, color, collarColor, size }) {
  if (audience) state.product.audience = audience;
  if (line) state.product.line = line;
  if (ref) state.product.reference = ref;
  normalizeProduct(state.product);
  const refObj = getReference(state.product.line, state.product.reference);
  if (color) {
    state.product.color = color;
  } else if (refObj.defaultColor) {
    state.product.color = refObj.defaultColor;
  }
  if (collarColor) {
    state.product.collarColor = collarColor;
  } else if (refObj.defaultCollarColor) {
    state.product.collarColor = refObj.defaultCollarColor;
  }
  if (size) state.product.size = size;
  normalizeProduct(state.product);
  emit('product');
}

async function boot() {
  const viewer = createViewer(document.getElementById('viewport'));
  const ui = initUI(viewer);
  window.__estampa = { state, viewer };

  let bootDone = false;
  let pendingSelection = null;

  // Escuchar selección de prenda o apertura de carrito desde la landing page integrada
  window.addEventListener('message', (e) => {
    const msg = e.data;
    if (!msg || typeof msg !== 'object') return;
    if (msg.type === 'decero-select-product') {
      if (!bootDone) pendingSelection = msg;
      applyProductSelection(msg);
      ui.showTab('product');
      viewer.resize();
    } else if (msg.type === 'decero-open-cart') {
      ui.openCart();
    }
  });

  // Esperar modelo 3D y fuentes empaquetadas
  await Promise.all([
    viewer.ready,
    ...CONFIG.fonts.map((f) => document.fonts.load(`100px "${f.family}"`).catch(() => null)),
  ]);

  const qSelection = {
    line: params.get('line'),
    ref: params.get('ref'),
    audience: params.get('audience'),
    color: params.get('color'),
    collarColor: params.get('collarColor'),
    size: params.get('size'),
  };
  const hasQuerySelection = Object.values(qSelection).some(Boolean);

  // Recupera el borrador anterior (v3) o carga el diseño inicial con el logotipo de la marca
  const draft = await kvGet('draft', null);
  const hasDraft = Boolean(draft && draft.v >= 3 && (draft.elements?.front?.length || draft.elements?.back?.length || draft.product));
  const upgradeLegacyDemo = hasDraft && isLegacyDemoDraft(draft);
  if (hasDraft) {
    await loadDesign(upgradeLegacyDemo ? { ...draft, elements: { front: [], back: [], sleeveL: [], sleeveR: [] } } : draft);
  } else {
    emit('product');
  }

  // Si viene una prenda específica por URL o mensaje desde el catálogo, conserva todas sus características
  if (pendingSelection) {
    applyProductSelection(pendingSelection);
    pendingSelection = null;
  } else if (hasQuerySelection) {
    applyProductSelection(qSelection);
  }

  if (!hasDraft || upgradeLegacyDemo) {
    await addBrandDemoLogo();
  }

  bootDone = true;
  changed(true);
  ui.showTab('product');

  // Autoguardado
  let timer = null;
  const save = () => {
    clearTimeout(timer);
    timer = setTimeout(() => kvSet('draft', serializeDesign()), 700);
  };
  on('design', save);
  on('product', save);
  on('layers', save);

  document.getElementById('loading').classList.add('done');
  window.addEventListener('resize', () => viewer.resize());
}

boot().catch((err) => {
  console.error(err);
  document.getElementById('loading').textContent = 'No se pudo iniciar el visor 3D: ' + err.message;
});
