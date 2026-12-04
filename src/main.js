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
import { state, on, emit, changed, normalizeProduct, serializeDesign, loadDesign, addElement, resetHistory } from './state.js';
import { createViewer } from './viewer.js';
import { initUI } from './ui.js';
import { kvGet, kvSet } from './storage.js';

registerSW({ immediate: true });

const params = new URLSearchParams(window.location.search);
if (params.get('embed') === '1') {
  document.body.classList.add('embedded');
}

function contrastInk(hex) {
  const n = parseInt((hex || '#ffffff').slice(1), 16);
  const r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
  return (0.299 * r + 0.587 * g + 0.114 * b) / 255 > 0.55 ? '#161513' : '#f7f7f5';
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

  // Recupera el borrador anterior (v3) o carga el diseño inicial
  const draft = await kvGet('draft', null);
  const hasDraft = Boolean(draft && draft.v >= 3 && (draft.elements?.front?.length || draft.elements?.back?.length || draft.product));
  if (hasDraft) {
    await loadDesign(draft);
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

  if (!hasDraft) {
    addElement({
      type: 'text', text: 'DE CERO\nSTUDIO', font: 'Anton', color: contrastInk(state.product.color), strokeColor: '#000000', strokeW: 0,
      curve: 0, spacing: 4, align: 'center', x: 0, y: -0.32, s: 1.3,
    }, 'front');
    state.selectedId = null;
    resetHistory();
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
