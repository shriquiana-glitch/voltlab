import { useMemo, useState } from 'react'
import Catalog from './components/Catalog.jsx'
import Configurator from './components/Configurator.jsx'
import ModelComparator from './components/ModelComparator.jsx'
import SavingsAndQuote from './components/SavingsAndQuote.jsx'
import { BYD_WARRANTY_SOURCE, CARS, MARKET_SOURCE } from './data/cars.js'
import './App.css'

function defaultConfigFor(car) {
  return {
    colorId: car.colors.find((color) => color.kind === 'factory')?.id ?? car.colors[0]?.id ?? '',
    batteryId: car.batteries[0]?.id ?? '',
    wheelId: car.wheels[0]?.id ?? '',
    extraIds: [],
  }
}

function calculateTotals(car, config) {
  if (!car || !config || !Array.isArray(config.extraIds)) return null
  const battery = car.batteries.find((option) => option.id === config.batteryId)
  const color = car.colors.find((option) => option.id === config.colorId)
  const wheels = car.wheels.find((option) => option.id === config.wheelId)
  const extras = config.extraIds.map((id) => car.extras.find((option) => option.id === id))
  if (!battery || !color || !wheels || extras.some((option) => !option) || new Set(config.extraIds).size !== config.extraIds.length) return null

  const amounts = [car.basePrice, battery.price, color.price, wheels.price, ...extras.map((option) => option.price)]
  if (!amounts.every(Number.isFinite) || !Number.isFinite(car.baseRangeKm) || !Number.isFinite(car.baseZeroToHundred)) return null
  const totalPrice = Math.max(0, amounts.reduce((sum, value) => sum + value, 0))
  const totalRangeKm = Math.max(0, car.baseRangeKm + battery.extraRangeKm + (wheels.rangeDeltaKm ?? 0) + extras.reduce((sum, option) => sum + (option.rangeDeltaKm ?? 0), 0))
  const zeroToHundred = Math.max(0, car.baseZeroToHundred + (battery.accelerationDelta ?? 0) + (wheels.accelerationDelta ?? 0) + extras.reduce((sum, option) => sum + (option.accelerationDelta ?? 0), 0))
  const combinedRangeKm = Number.isFinite(car.combinedRangeKm)
    ? Math.max(0, car.combinedRangeKm + (battery.combinedRangeDeltaKm ?? 0))
    : null
  if (![totalPrice, totalRangeKm, zeroToHundred, battery.capacityKwh].every(Number.isFinite) || (combinedRangeKm != null && !Number.isFinite(combinedRangeKm))) return null

  return { totalPrice, totalRangeKm, zeroToHundred, capacityKwh: battery.capacityKwh, combinedRangeKm }
}

