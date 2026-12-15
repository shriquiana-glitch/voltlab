const usd = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
})

const rangeFormat = new Intl.NumberFormat('es-BO', { maximumFractionDigits: 0 })
const secondsFormat = new Intl.NumberFormat('es-BO', { minimumFractionDigits: 1, maximumFractionDigits: 1 })
const batteryTimeDeltas = { standard: 0, extended: -0.6 }
const wheelTimeDeltas = { '18': 0, '20': 0.2 }
const extraDeltas = {
  roof: { rangeKm: -10, seconds: 0.1 },
  audio: { rangeKm: 0, seconds: 0 },
}

const profiles = {
  city: {
    roof: 'M174 148 C207 108 244 91 304 88 L374 88 C418 90 451 111 482 147 Z',
    windows: 'M190 143 C216 111 248 98 304 95 L329 95 L329 143 Z M342 95 L372 95 C410 97 437 116 463 143 H342 Z',
  },
  tour: {
    roof: 'M166 148 C206 111 264 84 329 83 L383 85 C423 88 453 111 483 147 Z',
    windows: 'M188 143 C224 112 270 93 327 90 L334 90 L334 143 Z M347 91 L381 92 C412 95 437 116 462 143 H347 Z',
  },
  terra: {
    roof: 'M164 148 L184 101 Q188 89 204 89 H381 C422 90 453 111 485 148 Z',
    windows: 'M181 142 L198 103 Q201 98 210 98 H330 V142 Z M343 98 H379 C412 99 438 117 464 142 H343 Z',
  },
}

const shellPath = 'M80 180 Q86 165 111 159 L171 148 C205 112 243 91 304 88 L378 88 C423 90 458 112 493 147 L569 155 Q600 160 609 181 L607 207 H554 C551 179 531 160 504 160 C477 160 457 179 454 207 H272 C269 179 249 160 222 160 C195 160 175 179 172 207 H84 Z'

