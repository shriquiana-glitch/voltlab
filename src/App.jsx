import { useMemo, useState } from 'react'
import heroImg from './assets/hero.png'
import Catalog from './components/Catalog.jsx'
import Configurator from './components/Configurator.jsx'
import ModelComparator from './components/ModelComparator.jsx'
import SavingsAndQuote from './components/SavingsAndQuote.jsx'
import { CARS } from './data/cars.js'
import './App.css'

const defaultConfig = { colorId: 'white', batteryId: 'standard', wheelId: '18', extraIds: [] }
const extraPerformance = {
  roof: { range: -10, seconds: 0.1 },
  audio: { range: 0, seconds: 0 },
}

function calculateTotals(car, config) {
  const battery = car.batteries.find((option) => option.id === config.batteryId)
  const color = car.colors.find((option) => option.id === config.colorId)
  const wheels = car.wheels.find((option) => option.id === config.wheelId)
  const extras = config.extraIds.map((id) => car.extras.find((option) => option.id === id))
  if (!battery || !color || !wheels || extras.some((option) => !option) || new Set(config.extraIds).size !== config.extraIds.length) return null

  const price = car.basePrice + battery.price + color.price + wheels.price + extras.reduce((sum, option) => sum + option.price, 0)
  const range = car.baseRangeKm + battery.extraRangeKm + wheels.rangeDeltaKm + extras.reduce((sum, option) => sum + (extraPerformance[option.id]?.range ?? 0), 0)
  const seconds = car.baseZeroToHundred + (battery.id === 'extended' ? -0.6 : 0) + (wheels.id === '20' ? 0.2 : 0) + extras.reduce((sum, option) => sum + (extraPerformance[option.id]?.seconds ?? 0), 0)
  if (![price, range, seconds, battery.capacityKwh].every(Number.isFinite)) return null
  return { totalPrice: price, totalRangeKm: range, zeroToHundred: seconds, capacityKwh: battery.capacityKwh }
}

export default function App() {
  const [selectedCarId, setSelectedCarId] = useState(CARS[0].id)
  const [config, setConfig] = useState({ ...defaultConfig, extraIds: [] })
  const [comparisonOpen, setComparisonOpen] = useState(false)
  const car = CARS.find((item) => item.id === selectedCarId) ?? CARS[0]
  const totals = useMemo(() => calculateTotals(car, config), [car, config])

  function selectCar(id) {
    if (!CARS.some((item) => item.id === id) || id === selectedCarId) return
    setSelectedCarId(id)
    setConfig({ ...defaultConfig, extraIds: [] })
  }

  function configureComparedCar(id) {
    selectCar(id)
    setComparisonOpen(false)
    document.getElementById('configuration')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <main className="app-shell">
      <header className="topbar">
        <a className="brand" href="#top" aria-label="VoltLab, inicio"><span className="brand-mark">V</span><span>volt<span className="brand-light">lab</span></span></a>
        <nav aria-label="Navegación principal"><a href="#catalog">Modelos</a><a href="#configuration">Configurador</a><a href="#quote">Cotización</a></nav>
        <span className="topbar-note"><span className="status-dot" /> Electricidad, a tu manera</span>
      </header>

      <section className="hero-section" id="top">
        <div className="hero-copy"><p className="eyebrow">MOVILIDAD ELÉCTRICA, HECHA PARA TI</p><h1>Elige tu próximo<br /><span>impulso.</span></h1><p className="hero-description">Compara modelos, configura cada detalle y descubre cuánto puedes ahorrar en cada kilómetro.</p><a className="button button-primary hero-cta" href="#catalog">Explorar modelos <span aria-hidden="true">↓</span></a></div>
        <div className="hero-art" aria-hidden="true"><div className="hero-glow" /><img src={heroImg} alt="" /><span className="art-label">ENERGÍA PARA AVANZAR</span><span className="art-orbit orbit-one" /><span className="art-orbit orbit-two" /></div>
        <div className="hero-stat"><strong>0</strong><span>emisiones en ruta</span><i /></div>
      </section>

      <section className="content-section" id="catalog">
        <div className="section-heading"><div><p className="eyebrow">01 / ENCUENTRA TU MODELO</p><h2>Diseñados para moverse</h2><p className="section-description">Tres maneras de descubrir el camino eléctrico.</p></div><div className="catalog-heading-actions"><span className="model-count">0{CARS.length} MODELOS</span><button type="button" className="button button-secondary" onClick={() => setComparisonOpen(true)}>Comparar modelos <span aria-hidden="true">↔</span></button></div></div>
        <Catalog cars={CARS} selectedCarId={selectedCarId} onSelectCar={selectCar} />
      </section>

      {comparisonOpen && <ModelComparator cars={CARS} selectedCarId={selectedCarId} onClose={() => setComparisonOpen(false)} onConfigureCar={configureComparedCar} />}

      <section className="content-section configuration-section" id="configuration">
        <div className="section-heading"><div><p className="eyebrow">02 / CONFIGURA A TU ESTILO</p><h2>Tu Volt, a tu manera</h2><p className="section-description">Cada elección actualiza precio, autonomía y rendimiento.</p></div><span className="model-count">{car.name.toUpperCase()}</span></div>
        <Configurator car={car} config={config} onChangeConfig={setConfig} />
      </section>

      <section className="content-section quote-section" id="quote">
        <div className="section-heading"><div><p className="eyebrow">03 / CONOCE TUS NÚMEROS</p><h2>Más recorrido. Menos gasto.</h2><p className="section-description">Una estimación sencilla para comparar tu día a día.</p></div></div>
        <SavingsAndQuote car={car} config={config} totals={totals} />
      </section>

      <footer className="footer"><a className="brand" href="#top"><span className="brand-mark">V</span><span>volt<span className="brand-light">lab</span></span></a><p>Una nueva forma de recorrer cada día.</p><span>DATOS DE DEMOSTRACIÓN · 2026</span></footer>
    </main>
  )
}
