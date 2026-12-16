import { useState } from 'react'
import CarPreviewSvg from './CarPreviewSvg.jsx'

const usd = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 0,
})
const rangeFormat = new Intl.NumberFormat('es-BO', { maximumFractionDigits: 0 })
const secondsFormat = new Intl.NumberFormat('es-BO', { minimumFractionDigits: 1, maximumFractionDigits: 1 })

function optionPrice(option) {
  if (!option?.price) return 'Incluido'
  return `+${usd.format(option.price)}${option.simulated || option.kind === 'custom' ? ' · simulado' : ''}`
}

function PhotoGallery({ car }) {
  const photos = Array.isArray(car.photos) ? car.photos : []
  const [activeIndex, setActiveIndex] = useState(0)
  const [failedPhotos, setFailedPhotos] = useState([])

  const activePhoto = photos[activeIndex]
  const isFailed = activePhoto && failedPhotos.includes(activePhoto.src)

  return (
    <div className="ev-photo-gallery" aria-label={`${car.name} galería fotográfica`}>
      <div className="ev-photo-gallery__head">
        <div><span className="ev-configurator__eyebrow">Fotografía del vehículo</span><strong>{car.name}</strong></div>
        <span className="ev-photo-gallery__count">{activePhoto ? activePhoto.angle : 'Vista'}</span>
      </div>
      {activePhoto && !isFailed ? (
        <img
          className="ev-photo-gallery__image"
          src={activePhoto.src}
          alt={`${car.name}, ${activePhoto.angle.toLowerCase()}`}
          onError={() => setFailedPhotos((current) => [...new Set([...current, activePhoto.src])])}
        />
      ) : (
        <div className="ev-photo-gallery__fallback" role="status">
          <span>Vista fotográfica no disponible en este momento</span>
          <a href={activePhoto?.sourceUrl ?? car.marketSource} target="_blank" rel="noreferrer">Abrir fuente ↗</a>
        </div>
      )}
      <div className="ev-photo-gallery__footer">
        {photos.length > 1 && (
          <div className="ev-photo-gallery__views" role="tablist" aria-label="Perspectivas disponibles">
            {photos.map((photo, index) => (
              <button
                type="button"
                role="tab"
                aria-selected={activeIndex === index}
                className="ev-photo-gallery__view"
                key={photo.src}
                onClick={() => setActiveIndex(index)}
              >{photo.angle}</button>
            ))}
          </div>
        )}
        {activePhoto && <span className="ev-photo-gallery__credit">Foto: <a href={activePhoto.sourceUrl} target="_blank" rel="noreferrer">{activePhoto.author}</a> · <a href={activePhoto.licenseUrl} target="_blank" rel="noreferrer">{activePhoto.license}</a></span>}
      </div>
      {activePhoto?.note && <p className="ev-photo-gallery__note">{activePhoto.note}</p>}
    </div>
  )
}

function ColorPreview({ car, color, wheelId }) {
  const [view, setView] = useState('side')
  const hex = /^#[0-9a-f]{6}$/i.test(color?.hex ?? '') ? color.hex : '#777A7A'

  return (
    <div className="ev-configurator__preview">
      <div className="ev-configurator__preview-head">
        <div><span className="ev-configurator__eyebrow">Simulación de color</span><strong>{color?.name ?? 'Color de carrocería'}</strong></div>
        <span className="ev-configurator__swatch-note"><i style={{ '--ev-swatch': hex }} aria-hidden="true" />{color?.kind === 'custom' ? 'Personalizado' : 'Fábrica'}</span>
      </div>
      <div className="ev-configurator__view-switch" role="group" aria-label="Ángulo de ilustración">
        <button type="button" aria-pressed={view === 'side'} onClick={() => setView('side')}>Vista lateral</button>
        <button type="button" aria-pressed={view === 'front3q'} onClick={() => setView('front3q')}>Frontal 3/4</button>
      </div>
      <CarPreviewSvg car={car} colorHex={hex} wheelId={wheelId} view={view} className="ev-configurator__art" />
      <p className="ev-configurator__preview-note">Ilustración conceptual de carrocería · la fotografía superior conserva el acabado real capturado.</p>
    </div>
  )
}