const styles = `
  .ev-configurator {
    --ev-ink: #10233c;
    --ev-muted: #68778c;
    --ev-line: #dce5ef;
    --ev-accent: #2864e8;
    width: 100%;
    color: var(--ev-ink);
    font: inherit;
    text-align: left;
  }
  .ev-configurator *, .ev-configurator *::before, .ev-configurator *::after { box-sizing: border-box; }
  .ev-configurator__layout {
    display: grid;
    grid-template-columns: minmax(0, 1.1fr) minmax(290px, .9fr);
    gap: 22px;
    align-items: start;
  }
  .ev-configurator__preview {
    overflow: hidden;
    border: 1px solid #d9e4f0;
    border-radius: 24px;
    background: radial-gradient(ellipse at 52% 62%, #fff 0%, #f5f8fc 66%, #eaf1f8 100%);
    box-shadow: 0 16px 42px rgba(26, 55, 92, .08);
  }
  .ev-configurator__preview-head {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 12px;
    padding: 20px 22px 0;
  }
  .ev-configurator__eyebrow {
    display: block;
    color: var(--ev-muted);
    font-size: .75rem;
    font-weight: 700;
    letter-spacing: .12em;
    line-height: 1.3;
    text-transform: uppercase;
  }
  .ev-configurator__model-name { display: block; margin-top: 3px; font-size: 1.22rem; font-weight: 750; letter-spacing: -.035em; }
  .ev-configurator__swatch-note {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    color: var(--ev-muted);
    font-size: .82rem;
  }
  .ev-configurator__swatch-dot {
    width: 13px;
    height: 13px;
    flex: none;
    border: 1px solid rgba(16, 35, 60, .22);
    border-radius: 50%;
    background: var(--ev-swatch, #a9b7c9);
  }
  .ev-configurator__art { display: block; width: 100%; height: auto; padding: 3px 9px 0; }
  .ev-configurator__preview-foot {
    display: flex;
    justify-content: space-between;
    gap: 12px;
    padding: 0 22px 18px;
    color: var(--ev-muted);
    font-size: .78rem;
  }
  .ev-configurator__options { display: grid; gap: 16px; }
  .ev-configurator__group {
    min-width: 0;
    margin: 0;
    padding: 15px;
    border: 1px solid var(--ev-line);
    border-radius: 17px;
    background: #fff;
  }
  .ev-configurator__legend { padding: 0 5px; font-size: .94rem; font-weight: 750; letter-spacing: -.02em; }
  .ev-configurator__hint { display: block; margin: -2px 0 11px; color: var(--ev-muted); font-size: .77rem; }
  .ev-configurator__choice-list { display: grid; gap: 8px; }
  .ev-configurator__choice {
    position: relative;
    display: flex;
    align-items: center;
    gap: 11px;
    min-height: 50px;
    padding: 9px 11px;
    border: 1px solid var(--ev-line);
    border-radius: 12px;
    background: #fff;
    cursor: pointer;
    transition: border-color .16s ease, background .16s ease, box-shadow .16s ease;
  }
  .ev-configurator__choice:hover { border-color: #a7bfed; background: #f8fbff; }
  .ev-configurator__choice:has(input:checked) { border-color: var(--ev-accent); background: #f3f7ff; box-shadow: inset 0 0 0 1px var(--ev-accent); }
  .ev-configurator__choice:has(input:focus-visible) { outline: 3px solid rgba(40, 100, 232, .25); outline-offset: 2px; }
  .ev-configurator__choice input { width: 17px; height: 17px; flex: none; margin: 0; accent-color: var(--ev-accent); }
  .ev-configurator__choice-copy { display: flex; flex: 1; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 3px 10px; }
  .ev-configurator__choice-name { color: var(--ev-ink); font-size: .85rem; font-weight: 650; }
  .ev-configurator__choice-detail { color: var(--ev-muted); font-size: .75rem; white-space: nowrap; }
  .ev-configurator__swatch-choice { display: grid; grid-template-columns: auto auto 1fr; }
  .ev-configurator__paint {
    width: 23px;
    height: 23px;
    flex: none;
    border: 1px solid rgba(16, 35, 60, .24);
    border-radius: 50%;
    background: var(--ev-swatch, #a9b7c9);
    box-shadow: inset 0 1px 2px rgba(255,255,255,.6);
  }
  .ev-configurator__empty { margin: 0; color: var(--ev-muted); font-size: .82rem; }
  .ev-configurator__results {
    margin-top: 22px;
    padding: clamp(19px, 3vw, 28px);
    border: 1px solid #19365a;
    border-radius: 22px;
    color: #f6f9ff;
    background: linear-gradient(125deg, #10233c, #17375e 72%, #1c4678);
    box-shadow: 0 18px 42px rgba(16, 35, 60, .17);
  }
  .ev-configurator__results-head { display: flex; justify-content: space-between; align-items: center; gap: 12px; margin-bottom: 19px; }
  .ev-configurator__results-title { margin: 0; color: inherit; font-size: 1.12rem; font-weight: 750; letter-spacing: -.025em; }
  .ev-configurator__live-tag { display: inline-flex; align-items: center; gap: 7px; color: #c4d8f5; font-size: .76rem; }
  .ev-configurator__live-tag::before { width: 7px; height: 7px; border-radius: 50%; background: #60d6a4; content: ''; box-shadow: 0 0 0 4px rgba(96, 214, 164, .13); }
  .ev-configurator__metrics { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 11px; }
  .ev-configurator__metric { min-width: 0; padding: 15px; border: 1px solid rgba(219, 234, 255, .16); border-radius: 15px; background: rgba(255,255,255,.06); }
  .ev-configurator__metric-label { display: block; min-height: 2.4em; color: #c4d4e9; font-size: .77rem; line-height: 1.35; }
  .ev-configurator__metric-value { display: block; margin-top: 7px; color: #fff; font-size: clamp(1.1rem, 2.4vw, 1.65rem); font-variant-numeric: tabular-nums; font-weight: 780; letter-spacing: -.045em; white-space: nowrap; }
  .ev-configurator__result-error { margin: 14px 0 0; color: #ffd9a8; font-size: .82rem; }
  @media (max-width: 760px) {
    .ev-configurator__layout { grid-template-columns: minmax(0, 1fr); }
    .ev-configurator__preview-head { padding: 16px 17px 0; }
    .ev-configurator__preview-foot { padding: 0 17px 15px; }
  }
  @media (max-width: 420px) {
    .ev-configurator__preview-head { align-items: flex-start; flex-direction: column; }
    .ev-configurator__choice-copy { align-items: flex-start; flex-direction: column; gap: 1px; }
    .ev-configurator__results-head { align-items: flex-start; flex-direction: column; }
    .ev-configurator__metrics { grid-template-columns: minmax(0, 1fr); }
    .ev-configurator__metric { display: flex; justify-content: space-between; align-items: center; gap: 10px; }
    .ev-configurator__metric-label { min-height: 0; }
    .ev-configurator__metric-value { margin-top: 0; font-size: 1.1rem; }
  }
`

