// Configuración de la tienda, líneas de producto, referencias, tallas y colores.
export const CONFIG = {
  storeName: 'deCero 3D',
  currency: 'COP',
  locale: 'es-CO',
  // Número de WhatsApp con código de país, sin "+" (ej: '573001234567'). Si está vacío no se muestra el botón.
  whatsapp: '573123640044',
  instagram: 'decero.personalizado',
  address: 'Cra 15 #20a16, Armenia, Quindío',
  prices: {
    specialPerCm2: 200, // diseños especiales: $200 por cm²
    bulkMinQty: 6, // descuento por volumen desde esta cantidad
    bulkDiscount: 0.12,
  },
  adultSizes: ['S', 'M', 'L', 'XL'],
  kidsSizes: ['2 - 4', '6 - 8', '10 - 12', '14 - 16'],
  printSpaces: [
    { id: 'pequeno', label: 'Pequeño', desc: '7cm × 7cm', w: 0.4, h: 0.4, price: 4500, unlimited: false },
    { id: 'mediano', label: 'Mediano', desc: '15cm × 15cm', w: 0.78, h: 0.78, price: 8000, unlimited: false },
    { id: 'grande', label: 'Grande', desc: 'Carta', w: 1.08, h: 1.4, price: 10000, unlimited: false },
    { id: 'especial', label: 'Diseño especial', desc: '$200 / cm²', w: 1.48, h: 2.05, pricePerCm2: 200, unlimited: true },
  ],
  productLines: [
    {
      id: 'basica',
      label: 'Línea Básica',
      shortLabel: 'Básica',
      audiences: ['Hombre', 'Mujer', 'Niños'],
      references: [
        {
          id: 'piel-durazno',
          catalogNum: '01',
          label: 'Piel de Durazno',
          tagline: 'Suavidad que se siente.',
          price: 16980,
          gsm: '170 g/m²',
          composition: 'Poliéster y spandex',
          sizesLabel: 'Consultar con asesor',
          image: '/images/piel-durazno.png',
          inventoryColors: [],
          colorNote: 'Consulta colores y tallas con tu asesor.',
          audiences: ['Hombre', 'Mujer'],
          sizes: ['Consultar con asesor'],
          defaultAudience: 'Hombre',
          defaultColor: '#2563c9',
          fit: 'regular',
        },
        {
          id: 'algodon-175',
          catalogNum: '02',
          label: 'Algodón Licrado',
          tagline: 'Un básico que nunca falla.',
          price: 19990,
          gsm: '185 g/m²',
          composition: 'Algodón licrado',
          sizesLabel: 'S · M · L · XL | Dama y caballero',
          image: '/images/algodon-licrado.png',
          inventoryColors: ['Blanco', 'Negro', 'Rojo', 'Verde', 'Azul', 'Rosado'],
          audiences: ['Hombre', 'Mujer'],
          sizes: ['S', 'M', 'L', 'XL'],
          defaultAudience: 'Hombre',
          defaultColor: '#1f7a4c',
          fit: 'regular',
        },
        {
          id: 'algodon-ninos',
          catalogNum: '03',
          label: 'Camiseta Infantil',
          tagline: 'Pequeñas prendas, grandes personalidades.',
          price: 16100,
          gsm: '185 g/m²',
          composition: 'Algodón licrado',
          sizesLabel: '2–4 · 6–8 · 10–12 · 14–16',
          image: '/images/camiseta-infantil.png',
          inventoryColors: ['Rosado', 'Blanco', 'Verde'],
          audiences: ['Niños'],
          sizes: ['2 - 4', '6 - 8', '10 - 12', '14 - 16'],
          defaultAudience: 'Niños',
          defaultColor: '#ec6b9e',
          fit: 'kids',
        },
      ],
    },
    {
      id: 'media',
      label: 'Línea Media',
      shortLabel: 'Media',
      audiences: ['Hombre', 'Mujer'],
      references: [
        {
          id: 'tela-fria',
          catalogNum: '04',
          label: 'Tela Fría',
          tagline: 'Frescura en cada movimiento.',
          price: 37950,
          gsm: '175 g/m²',
          composition: 'Microfibra y licra',
          sizesLabel: 'S · M · L · XL | Dama y caballero',
          image: '/images/tela-fria.png',
          inventoryColors: ['Rosado', 'Verde', 'Gris', 'Azul petróleo', 'Azul bebé', 'Negro', 'Blanco', 'Hueso'],
          audiences: ['Hombre', 'Mujer'],
          sizes: ['S', 'M', 'L', 'XL'],
          defaultAudience: 'Hombre',
          defaultColor: '#f7f7f5',
          fit: 'regular',
        },
        {
          id: 'pesada-220',
          catalogNum: '05',
          label: 'Tela Pesada 220',
          tagline: 'Equilibrio entre estilo y estructura.',
          price: 39990,
          gsm: '220 g/m²',
          composition: 'Algodón',
          sizesLabel: 'S · M · L · XL | Unisex',
          image: '/images/tela-pesada-220.png',
          inventoryColors: ['Rosado piel', 'Verde', 'Rojo', 'Azul oscuro', 'Rosado bebé', 'Negro', 'Blanco'],
          colorNote: 'Hueso: consulta disponibilidad.',
          audiences: ['Hombre', 'Mujer'],
          sizes: ['S', 'M', 'L', 'XL'],
          defaultAudience: 'Hombre',
          defaultColor: '#17181b',
          fit: 'heavy',
        },
        {
          id: 'blusa-dama',
          catalogNum: '06',
          label: 'Blusa',
          tagline: 'Comodidad con un toque femenino.',
          price: 32890,
          gsm: '280 g/m²',
          composition: 'Algodón y licra',
          sizesLabel: 'S · M · L · XL | Dama',
          image: '/images/blusa-dama.png',
          inventoryColors: ['Rojo', 'Verde', 'Blanco', 'Azul', 'Rosado'],
          audiences: ['Mujer'],
          sizes: ['S', 'M', 'L', 'XL'],
          defaultAudience: 'Mujer',
          defaultColor: '#ec6b9e',
          fit: 'fitted',
        },
      ],
    },
    {
      id: 'premium',
      label: 'Línea Premium',
      shortLabel: 'Premium',
      audiences: ['Hombre', 'Mujer'],
      references: [
        {
          id: 'pesada-265',
          catalogNum: '07',
          label: 'Tela Pesada 265',
          tagline: 'Más cuerpo. Más carácter.',
          price: 57950,
          gsm: '265 g/m²',
          composition: 'Algodón',
          sizesLabel: 'S · M · L · XL | Unisex',
          image: '/images/tela-pesada-265.png',
          inventoryColors: ['Rosado piel', 'Verde', 'Rojo', 'Azul', 'Negro', 'Blanco'],
          audiences: ['Hombre', 'Mujer'],
          sizes: ['S', 'M', 'L', 'XL'],
          defaultAudience: 'Hombre',
          defaultColor: '#c81e2b',
          fit: 'heavy',
        },
        {
          id: 'qatar-oversize',
          catalogNum: '08',
          label: 'Qatar',
          tagline: 'Una experiencia superior.',
          price: 59970,
          gsm: '260 g/m²',
          composition: 'Algodón nacional, poliéster y licra',
          sizesLabel: 'S · M · L · XL | Dama y caballero',
          image: '/images/qatar-oversize.png',
          inventoryColors: ['Blanco', 'Hueso', 'Beige', 'Azul', 'Café', 'Negro'],
          colorNote: 'Azul: consulta los tonos con tu asesor.',
          audiences: ['Hombre', 'Mujer'],
          sizes: ['S', 'M', 'L', 'XL'],
          defaultAudience: 'Hombre',
          defaultColor: '#5c3b28',
          fit: 'oversize',
        },
        {
          id: 'cuello-colores-normal',
          catalogNum: '09',
          label: 'Cuello de Colores',
          tagline: 'Los detalles hacen la diferencia.',
          price: 45750,
          gsm: '260 g/m²',
          composition: 'Algodón nacional, poliéster y licra',
          sizesLabel: 'S/M · L/XL | Dama',
          image: '/images/cuello-colores.png',
          inventoryColors: ['Amarillo', 'Azul', 'Rosado', 'Blanco'],
          audiences: ['Mujer'],
          sizes: ['S/M', 'L/XL'],
          defaultAudience: 'Mujer',
          defaultColor: '#f7f7f5',
          defaultCollarColor: '#ec6b9e',
          fit: 'regular',
          customCollar: true,
        },
        {
          id: 'cuello-colores-crop',
          catalogNum: '10',
          label: 'Crop Top',
          tagline: 'Actitud en cada detalle.',
          price: 49860,
          gsm: '260 g/m²',
          composition: 'Algodón nacional, poliéster y licra',
          sizesLabel: 'Única | Dama',
          image: '/images/crop-top.png',
          inventoryColors: [
            'Café',
            'Negro',
            { name: 'Blanco cuello rosado', hex: '#f7f7f5', ring: '#ec6b9e' },
            { name: 'Blanco cuello azul', hex: '#f7f7f5', ring: '#2563c9' },
            { name: 'Blanco cuello rojo', hex: '#f7f7f5', ring: '#c81e2b' },
            { name: 'Blanco vino tinto', hex: '#f7f7f5', ring: '#661a2b' },
            { name: 'Blanco gris', hex: '#f7f7f5', ring: '#8e949c' },
          ],
          audiences: ['Mujer'],
          sizes: ['Única'],
          defaultAudience: 'Mujer',
          defaultColor: '#5c3b28',
          defaultCollarColor: '#5c3b28',
          fit: 'crop',
          customCollar: true,
          combinedCollarColors: true,
        },
      ],
    },
  ],
  stageBgs: [
    { name: 'Negro', hex: '#000000' },
    { name: 'Estudio Oscuro', hex: '#181b22' },
    { name: 'Estudio Claro', hex: '#eceff4' },
    { name: 'Arena Suave', hex: '#eeebe4' },
  ],
  colors: [
    { name: 'Rosado', hex: '#ec6b9e' },
    { name: 'Verde', hex: '#1f7a4c' },
    { name: 'Rojo', hex: '#c81e2b' },
    { name: 'Azul', hex: '#2563c9' },
    { name: 'Blanco', hex: '#f7f7f5' },
    { name: 'Negro', hex: '#17181b' },
    { name: 'Gris', hex: '#8e949c' },
    { name: 'Azul petróleo', hex: '#155e63' },
    { name: 'Azul bebé', hex: '#a6d4f2' },
    { name: 'Vino tinto', hex: '#661a2b' },
    { name: 'Hueso', hex: '#ede8dc' },
    { name: 'Amarillo', hex: '#f2c629' },
    { name: 'Rosado piel', hex: '#eab8a5' },
    { name: 'Azul oscuro', hex: '#162547' },
    { name: 'Rosado bebé', hex: '#f7cad9' },
    { name: 'Beige', hex: '#d6c29f' },
    { name: 'Café', hex: '#5c3b28' },
  ],
  fonts: [
    { family: 'Anton', label: 'Anton' },
    { family: 'Bebas Neue', label: 'Bebas Neue' },
    { family: 'Righteous', label: 'Righteous' },
    { family: 'Lobster', label: 'Lobster' },
    { family: 'Pacifico', label: 'Pacifico' },
    { family: 'Permanent Marker', label: 'Marcador' },
    { family: 'Inter', label: 'Inter' },
  ],
  stickers: [
    '⭐', '🔥', '❤️', '⚡', '🌈', '🌙', '☀️', '🌸', '🍀', '🎸', '🎧', '🎮',
    '🚀', '🐱', '🐶', '🦄', '💀', '👑', '😎', '🏆', '⚽', '🏀', '🍕', '🌴',
  ],
  shapes: [
    { type: 'rect', label: 'Rectángulo' },
    { type: 'circle', label: 'Círculo' },
    { type: 'triangle', label: 'Triángulo' },
    { type: 'star', label: 'Estrella' },
    { type: 'heart', label: 'Corazón' },
    { type: 'bolt', label: 'Rayo' },
  ],
};