export default function Configurator({ car, config, onChangeConfig }) {
  if (!car) return <p className="ev-configurator__empty">Selecciona un modelo para configurarlo.</p>

  const colors = Array.isArray(car.colors) ? car.colors : []
  const batteries = Array.isArray(car.batteries) ? car.batteries : []
  const wheels = Array.isArray(car.wheels) ? car.wheels : []
  const extras = Array.isArray(car.extras) ? car.extras : []
  const selectedColor = colors.find((option) => option.id === config?.colorId) ?? colors[0]
  const selectedBattery = batteries.find((option) => option.id === config?.batteryId)
  const selectedWheel = wheels.find((option) => option.id === config?.wheelId)
  const selectedExtras = Array.isArray(config?.extraIds) ? config.extraIds : []
  const configuredExtras = selectedExtras.map((id) => extras.find((option) => option.id === id))
  const configIsValid = Boolean(
    selectedColor && selectedBattery && selectedWheel && Array.isArray(config?.extraIds) &&
    new Set(selectedExtras).size === selectedExtras.length && configuredExtras.every(Boolean),
  )
  let metrics = null
  if (configIsValid) {
    const amounts = [car.basePrice, selectedColor.price, selectedBattery.price, selectedWheel.price, ...configuredExtras.map((option) => option.price)]
    const rangeValues = [car.baseRangeKm, selectedBattery.extraRangeKm, selectedWheel.rangeDeltaKm ?? 0, ...configuredExtras.map((option) => option.rangeDeltaKm ?? 0)]
    const accelerationValues = [car.baseZeroToHundred, selectedBattery.accelerationDelta ?? 0, selectedWheel.accelerationDelta ?? 0, ...configuredExtras.map((option) => option.accelerationDelta ?? 0)]
    if ([...amounts, ...rangeValues, ...accelerationValues].every(Number.isFinite)) {
      const totalPrice = Math.max(0, amounts.reduce((sum, value) => sum + value, 0))
      const rangeKm = Math.max(0, rangeValues.reduce((sum, value) => sum + value, 0))
      const seconds = Math.max(0, accelerationValues.reduce((sum, value) => sum + value, 0))
      const combinedRangeKm = Number.isFinite(car.combinedRangeKm)
        ? Math.max(0, car.combinedRangeKm + (selectedBattery.combinedRangeDeltaKm ?? 0))
        : null
      if ([totalPrice, rangeKm, seconds].every(Number.isFinite) && (combinedRangeKm == null || Number.isFinite(combinedRangeKm))) {
        metrics = { totalPrice, rangeKm, seconds, combinedRangeKm }
      }
    }
  }

  function changeConfig(patch) {
    onChangeConfig?.({
      colorId: config?.colorId ?? colors[0]?.id ?? '',
      batteryId: config?.batteryId ?? batteries[0]?.id ?? '',
      wheelId: config?.wheelId ?? wheels[0]?.id ?? '',
      extraIds: [...new Set(selectedExtras)],
      ...patch,
    })
  }

  function toggleExtra(extraId, checked) {
    const current = [...new Set(selectedExtras.filter((id) => extras.some((option) => option.id === id)))]
    const extraIds = checked ? [...new Set([...current, extraId])] : current.filter((id) => id !== extraId)
    changeConfig({ extraIds })
  }

  const verifiedColors = colors.filter((color) => color.kind === 'factory' && color.availability === 'verified-bo')
  const regionalColors = colors.filter((color) => color.kind === 'factory' && color.availability !== 'verified-bo')
  const customColors = colors.filter((color) => color.kind === 'custom')

  return (
    <section className="ev-configurator" aria-label={`Configura tu ${car.name}`}>
      <div className="ev-configurator__layout">
        <div className="ev-configurator__visuals">
          <PhotoGallery car={car} />
          <ColorPreview car={car} color={selectedColor} wheelId={config?.wheelId} />
        </div>

        <div className="ev-configurator__options">
          <fieldset className="ev-configurator__group">
            <legend>Color de carrocería</legend>
            <p className="ev-configurator__hint">Selecciona un acabado de fábrica o simula una personalización.</p>
            {verifiedColors.length > 0 && <p className="ev-configurator__group-label">Colores de fábrica · listados en Bolivia</p>}
            <div className="ev-configurator__swatches">
              {verifiedColors.map((color) => <ColorChoice key={color.id} car={car} color={color} selected={config?.colorId === color.id} onSelect={() => changeConfig({ colorId: color.id })} />)}
            </div>
            {regionalColors.length > 0 && <>
              <p className="ev-configurator__group-label">Fábrica · disponibilidad regional por confirmar</p>
              <div className="ev-configurator__swatches">
                {regionalColors.map((color) => <ColorChoice key={color.id} car={car} color={color} selected={config?.colorId === color.id} onSelect={() => changeConfig({ colorId: color.id })} />)}
              </div>
            </>}
            <p className="ev-configurator__group-label">Personalización simulada</p>
            <div className="ev-configurator__swatches">
              {customColors.map((color) => <ColorChoice key={color.id} car={car} color={color} selected={config?.colorId === color.id} onSelect={() => changeConfig({ colorId: color.id })} />)}
            </div>
          </fieldset>

          <fieldset className="ev-configurator__group">
            <legend>Batería y versión</legend>
            <p className="ev-configurator__hint">Valores de ficha técnica por versión; consulta disponibilidad local.</p>
            <div className="ev-configurator__choice-list">
              {batteries.map((battery) => (
                <label className="ev-configurator__choice" key={battery.id}>
                  <input type="radio" name={`battery-${car.id}`} checked={config?.batteryId === battery.id} onChange={() => changeConfig({ batteryId: battery.id })} />
                  <span className="ev-configurator__choice-copy"><strong>{battery.name}</strong><small>{battery.capacityKwh} kWh · {optionPrice(battery)}</small></span>
                </label>
              ))}
            </div>
          </fieldset>

          <fieldset className="ev-configurator__group">
            <legend>Rines</legend>
            <p className="ev-configurator__hint">El acabado alternativo del simulador no representa una opción oficial BYD.</p>
            <div className="ev-configurator__choice-list">
              {wheels.map((wheel) => (
                <label className="ev-configurator__choice" key={wheel.id}>
                  <input type="radio" name={`wheel-${car.id}`} checked={config?.wheelId === wheel.id} onChange={() => changeConfig({ wheelId: wheel.id })} />
                  <span className="ev-configurator__choice-copy"><strong>{wheel.name}</strong><small>{optionPrice(wheel)}</small></span>
                </label>
              ))}
            </div>
          </fieldset>

          <fieldset className="ev-configurator__group">
            <legend>Accesorios</legend>
            <p className="ev-configurator__hint">Precios de accesorios simulados para fines académicos.</p>
            <div className="ev-configurator__choice-list">
              {extras.map((extra) => (
                <label className="ev-configurator__choice" key={extra.id}>
                  <input type="checkbox" checked={selectedExtras.includes(extra.id)} onChange={(event) => toggleExtra(extra.id, event.target.checked)} />
                  <span className="ev-configurator__choice-copy"><strong>{extra.name}</strong><small>{optionPrice(extra)}</small></span>
                </label>
              ))}
            </div>
          </fieldset>
        </div>
      </div>

      <section className="ev-configurator__results" aria-label="Resumen de configuración actualizado en tiempo real" aria-live="polite">
        <div className="ev-configurator__results-head">
          <div><p className="eyebrow">RESUMEN DE CONFIGURACIÓN</p><h3>Estimación en tiempo real</h3></div>
          <span>Precios simulados</span>
        </div>
        <div className="ev-configurator__metrics">
          <div><span>Precio total estimado</span><strong>{metrics ? usd.format(metrics.totalPrice) : 'Consultar'}</strong><small>USD · base y opciones simuladas</small></div>
          <div><span>{car.rangeLabel}</span><strong>{metrics ? `${rangeFormat.format(metrics.rangeKm)} km` : 'Consultar'}</strong><small>Referencia NEDC · autonomía real variable</small></div>
          <div><span>Aceleración 0–100 km/h</span><strong>{metrics ? `${secondsFormat.format(metrics.seconds)} s` : 'Consultar'}</strong><small>Según versión seleccionada</small></div>
        </div>
        {!metrics && <p className="ev-configurator__result-error" role="status">No fue posible calcular esta combinación. Selecciona nuevamente sus opciones.</p>}
        {metrics?.combinedRangeKm != null && <p className="ev-configurator__combined">{rangeFormat.format(metrics.combinedRangeKm)} km de autonomía combinada NEDC · referencia de ficha para la versión seleccionada.</p>}
        <p className="ev-configurator__source">{car.specNote} <a href={car.specSource} target="_blank" rel="noreferrer">Ver fuente técnica ↗</a></p>
      </section>
    </section>
  )
}

function ColorChoice({ car, color, selected, onSelect }) {
  return (
    <label className={`ev-configurator__color${selected ? ' is-selected' : ''}`} title={`${color.name} · ${optionPrice(color)}`}>
      <input type="radio" name={`color-${car.id}`} value={color.id} checked={selected} onChange={onSelect} />
      <span className="ev-configurator__paint" style={{ '--ev-swatch': color.hex }} aria-hidden="true" />
      <span className="ev-configurator__color-copy"><strong>{color.name}</strong><small>{optionPrice(color)}</small></span>
    </label>
  )
}
