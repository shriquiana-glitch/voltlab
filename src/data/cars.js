// Precios en USD. La primera opción de cada grupo individual viene incluida.
function createOptions() {
  return {
    colors: [
      { id: 'white', name: 'Blanco polar', hex: '#F4F7FA', price: 0 },
      { id: 'blue', name: 'Azul eléctrico', hex: '#2864E8', price: 600 },
    ],
    batteries: [
      { id: 'standard', name: 'Estándar', capacityKwh: 60, extraRangeKm: 0, price: 0 },
      { id: 'extended', name: 'Extendida', capacityKwh: 75, extraRangeKm: 100, price: 5000 },
    ],
    wheels: [
      { id: '18', name: 'Rines de 18″', rangeDeltaKm: 0, price: 0 },
      { id: '20', name: 'Rines de 20″', rangeDeltaKm: -20, price: 1200 },
    ],
    extras: [
      { id: 'roof', name: 'Techo panorámico', price: 800 },
      { id: 'audio', name: 'Audio prémium', price: 400 },
    ],
  }
}

// Fictitious demonstration specifications for power, drivetrain, charging and warranty comparison.
export const CARS = [
  {
    id: 'city',
    name: 'Volt City',
    category: 'Urbano compacto',
    tagline: 'Ágil en calles estrechas y fácil de estacionar.',
    basePrice: 30000,
    baseRangeKm: 400,
    baseZeroToHundred: 7.5,
    powerHp: 170,
    drivetrain: 'Delantera',
    fastChargeMinutes: 28,
    warrantyYears: 8,
    ...createOptions(),
  },
  {
    id: 'tour',
    name: 'Volt Tour',
    category: 'Sedán deportivo',
    tagline: 'Perfil bajo y respuesta rápida al acelerar.',
    basePrice: 38000,
    baseRangeKm: 360,
    baseZeroToHundred: 6.8,
    powerHp: 240,
    drivetrain: 'Trasera',
    fastChargeMinutes: 24,
    warrantyYears: 8,
    ...createOptions(),
  },
  {
    id: 'terra',
    name: 'Volt Terra',
    category: 'SUV familiar',
    tagline: 'Más espacio para pasajeros y equipaje.',
    basePrice: 44000,
    baseRangeKm: 340,
    baseZeroToHundred: 8.2,
    powerHp: 300,
    drivetrain: 'Integral',
    fastChargeMinutes: 30,
    warrantyYears: 8,
    ...createOptions(),
  },
]