export function getLine(lineId) {
  return CONFIG.productLines.find((l) => l.id === lineId) || CONFIG.productLines[0];
}

export function getReference(lineId, refId) {
  const line = getLine(lineId);
  return line.references.find((r) => r.id === refId) || line.references[0];
}

export function getSizesForAudience(audience) {
  return audience === 'Niños' ? CONFIG.kidsSizes : CONFIG.adultSizes;
}

export function getReferenceSizes(ref, audience) {
  if (Array.isArray(ref?.sizes) && ref.sizes.length) return ref.sizes;
  return getSizesForAudience(audience);
}

export function getReferenceColors(ref) {
  if (!ref || !Array.isArray(ref.inventoryColors) || ref.inventoryColors.length === 0) {
    return CONFIG.colors.map((c) => ({ name: c.name, hex: c.hex, collarHex: null, ring: null }));
  }
  const byName = new Map(CONFIG.colors.map((c) => [c.name.toLowerCase(), c]));
  return ref.inventoryColors
    .map((entry) => {
      if (typeof entry === 'string') {
        const found = byName.get(entry.toLowerCase());
        if (!found) return null;
        return {
          name: found.name,
          hex: found.hex,
          collarHex: ref.combinedCollarColors ? found.hex : null,
          ring: null,
        };
      }
      return {
        name: entry.name,
        hex: entry.hex,
        collarHex: entry.ring || entry.hex,
        ring: entry.ring || null,
      };
    })
    .filter(Boolean);
}

export function getPrintSpace(spaceId) {
  return CONFIG.printSpaces.find((s) => s.id === spaceId) || CONFIG.printSpaces[3];
}

export function money(v) {
  return new Intl.NumberFormat(CONFIG.locale, {
    style: 'currency',
    currency: CONFIG.currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(Math.round(v));
}
