const COMMONS = 'https://commons.wikimedia.org/wiki/Special:FilePath/'
const CC_BY_SA = 'https://creativecommons.org/licenses/by-sa/4.0/'
const CC_BY = 'https://creativecommons.org/licenses/by/4.0/'
const CC_BY_3 = 'https://creativecommons.org/licenses/by/3.0/'
const CC0 = 'https://creativecommons.org/publicdomain/zero/1.0/'

function commonsPhoto(file, author, license = 'CC BY-SA 4.0', licenseUrl = CC_BY_SA, note = '') {
  const encoded = encodeURIComponent(file)
  const pageName = file.replaceAll(' ', '_')
  return {
    src: `${COMMONS}${encoded}?width=1600`,
    sourceUrl: `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(pageName)}`,
    author,
    license,
    licenseUrl,
    note,
  }
}

const commonExtras = [
  { id: 'roof', name: 'Barras de techo', price: 420, rangeDeltaKm: -10, accelerationDelta: 0.1, simulated: true },
  { id: 'audio', name: 'Audio prémium', price: 680, rangeDeltaKm: 0, accelerationDelta: 0, simulated: true },
  { id: 'charger', name: 'Cargador residencial', price: 950, rangeDeltaKm: 0, accelerationDelta: 0, simulated: true },
]

const customPaints = [
  { id: 'custom-matte-black', name: 'Negro mate', hex: '#292929', price: 1200 },
  { id: 'custom-olive', name: 'Verde oliva', hex: '#59644A', price: 900 },
  { id: 'custom-midnight', name: 'Azul medianoche', hex: '#202C42', price: 950 },
  { id: 'custom-graphite', name: 'Gris grafito', hex: '#45484B', price: 850 },
  { id: 'custom-champagne', name: 'Champagne', hex: '#B5A48B', price: 1250 },
  { id: 'custom-pearl', name: 'Blanco perlado', hex: '#F1EFE8', price: 1100 },
].map((paint) => ({ ...paint, kind: 'custom', simulated: true }))

function colors(factoryColors, availability = 'verified-bo') {
  return [
    ...factoryColors.map((paint) => ({
      ...paint,
      price: 0,
      kind: 'factory',
      availability: paint.availability ?? availability,
      simulated: false,
    })),
    ...customPaints,
  ]
}

function photo(file, author, license, licenseUrl, angle, note = '') {
  return { ...commonsPhoto(file, author, license, licenseUrl, note), angle }
}