function formatOptionPrice(value) {
  return Number.isFinite(value) ? (value === 0 ? 'Incluido' : `+${usd.format(value)}`) : '—'
}

function CarPreview({ car, color }) {
  const profile = profiles[car.id] ?? profiles.tour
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
      <svg className="ev-configurator__art" viewBox="0 0 680 300" role="img" aria-label={`Vista lateral ilustrada de ${car.name}`}>
        <defs>
          <linearGradient id="ev-wheel-metal" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0" stopColor="#f8fbff" />
            <stop offset=".52" stopColor="#9eafc3" />
            <stop offset="1" stopColor="#e8eef5" />
          </linearGradient>
          <linearGradient id="ev-glass" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="#8aa3bc" />
            <stop offset="1" stopColor="#253d58" />
          </linearGradient>
        </defs>
        <ellipse cx="345" cy="244" rx="247" ry="15" fill="#9aadc2" opacity=".18" />
        <path d="M76 245 H612" stroke="#b8c7d8" strokeWidth="2" strokeLinecap="round" />
        {[222, 504].map((x) => (
          <g key={x}>
            <circle cx={x} cy="207" r="48" fill="#142238" />
            <circle cx={x} cy="207" r="33" fill="url(#ev-wheel-metal)" />
            <circle cx={x} cy="207" r="24" fill="#d9e2ec" stroke="#72859c" strokeWidth="2" />
            <circle cx={x} cy="207" r="8" fill="#60758e" />
            {[0, 60, 120, 180, 240, 300].map((angle) => (
              <path key={angle} d={`M${x} 187 L${x} 198`} stroke="#71849a" strokeWidth="4" strokeLinecap="round" transform={`rotate(${angle} ${x} 207)`} />
            ))}
          </g>
        ))}
        <path d={shellPath} fill={paint} stroke="#263c55" strokeWidth="3" strokeLinejoin="round" />
        <path d={profile.roof} fill="#fff" opacity=".12" />
        <path d={profile.windows} fill="url(#ev-glass)" stroke="#344c67" strokeWidth="2" strokeLinejoin="round" />
        <path d="M337 94 V146 M340 148 V196 M120 162 L168 153 M518 151 L567 160" fill="none" stroke="#344c67" strokeWidth="2" opacity=".65" />
        <path d="M103 181 H132 M579 178 H602" stroke="#fff" strokeWidth="5" strokeLinecap="round" />
        <path d="M165 218 H259 M447 218 H541" stroke="#0d1c30" strokeWidth="3" strokeLinecap="round" opacity=".55" />
        <path d="M281 158 H431" stroke="#fff" strokeWidth="2" strokeLinecap="round" opacity=".35" />
      </svg>
      <div className="ev-configurator__preview-foot">
        <span>{car.category ?? 'Vehículo eléctrico'}</span>
        <span>Diseño conceptual</span>
      </div>
    </div>
  )
}

