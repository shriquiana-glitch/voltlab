import { useState } from 'react'
import CarPreviewSvg from './CarPreviewSvg.jsx'

const usd = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
})

const rangeFormat = new Intl.NumberFormat('es-BO', { maximumFractionDigits: 0 })
const secondsFormat = new Intl.NumberFormat('es-BO', { minimumFractionDigits: 1, maximumFractionDigits: 1 })
function formatOptionPrice(value) {
  return Number.isFinite(value) ? (value === 0 ? 'Incluido' : `+${usd.format(value)}`) : '—'
}

function CarPreview({ car, color, totals, wheelId }) {
  const [view, onChangeView] = useState('side')
  const maxRange = car.baseRangeKm + Math.max(...car.batteries.map(b => b.extraRangeKm))
    + Math.max(...car.wheels.map(w => w.rangeDeltaKm))
  const paint = /^#[0-9a-f]{6}$/i.test(color?.hex ?? '') ? color.hex : '#a9b7c9'

  return (
    <div className="ev-configurator__preview">
      <div className="ev-configurator__preview-head">
        <div>
          <span className="ev-configurator__eyebrow">Vista previa</span>
          <strong className="ev-configurator__model-name">{car.name}</strong>
        </div>
        <span className="ev-configurator__swatch-note">
          <span className="ev-configurator__swatch-dot" style={{ '--ev-swatch': paint }} aria-hidden="true" />
          {color?.name ?? 'Color disponible'}
        </span>
      </div>
      <div className="ev-configurator__view-switch" role="group" aria-label="Ángulo de vista del vehículo">
        <button type="button" className="ev-configurator__view-button" aria-pressed={view === 'side'} onClick={() => onChangeView('side')}>Vista lateral</button>
        <button type="button" className="ev-configurator__view-button" aria-pressed={view === 'front3q'} onClick={() => onChangeView('front3q')}>Frontal 3/4</button>
      </div>
      <CarPreviewSvg car={car} colorHex={paint} wheelId={wheelId} view={view} className="ev-configurator__art" />
      {totals ? (
        <div aria-live="polite" aria-atomic="true">
          <dl className="ev-metrics">
            <div><dt>Precio total</dt><dd>{usd.format(totals.totalPrice)}</dd></div>
            <div><dt>Autonomía</dt><dd>{rangeFormat.format(totals.totalRangeKm)} km</dd></div>
            <div><dt>0–100 km/h</dt><dd>{secondsFormat.format(totals.zeroToHundred)} s</dd></div>
            <div><dt>Carga rápida (10–80%)</dt><dd>{totals.fastChargeMin.toLocaleString('es-BO')} min</dd></div>
          </dl>
          <label className="ev-range">
            <span>Autonomía actual</span>
            <strong>{totals.totalRangeKm} / {maxRange} km</strong>
            <progress max={maxRange} value={totals.totalRangeKm} />
          </label>
        </div>
      ) : <p role="alert">Selecciona opciones válidas.</p>}
      <dl className="ev-technical">
        <div><dt>Potencia</dt><dd>{car.powerHp} HP</dd></div>
        <div><dt>Tracción</dt><dd>{car.drivetrain}</dd></div>
        <div><dt>Garantía de batería</dt><dd>{car.warrantyYears} años / 160.000 km</dd></div>
      </dl>
      <small>{car.reference && 'Referencia: ' + car.reference + '. '} Carga estimada y garantía simulada.</small>
    </div>
  )
}

export default function Configurator({ car, config, totals, onChangeConfig, onReset }) {
  if (!car) return <p>Selecciona un modelo para configurarlo.</p>

  const selectedColor = car.colors.find(option => option.id === config.colorId)
  const groups = [
    ['Color de carrocería', 'colorId', car.colors],
    ['Batería', 'batteryId', car.batteries],
    ['Rines', 'wheelId', car.wheels],
    ['Interior', 'interiorId', car.interiors],
    ['Extras', 'extraIds', car.extras],
  ]

  function changeOption(key, id, checked) {
    const value = key !== 'extraIds' ? id : checked
      ? [...new Set([...config.extraIds, id])]
      : config.extraIds.filter(extra => extra !== id)
    onChangeConfig({ ...config, [key]: value })
  }

  return (
    <section className="ev-configurator" aria-label={`Configura tu ${car.name}`}>
      <CarPreview car={car} color={selectedColor} totals={totals} wheelId={config.wheelId} />
      <div className="ev-configurator__options">
        {groups.map(([title, key, options]) => (
          <fieldset key={key}>
            <legend>{title}</legend>
            {options.map(option => (
              <label key={option.id} className="ev-configurator__choice">
                <input
                  type={key === 'extraIds' ? 'checkbox' : 'radio'}
                  name={key}
                  value={option.id}
                  checked={key === 'extraIds'
                    ? config.extraIds.includes(option.id)
                    : (config[key] ?? options[0].id) === option.id}
                  onChange={event => changeOption(key, option.id, event.target.checked)}
                />
                {option.hex && <span className="ev-configurator__swatch-dot" style={{ '--ev-swatch': option.hex }} />}
                <span>{option.name}{option.capacityKwh && ` · ${option.capacityKwh} kWh`}</span>
                <span className="ev-price">{formatOptionPrice(option.price)}</span>
              </label>
            ))}
          </fieldset>
        ))}
        <button type="button" className="button button-secondary" onClick={onReset}>
          Restablecer configuración
        </button>
      </div>
    </section>
  )
}
