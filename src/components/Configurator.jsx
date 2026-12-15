const usd = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
})

const rangeFormat = new Intl.NumberFormat('es-BO', { maximumFractionDigits: 0 })
const secondsFormat = new Intl.NumberFormat('es-BO', { minimumFractionDigits: 1, maximumFractionDigits: 1 })
const profiles = {
  gt: {
    roof: 'M151 150 Q252 47 397 76 L504 150 Z',
    windows: 'M184 141 Q236 89 325 81 V141 Z M340 81 L393 85 L474 141 Z',
  },
  pickup: {
    roof: 'M255 150 V72 H407 L490 150 Z',
    windows: 'M267 139 V83 H326 V139 Z M342 83 H402 L463 139 H342 Z',
  },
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

const shellPath = 'M80 180 Q86 165 111 159 L100 148 H493 L569 155 Q600 160 609 181 L607 207 H554 C551 179 531 160 504 160 C477 160 457 179 454 207 H272 C269 179 249 160 222 160 C195 160 175 179 172 207 H84 Z'

function formatOptionPrice(value) {
  return Number.isFinite(value) ? (value === 0 ? 'Incluido' : `+${usd.format(value)}`) : '—'
}

function CarPreview({ car, color, totals }) {
  const maxRange = car.baseRangeKm + Math.max(...car.batteries.map(b => b.extraRangeKm))
    + Math.max(...car.wheels.map(w => w.rangeDeltaKm))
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
        <path d={profile.roof} fill={paint} stroke="#263c55" strokeWidth="3" />
        <path d={profile.windows} fill="url(#ev-glass)" stroke="#344c67" strokeWidth="2" strokeLinejoin="round" />
        <path d="M340 148 V196 M120 162 L168 153 M518 151 L567 160" fill="none" stroke="#344c67" strokeWidth="2" opacity=".65" />
        <path d="M103 181 H132 M579 178 H602" stroke="#fff" strokeWidth="5" strokeLinecap="round" />
        <path d="M165 218 H259 M447 218 H541" stroke="#0d1c30" strokeWidth="3" strokeLinecap="round" opacity=".55" />
        <path d="M281 158 H431" stroke="#fff" strokeWidth="2" strokeLinecap="round" opacity=".35" />
      </svg>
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
        <div><dt>Garantía de batería</dt><dd>{car.batteryWarranty}</dd></div>
      </dl>
      <small>Referencia técnica: {car.reference}. Carga estimada y garantía simulada.</small>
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
      <CarPreview car={car} color={selectedColor} totals={totals} />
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