// The catalog follows the six models currently listed on BYD Bolivia. Figures are
// manufacturer/distributor reference specifications; local trim availability can vary.
// Prices and configurator add-ons are explicitly simulated for this academic project.
const carData = [
  {
    id: 'dolphin',
    name: 'BYD DOLPHIN',
    category: 'Hatchback eléctrico',
    tagline: 'Agilidad urbana con proporciones amplias.',
    basePrice: 31900,
    priceIsSimulated: true,
    baseRangeKm: 405,
    baseZeroToHundred: 7,
    powerHp: 94,
    drivetrain: 'Delantera',
    fastChargeMinutes: 30,
    warrantyYears: 8,
    combinedRangeKm: null,
    rangeLabel: 'Autonomía eléctrica NEDC',
    specSource: 'https://ws-plataforma-crown.crown.bo/images/byd/dolphin/web/seccion-cartilla/cartilla.pdf',
    specSourceLabel: 'Ficha BYD Dolphin · Crown Bolivia (2024)',
    specNote: 'Versión GS, ciclo NEDC. Ficha local publicada en 2024; confirmar año y disponibilidad con Crown.',
    marketSource: 'https://www.byd.com/bo/car/dolphin',
    factoryColors: colors([
      { id: 'dolphin-grey', name: 'Dolphin Grey', hex: '#72797A' },
      { id: 'delan-black', name: 'Delan Black', hex: '#202122' },
      { id: 'cheese-yellow', name: 'Cheese Yellow', hex: '#D9D2B2' },
    ]),
    batteries: [
      { id: '44-9', name: 'Blade LFP · 44,9 kWh', capacityKwh: 44.9, extraRangeKm: 0, accelerationDelta: 0 },
    ],
    wheels: [
      { id: 'factory', name: 'Rines de fábrica · 16″', price: 0, kind: 'factory' },
      { id: 'custom', name: 'Diseño multirradio · 16″', price: 520, kind: 'custom', simulated: true },
    ],
    extras: commonExtras.map((extra) => ({ ...extra })),
    photos: [
      photo('2024-08 BYD Dolphin.jpg', 'Wikisympathisant', 'CC0 1.0', CC0, 'Frontal tres cuartos'),
      photo('2024-08 BYD Dolphin rear.jpg', 'Wikisympathisant', 'CC BY-SA 4.0', CC_BY_SA, 'Trasera'),
      photo('2024-08 BYD Dolphin rear-side.jpg', 'Wikisympathisant', 'CC0 1.0', CC0, 'Lateral trasera'),
      photo('2025 BYD Dolphin interior.png', 'iMoD Official', 'CC BY 3.0', CC_BY_3, 'Interior'),
    ],
  },
  {
    id: 'yuan-pro',
    name: 'BYD YUAN PRO',
    category: 'SUV compacto eléctrico',
    tagline: 'Un SUV compacto pensado para ciudad y carretera.',
    basePrice: 28900,
    priceIsSimulated: true,
    baseRangeKm: 380,
    baseZeroToHundred: 7.9,
    powerHp: 174,
    drivetrain: 'Delantera',
    fastChargeMinutes: null,
    warrantyYears: 8,
    combinedRangeKm: null,
    rangeLabel: 'Autonomía eléctrica NEDC',
    specSource: 'https://noticias.bydbolivia.bo/2024/09/05/automundo-quito-byd-presento-el-yuan-pro-el-nuevo-suv-100-electrico/',
    specSourceLabel: 'BYD Bolivia · lanzamiento Yuan Pro',
    specNote: '380 km NEDC, 174 HP y 0–100 km/h en 7,9 s, comunicados por BYD Bolivia.',
    marketSource: 'https://www.byd.com/bo/car/BYD-Yuan-Pro',
    factoryColors: colors([
      { id: 'time-grey', name: 'Time Grey', hex: '#73787A', availability: 'verified-bo' },
      { id: 'snow-white', name: 'Snow White', hex: '#E9E8E4', availability: 'regional' },
      { id: 'obsidian-black', name: 'Obsidian Black', hex: '#222426', availability: 'regional' },
      { id: 'malachite', name: 'Malachite Darkcyan', hex: '#286A69', availability: 'regional' },
    ], 'regional'),
    batteries: [
      { id: '45-12', name: 'Blade LFP · 45,12 kWh', capacityKwh: 45.12, extraRangeKm: 0, accelerationDelta: 0 },
    ],
    wheels: [
      { id: 'factory', name: 'Rines de fábrica · 17″', price: 0, kind: 'factory' },
      { id: 'custom', name: 'Diseño multirradio · 17″', price: 520, kind: 'custom', simulated: true },
    ],
    extras: commonExtras.map((extra) => ({ ...extra })),
    photos: [
      photo('BYD Yuan Up 001.jpg', 'JustAnotherCarDesigner', 'CC0 1.0', CC0, 'Frontal tres cuartos', 'BYD Yuan Up; denominación de la carrocería relacionada con Yuan Pro.'),
      photo('BYD Yuan Up 002.jpg', 'JustAnotherCarDesigner', 'CC0 1.0', CC0, 'Lateral', 'BYD Yuan Up; denominación de la carrocería relacionada con Yuan Pro.'),
      photo('2024 BYD Yuan Up (Colombia) interior.png', 'Autosdeprimera', 'CC BY 3.0', CC_BY_3, 'Interior'),
    ],
  },
  {
    id: 'dolphin-mini',
    name: 'BYD DOLPHIN MINI',
    category: 'Hatchback urbano eléctrico',
    tagline: 'Compacto por fuera, eficiente en cada trayecto.',
    basePrice: 21900,
    priceIsSimulated: true,
    baseRangeKm: 300,
    baseZeroToHundred: 14.9,
    powerHp: 74,
    drivetrain: 'Delantera',
    fastChargeMinutes: null,
    warrantyYears: 8,
    combinedRangeKm: null,
    rangeLabel: 'Autonomía eléctrica NEDC',
    specSource: 'https://www.byd.com/material/byd-site/cl/new-flyers/Ficha%20T%C3%A9cnica%20-%20DOLPHIN%20MINI%20-%202026.06.pdf',
    specSourceLabel: 'Ficha oficial BYD Dolphin Mini · Chile (2026)',
    specNote: 'Se muestran GL y GS de referencia regional (300/380 km NEDC; 30,1/38,9 kWh). Confirmar la versión homologada en Bolivia.',
    marketSource: 'https://www.byd.com/bo/car/dolphin-mini',
    factoryColors: colors([
      { id: 'sprout-green', name: 'Sprout Green', hex: '#7E9871', availability: 'regional' },
      { id: 'polar-night', name: 'Polar Night Black', hex: '#24272A', availability: 'regional' },
      { id: 'apricity-white', name: 'Apricity White', hex: '#E9E8E3', availability: 'regional' },
      { id: 'peach-pink', name: 'Peach Pink', hex: '#D9A6A6', availability: 'regional' },
    ], 'regional'),
    batteries: [
      { id: 'gl-30-1', name: 'GL · Blade LFP 30,1 kWh', capacityKwh: 30.1, extraRangeKm: 0, accelerationDelta: 0 },
      { id: 'gs-38-9', name: 'GS · Blade LFP 38,9 kWh', capacityKwh: 38.9, extraRangeKm: 80, accelerationDelta: 0 },
    ],
    wheels: [
      { id: 'factory', name: 'Rines de fábrica · 16″', price: 0, kind: 'factory' },
      { id: 'custom', name: 'Diseño multirradio · 16″', price: 520, kind: 'custom', simulated: true },
    ],
    extras: commonExtras.map((extra) => ({ ...extra })),
    photos: [
      photo('BYD Seagull EV Sprout Green - front.jpg', 'Ethan Llamas', 'CC BY-SA 4.0', CC_BY_SA, 'Frontal'),
      photo('BYD Seagull EV Sprout Green - rear.jpg', 'Ethan Llamas', 'CC BY-SA 4.0', CC_BY_SA, 'Trasera'),
      photo('BYD Seagull interior 01.jpg', 'Ethan Llamas', 'CC BY-SA 4.0', CC_BY_SA, 'Interior'),
    ],
  },
  {
    id: 'song-plus',
    name: 'BYD SONG PLUS DM-i',
    category: 'SUV híbrido enchufable',
    tagline: 'Confort familiar y conducción eléctrica diaria.',
    basePrice: 41900,
    priceIsSimulated: true,
    baseRangeKm: 105,
    baseZeroToHundred: 8.3,
    powerHp: 201,
    drivetrain: 'Delantera',
    fastChargeMinutes: 20,
    warrantyYears: 8,
    combinedRangeKm: 1105,
    rangeLabel: 'Autonomía eléctrica NEDC',
    specSource: 'https://ws-plataforma-crown.crown.bo/images/byd/song-plus/web/seccion-cartilla/especificaciones-song-plus.pdf',
    specSourceLabel: 'Ficha BYD Song Plus · Crown Bolivia (2026)',
    specNote: 'Versión híbrida enchufable. 105 km eléctricos y 1.105 km combinados NEDC; autonomía real variable.',
    marketSource: 'https://www.byd.com/bo/car/song-plus-dmi',
    factoryColors: colors([
      { id: 'delan-black', name: 'Delan Black', hex: '#232426' },
      { id: 'time-grey', name: 'Time Grey', hex: '#777C7E' },
      { id: 'snow-white', name: 'Snow White', hex: '#E8E7E2' },
      { id: 'smoke-grey', name: 'Smoke Grey', hex: '#A4A7A6' },
    ]),
    batteries: [
      { id: '18-3', name: 'Blade LFP · 18,3 kWh', capacityKwh: 18.3, extraRangeKm: 0, accelerationDelta: 0 },
    ],
    wheels: [
      { id: 'factory', name: 'Rines de fábrica · 19″', price: 0, kind: 'factory' },
      { id: 'custom', name: 'Diseño multirradio · 19″', price: 620, kind: 'custom', simulated: true },
    ],
    extras: commonExtras.map((extra) => ({ ...extra })),
    photos: [
      photo('2023 BYD Song Plus DM-i (front).jpg', 'User3204', 'CC BY-SA 4.0', CC_BY_SA, 'Frontal tres cuartos'),
      photo('2023 BYD Song Plus DM-i (rear).jpg', 'User3204', 'CC BY-SA 4.0', CC_BY_SA, 'Trasera'),
      photo('BYD song plus front interior.jpg', 'Pancho507', 'CC BY 4.0', CC_BY, 'Interior'),
    ],
  },
  {
    id: 'atto-8',
    name: 'BYD ATTO 8 DM-i',
    category: 'SUV familiar híbrido enchufable',
    tagline: 'Siete plazas y espacio para viajar juntos.',
    basePrice: 57900,
    priceIsSimulated: true,
    baseRangeKm: 103,
    baseZeroToHundred: 8.6,
    powerHp: 268,
    drivetrain: 'Delantera',
    maxDrivetrain: 'Integral',
    fastChargeMinutes: null,
    warrantyYears: 8,
    combinedRangeKm: null,
    rangeLabel: 'Autonomía eléctrica NEDC',
    specSource: 'https://www.byd.com/material/byd-site/cl/new-flyers/Ficha%20T%C3%A9cnica%20-%20ATTO%208%20-%202026.06.pdf',
    specSourceLabel: 'Ficha oficial BYD ATTO 8 · Chile (2026)',
    specNote: 'Versión GL/GS regional: 103/152 km eléctricos NEDC; aceleración 8,6/4,9 s. La versión boliviana puede diferir.',
    marketSource: 'https://www.byd.com/bo/car/atto-8',
    factoryColors: colors([
      { id: 'ink-cyan', name: 'Ink Cyan', hex: '#3D5E63', availability: 'verified-bo' },
      { id: 'black', name: 'Negro', hex: '#252728', availability: 'verified-bo' },
      { id: 'snow-white', name: 'Snow White', hex: '#E9E8E3', availability: 'regional' },
      { id: 'starry-gray', name: 'Starry Gray', hex: '#646A6D', availability: 'regional' },
    ], 'regional'),
    batteries: [
      { id: 'gl-19', name: 'GL · Blade LFP 19 kWh · FWD', capacityKwh: 19, extraRangeKm: 0, accelerationDelta: 0 },
      { id: 'gs-35-6', name: 'GS · Blade LFP 35,6 kWh · AWD', capacityKwh: 35.6, extraRangeKm: 49, accelerationDelta: -3.7, powerDeltaHp: 268 },
    ],
    wheels: [
      { id: 'factory', name: 'Rines de fábrica · 21″', price: 0, kind: 'factory' },
      { id: 'custom', name: 'Diseño multirradio · 21″', price: 780, kind: 'custom', simulated: true },
    ],
    extras: commonExtras.map((extra) => ({ ...extra })),
    photos: [
      photo('BYD Atto 8 Auto Zuerich 2026 IMG 9273.jpg', 'Alexander Migl', 'CC BY-SA 4.0', CC_BY_SA, 'Frontal tres cuartos'),
      photo('BYD Atto 8 Auto Zuerich 2026 IMG 9279.jpg', 'Alexander Migl', 'CC BY-SA 4.0', CC_BY_SA, 'Lateral'),
      photo('BYD Atto 8 Auto Zuerich 2026 IMG 9280.jpg', 'Alexander Migl', 'CC BY-SA 4.0', CC_BY_SA, 'Trasera tres cuartos'),
    ],
  },
  {
    id: 'yuan-pro-dmi',
    name: 'BYD YUAN PRO DM-i',
    category: 'SUV compacto híbrido enchufable',
    tagline: 'Eficiencia eléctrica con autonomía extendida.',
    basePrice: 33900,
    priceIsSimulated: true,
    baseRangeKm: 45,
    baseZeroToHundred: 9.1,
    powerHp: 194,
    drivetrain: 'Delantera',
    fastChargeMinutes: null,
    warrantyYears: 8,
    combinedRangeKm: 1045,
    rangeLabel: 'Autonomía eléctrica NEDC',
    specSource: 'https://www.byd.com/material/byd-site/cl/yuan-pro-dmi/FICHA%20TECNICA%20-%20YUAN%20PRO%20DM-I%20-%202026.06.pdf',
    specSourceLabel: 'Ficha oficial BYD Yuan Pro DM-i · Chile (2026)',
    specNote: 'Versión regional GL/GS: 45/110 km eléctricos y 1.045/1.100 km combinados NEDC. Confirmar configuración en Bolivia.',
    marketSource: 'https://www.byd.com/bo/yuan-pro-dmi',
    factoryColors: colors([
      { id: 'skiing-white', name: 'Skiing White', hex: '#EAE9E4', availability: 'regional' },
      { id: 'time-gray', name: 'Time Gray', hex: '#777B7D', availability: 'regional' },
      { id: 'malachite-darkcyan', name: 'Malachite Darkcyan', hex: '#315F60', availability: 'regional' },
      { id: 'obsidian-black', name: 'Obsidian Black', hex: '#222426', availability: 'regional' },
    ], 'regional'),
    batteries: [
      { id: 'gl-7-85', name: 'GL · Blade LFP 7,85 kWh', capacityKwh: 7.85, extraRangeKm: 0, accelerationDelta: 0 },
      { id: 'gs-18-03', name: 'GS · Blade LFP 18,03 kWh', capacityKwh: 18.03, extraRangeKm: 65, accelerationDelta: -1.6, combinedRangeDeltaKm: 55 },
    ],
    wheels: [
      { id: 'factory', name: 'Rines de fábrica · 17″', price: 0, kind: 'factory' },
      { id: 'custom', name: 'Diseño multirradio · 17″', price: 520, kind: 'custom', simulated: true },
    ],
    extras: commonExtras.map((extra) => ({ ...extra })),
    photos: [
      photo('BYD Yuan Up 001.jpg', 'JustAnotherCarDesigner', 'CC0 1.0', CC0, 'Frontal tres cuartos', 'Fotografía del Yuan Up eléctrico, de la misma familia de carrocería; no representa el acabado DM-i.'),
      photo('BYD Yuan Up 003.jpg', 'JustAnotherCarDesigner', 'CC0 1.0', CC0, 'Lateral', 'Fotografía del Yuan Up eléctrico, de la misma familia de carrocería; no representa el acabado DM-i.'),
    ],
  },
]

export const CARS = carData.map(({ factoryColors, ...car }) => ({
  ...car,
  colors: [...factoryColors, ...customPaints],
  batteries: car.batteries.map((battery, index) => ({
    ...battery,
    price: Number.isFinite(battery.price) ? battery.price : (index === 0 ? 0 : 4000),
    simulated: index > 0,
  })),
}))

export const MARKET_SOURCE = 'https://www.byd.com/bo'
export const BYD_WARRANTY_SOURCE = 'https://www.byd.com/bo/service-maintenance/warranty-policy'
export const CUSTOM_PAINTS_ARE_SIMULATED = true