export default function Configurator({ car, config, onChangeConfig }) {
  if (!car) {
    return <section className="ev-configurator" aria-label="Configurador"><p className="ev-configurator__empty">Selecciona un modelo para configurarlo.</p></section>
  }

  const colors = Array.isArray(car.colors) ? car.colors : []
  const batteries = Array.isArray(car.batteries) ? car.batteries : []
  const wheels = Array.isArray(car.wheels) ? car.wheels : []
  const extras = Array.isArray(car.extras) ? car.extras : []
  const selectedColor = colors.find((option) => option.id === config?.colorId) ?? colors[0]
  const selectedExtras = Array.isArray(config?.extraIds) ? config.extraIds : []
  const selectedBattery = batteries.find((option) => option.id === config?.batteryId)
  const selectedWheel = wheels.find((option) => option.id === config?.wheelId)
  const configuredExtras = selectedExtras.map((id) => extras.find((option) => option.id === id))
  const hasUniqueExtras = new Set(selectedExtras).size === selectedExtras.length
  const configIsValid = Boolean(
    selectedColor && selectedBattery && selectedWheel && Array.isArray(config?.extraIds) && hasUniqueExtras &&
    configuredExtras.every(Boolean),
  )
  const priceValues = [
    car.basePrice,
    selectedColor?.price,
    selectedBattery?.price,
    selectedWheel?.price,
    ...configuredExtras.map((option) => option?.price),
  ]
  const extraRangeDeltas = configuredExtras.map((option) => extraDeltas[option?.id]?.rangeKm)
  const extraTimeDeltas = configuredExtras.map((option) => extraDeltas[option?.id]?.seconds)
  const rawPrice = configIsValid && priceValues.every(Number.isFinite)
    ? priceValues.reduce((total, value) => total + value, 0)
    : null
  const batteryRangeDelta = selectedBattery?.extraRangeKm
  const wheelRangeDelta = selectedWheel?.rangeDeltaKm
  const rawRange = configIsValid && Number.isFinite(car.baseRangeKm) &&
    Number.isFinite(batteryRangeDelta) && Number.isFinite(wheelRangeDelta) &&
    extraRangeDeltas.every(Number.isFinite)
    ? car.baseRangeKm + batteryRangeDelta + wheelRangeDelta + extraRangeDeltas.reduce((total, value) => total + value, 0)
    : null
  const rawSeconds = configIsValid && Number.isFinite(car.baseZeroToHundred) &&
    Number.isFinite(batteryTimeDeltas[selectedBattery?.id]) &&
    Number.isFinite(wheelTimeDeltas[selectedWheel?.id]) && extraTimeDeltas.every(Number.isFinite)
    ? car.baseZeroToHundred + batteryTimeDeltas[selectedBattery.id] + wheelTimeDeltas[selectedWheel.id] + extraTimeDeltas.reduce((total, value) => total + value, 0)
    : null
  const metrics = [rawPrice, rawRange, rawSeconds].every(Number.isFinite)
    ? [rawPrice, rawRange, rawSeconds].map((value) => Math.max(0, value))
    : null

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
    const validCurrentExtras = [...new Set(selectedExtras.filter((id) => extras.some((option) => option.id === id)))]
    const nextExtraIds = checked
      ? [...new Set([...validCurrentExtras, extraId])]
      : validCurrentExtras.filter((id) => id !== extraId)
    changeConfig({ extraIds: nextExtraIds })
  }

  return (
    <section className="ev-configurator" aria-label={`Configura tu ${car.name}`}>
      <style>{styles}</style>
      <div className="ev-configurator__layout">
        <CarPreview car={car} color={selectedColor} />
        <div className="ev-configurator__options">
          <fieldset className="ev-configurator__group">
            <legend className="ev-configurator__legend">Color de carrocería</legend>
            <span className="ev-configurator__hint">Elige el acabado exterior</span>
            <div className="ev-configurator__choice-list">
              {colors.map((color) => (
                <label className="ev-configurator__choice ev-configurator__swatch-choice" key={color.id}>
                  <input type="radio" name={`color-${car.id}`} value={color.id} checked={config?.colorId === color.id} onChange={() => changeConfig({ colorId: color.id })} />
                  <span className="ev-configurator__paint" style={{ '--ev-swatch': color.hex }} aria-hidden="true" />
                  <span className="ev-configurator__choice-copy">
                    <span className="ev-configurator__choice-name">{color.name}</span>
                    <span className="ev-configurator__choice-detail">{formatOptionPrice(color.price)}</span>
                  </span>
                </label>
              ))}
              {colors.length === 0 && <p className="ev-configurator__empty">Este modelo no tiene colores configurables.</p>}
            </div>
          </fieldset>

          <fieldset className="ev-configurator__group">
            <legend className="ev-configurator__legend">Batería</legend>
            <span className="ev-configurator__hint">Más capacidad para tus recorridos</span>
            <div className="ev-configurator__choice-list">
              {batteries.map((battery) => (
                <label className="ev-configurator__choice" key={battery.id}>
                  <input type="radio" name={`battery-${car.id}`} value={battery.id} checked={config?.batteryId === battery.id} onChange={() => changeConfig({ batteryId: battery.id })} />
                  <span className="ev-configurator__choice-copy">
                    <span className="ev-configurator__choice-name">{battery.name}</span>
                    <span className="ev-configurator__choice-detail">{battery.capacityKwh} kWh · {formatOptionPrice(battery.price)}</span>
                  </span>
                </label>
              ))}
              {batteries.length === 0 && <p className="ev-configurator__empty">Este modelo no tiene baterías configurables.</p>}
            </div>
          </fieldset>

          <fieldset className="ev-configurator__group">
            <legend className="ev-configurator__legend">Rines</legend>
            <span className="ev-configurator__hint">Elige el tamaño de las ruedas</span>
            <div className="ev-configurator__choice-list">
              {wheels.map((wheel) => (
                <label className="ev-configurator__choice" key={wheel.id}>
                  <input type="radio" name={`wheel-${car.id}`} value={wheel.id} checked={config?.wheelId === wheel.id} onChange={() => changeConfig({ wheelId: wheel.id })} />
                  <span className="ev-configurator__choice-copy">
                    <span className="ev-configurator__choice-name">{wheel.name}</span>
                    <span className="ev-configurator__choice-detail">{formatOptionPrice(wheel.price)}</span>
                  </span>
                </label>
              ))}
              {wheels.length === 0 && <p className="ev-configurator__empty">Este modelo no tiene rines configurables.</p>}
            </div>
          </fieldset>

          <fieldset className="ev-configurator__group">
            <legend className="ev-configurator__legend">Extras</legend>
            <span className="ev-configurator__hint">Personaliza el equipamiento</span>
            <div className="ev-configurator__choice-list">
              {extras.map((extra) => (
                <label className="ev-configurator__choice" key={extra.id}>
                  <input type="checkbox" name={`extra-${car.id}`} value={extra.id} checked={selectedExtras.includes(extra.id)} onChange={(event) => toggleExtra(extra.id, event.target.checked)} />
                  <span className="ev-configurator__choice-copy">
                    <span className="ev-configurator__choice-name">{extra.name}</span>
                    <span className="ev-configurator__choice-detail">{formatOptionPrice(extra.price)}</span>
                  </span>
                </label>
              ))}
              {extras.length === 0 && <p className="ev-configurator__empty">Este modelo no tiene extras disponibles.</p>}
            </div>
          </fieldset>
        </div>
      </div>
      <section className="ev-configurator__results" aria-labelledby="ev-configurator-results-title">
        <div className="ev-configurator__results-head">
          <h2 className="ev-configurator__results-title" id="ev-configurator-results-title">Tu configuración estimada</h2>
          <span className="ev-configurator__live-tag">Cálculo en tiempo real</span>
        </div>
        <div className="ev-configurator__metrics" aria-live="polite" aria-atomic="true">
          <div className="ev-configurator__metric">
            <span className="ev-configurator__metric-label">Precio Total ($)</span>
            <strong className="ev-configurator__metric-value">{metrics ? usd.format(metrics[0]) : '—'}</strong>
          </div>
          <div className="ev-configurator__metric">
            <span className="ev-configurator__metric-label">Autonomía Estimada (km)</span>
            <strong className="ev-configurator__metric-value">{metrics ? `${rangeFormat.format(metrics[1])} km` : '—'}</strong>
          </div>
          <div className="ev-configurator__metric">
            <span className="ev-configurator__metric-label">Aceleración 0–100 km/h (seg)</span>
            <strong className="ev-configurator__metric-value">{metrics ? `${secondsFormat.format(metrics[2])} s` : '—'}</strong>
          </div>
        </div>
        {!metrics && <p className="ev-configurator__result-error" role="status">Selecciona opciones válidas para calcular las prestaciones.</p>}
      </section>
    </section>
  )
}