export default function App() {
  const [selectedCarId, setSelectedCarId] = useState(CARS[0].id)
  const [config, setConfig] = useState(() => defaultConfigFor(CARS[0]))
  const [comparisonOpen, setComparisonOpen] = useState(false)
  const [heroPhotoFailed, setHeroPhotoFailed] = useState(false)
  const car = CARS.find((item) => item.id === selectedCarId) ?? CARS[0]
  const totals = useMemo(() => calculateTotals(car, config), [car, config])
  const heroPhoto = CARS[0].photos[0]

  function selectCar(id) {
    const nextCar = CARS.find((item) => item.id === id)
    if (!nextCar || id === selectedCarId) return
    setSelectedCarId(id)
    setConfig(defaultConfigFor(nextCar))
  }

  function configureComparedCar(id) {
    selectCar(id)
    setComparisonOpen(false)
    window.setTimeout(() => document.getElementById('configuration')?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 0)
  }

  return (
    <main className="app-shell" id="top">
      <header className="topbar">
        <a className="brand" href="#top" aria-label="VoltLab, inicio"><span className="brand-mark" aria-hidden="true">V</span><span>VoltLab</span></a>
        <nav aria-label="Navegación principal">
          <a href="#catalog">Modelos</a>
          <a href="#compare">Comparar</a>
          <a href="#configuration">Configurar</a>
          <a href="#quote">Ahorro y financiamiento</a>
        </nav>
        <a className="topbar-contact" href="#test-drive">Prueba de manejo <span aria-hidden="true">↗</span></a>
      </header>

      <section className={`hero-section${heroPhotoFailed ? ' is-image-fallback' : ''}`} aria-labelledby="hero-title">
        {!heroPhotoFailed && <img className="hero-photo" src={heroPhoto.src} alt="BYD Dolphin fotografiado en una vista frontal de tres cuartos" fetchPriority="high" onError={() => setHeroPhotoFailed(true)} />}
        <div className="hero-shade" />
        <div className="hero-copy">
          <p className="eyebrow">VOLT LAB · MOVILIDAD ELÉCTRICA</p>
          <h1 id="hero-title">Una nueva forma<br />de conducir.</h1>
          <p className="hero-description">Conoce la gama BYD, compara sus versiones y configura un vehículo a tu medida.</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#catalog">Explorar modelos <span aria-hidden="true">↓</span></a>
            <a className="button button-light-outline" href="#configuration">Configura tu vehículo <span aria-hidden="true">↗</span></a>
          </div>
          <p className="hero-disclaimer">Plataforma académica independiente · No es distribuidor oficial de BYD</p>
        </div>
        <span className="hero-photo-credit">Foto: <a href={heroPhoto.sourceUrl} target="_blank" rel="noreferrer">{heroPhoto.author}</a> · <a href={heroPhoto.licenseUrl} target="_blank" rel="noreferrer">{heroPhoto.license}</a></span>
      </section>

      <section className="content-section" id="catalog">
        <div className="section-heading">
          <div><p className="eyebrow">01 / CATÁLOGO</p><h2>La gama BYD en Bolivia</h2><p className="section-description">Modelos listados por BYD Bolivia. Los precios de esta experiencia son simulados.</p></div>
          <span className="model-count">0{CARS.length} MODELOS</span>
        </div>
        <Catalog cars={CARS} selectedCarId={selectedCarId} onSelectCar={selectCar} />
        <p className="catalog-source-note">Disponibilidad y versiones según mercado. <a href={MARKET_SOURCE} target="_blank" rel="noreferrer">Consultar gama en BYD Bolivia ↗</a></p>
      </section>

      <section className="content-section compare-section" id="compare">
        <div className="section-heading">
          <div><p className="eyebrow">02 / COMPARACIÓN</p><h2>Elige con claridad</h2><p className="section-description">Compara autonomía, precio de referencia y prestaciones entre dos o tres modelos.</p></div>
          <button type="button" className="button button-outline" onClick={() => setComparisonOpen(true)}>Comparar modelos <span aria-hidden="true">↔</span></button>
        </div>
        <div className="compare-teaser"><span>Una lectura rápida de la gama</span><button type="button" className="text-button" onClick={() => setComparisonOpen(true)}>Abrir comparador <span aria-hidden="true">→</span></button></div>
      </section>

      {comparisonOpen && <ModelComparator cars={CARS} selectedCarId={selectedCarId} onClose={() => setComparisonOpen(false)} onConfigureCar={configureComparedCar} />}

      <section className="content-section configuration-section" id="configuration">
        <div className="section-heading">
          <div><p className="eyebrow">03 / CONFIGURADOR</p><h2>Hecho a tu manera</h2><p className="section-description">El color, los acabados y los accesorios actualizan la estimación al instante.</p></div>
          <span className="model-count">{car.name}</span>
        </div>
        <Configurator key={car.id} car={car} config={config} onChangeConfig={setConfig} />
      </section>

      <section className="content-section quote-section" id="quote">
        <div className="section-heading">
          <div><p className="eyebrow">04 / PLANIFICA TU COMPRA</p><h2>Ahorro y financiamiento</h2><p className="section-description">Explora escenarios estimados con supuestos editables y conserva tu cotización en este navegador.</p></div>
        </div>
        <SavingsAndQuote car={car} config={config} totals={totals} />
      </section>

      <footer className="footer">
        <a className="brand" href="#top"><span className="brand-mark" aria-hidden="true">V</span><span>VoltLab</span></a>
        <div className="footer-disclaimer"><strong>Plataforma académica independiente.</strong><span>No somos un distribuidor oficial de BYD ni tenemos afiliación comercial con la marca.</span></div>
        <a className="footer-link" href={BYD_WARRANTY_SOURCE} target="_blank" rel="noreferrer">Fuente de garantía BYD ↗</a>
      </footer>
    </main>
  )
}
