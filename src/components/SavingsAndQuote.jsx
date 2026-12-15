import { useState } from 'react'

const STORAGE_KEY = 'voltlab.quote.v1'
const GAS_KM_PER_LITER = 12
const GAS_USD_PER_LITER = 1.2
const ELECTRICITY_USD_PER_KWH = 0.2
const GAS_CO2_KG_PER_LITER = 2.31

const money = new Intl.NumberFormat('en-US', {
  style: 'currency', currency: 'USD', minimumFractionDigits: 2, maximumFractionDigits: 2,
})
const number = new Intl.NumberFormat('es-BO', { maximumFractionDigits: 0 })

function getConfigItems(car, config) {
  const groups = [
    ['Batería', car.batteries, config?.batteryId],
    ['Color', car.colors, config?.colorId],
    ['Rines', car.wheels, config?.wheelId],
    ['Interior', car.interiors, config?.interiorId ?? car.interiors[0].id],
  ]
  const items = groups.map(([group, options, id]) => ({
    group,
    option: options?.find((item) => item.id === id),
  }))
  for (const id of config?.extraIds ?? []) {
    items.push({ group: 'Extra', option: car.extras?.find((item) => item.id === id) })
  }
  return items.filter(({ option }) => option)
}

function readQuote() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return { quote: null, error: '' }
    const quote = JSON.parse(raw)
    if (quote?.version !== 1 || !quote?.car?.name || !Number.isFinite(quote?.totals?.totalPrice)) {
      return { quote: null, error: 'La cotización guardada no es válida y no se pudo recuperar.' }
    }
    return { quote, error: '' }
  } catch {
    return { quote: null, error: 'No se pudo leer la cotización guardada en este navegador.' }
  }
}

export default function SavingsAndQuote({ car, config, totals }) {
  const [monthlyKm, setMonthlyKm] = useState(1000)
  const [savedQuote, setSavedQuote] = useState(() => readQuote().quote)
  const [storageMessage, setStorageMessage] = useState(() => readQuote().error)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [copied, setCopied] = useState(false)

  if (!car || !totals) return <section className="quote-panel"><p>Selecciona un modelo y opciones válidas para ver el ahorro estimado.</p></section>

  const savedInterior = savedQuote?.configuration?.find?.(item => item?.group === 'Interior')?.name
  const selectedItems = getConfigItems(car, config)
  const { capacityKwh } = totals
  const electricityMonthly = monthlyKm * capacityKwh / totals.totalRangeKm * ELECTRICITY_USD_PER_KWH
  const gasMonthly = monthlyKm / GAS_KM_PER_LITER * GAS_USD_PER_LITER
  const annualSavings = (gasMonthly - electricityMonthly) * 12
  const annualCo2Saved = (monthlyKm / GAS_KM_PER_LITER * GAS_CO2_KG_PER_LITER) * 12
  const nameError = submitted && !name.trim() ? 'Escribe tu nombre para solicitar la reserva.' : ''
  const emailError = submitted && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
    ? 'Ingresa un correo válido, por ejemplo nombre@dominio.com.'
    : ''
  const summary = [
    `Cotización ${car.name}`,
    `Precio total: ${money.format(totals.totalPrice)}`,
    `Autonomía: ${number.format(totals.totalRangeKm)} km · 0–100 km/h: ${totals.zeroToHundred.toFixed(1)} s`,
    `Uso estimado: ${number.format(monthlyKm)} km/mes`,
    `Ahorro anual estimado: ${money.format(annualSavings)} · ${number.format(annualCo2Saved)} kg de CO₂`,
    `Configuración: ${selectedItems.map(({ option }) => option.name).join(', ')}`,
  ].join('\n')

  function saveQuote() {
    const quote = {
      version: 1,
      savedAt: new Date().toISOString(),
      car: { id: car.id, name: car.name },
      config,
      totals,
      monthlyKm,
      annualSavings,
      annualCo2Saved,
      configuration: selectedItems.map(({ group, option }) => ({ group, name: option.name, price: option.price })),
    }
    try {
      const serialized = JSON.stringify(quote)
      window.localStorage.setItem(STORAGE_KEY, serialized)
      setSavedQuote(JSON.parse(serialized))
      setStorageMessage('Cotización guardada en este navegador.')
    } catch {
      setStorageMessage('No se pudo guardar la cotización. Revisa el almacenamiento del navegador.')
    }
  }

  function retrieveQuote() {
    const result = readQuote()
    setSavedQuote(result.quote)
    setStorageMessage(result.error || (result.quote ? 'Cotización guardada recuperada.' : 'Todavía no hay una cotización guardada.'))
  }

  async function copySummary() {
    try {
      await navigator.clipboard.writeText(summary)
      setCopied(true)
    } catch {
      setCopied(false)
      setStorageMessage('No se pudo acceder al portapapeles. Puedes seleccionar y copiar el resumen manualmente.')
    }
  }

  return (
    <section className="quote-panel" aria-labelledby="quote-title">
      <div className="section-heading">
        <div><p className="eyebrow">COSTO DE USO</p><h2 id="quote-title">Ahorro y cotización</h2></div>
        <span className="live-pill">Estimación en vivo</span>
      </div>

      <div className="savings-layout">
        <div className="savings-card">
          <label className="range-label" htmlFor="monthly-km">Kilómetros al mes <strong>{number.format(monthlyKm)} km</strong></label>
          <input id="monthly-km" type="range" min="200" max="3000" step="100" value={monthlyKm} onChange={(event) => setMonthlyKm(Number(event.target.value))} />
          <div className="range-ends"><span>200 km</span><span>3.000 km</span></div>
          <div className="savings-result">
            <span>Ahorro anual estimado</span>
            <strong className={annualSavings < 0 ? 'negative' : ''}>{money.format(annualSavings)}</strong>
            <span className="co2-result">{number.format(annualCo2Saved)} kg de CO₂ evitados al año</span>
          </div>
          <p className="assumptions">Comparación estimada: gasolina a 12 km/L y $1,20/L; electricidad a $0,20/kWh. CO₂ de gasolina: 2,31 kg/L.</p>
        </div>

        <div className="quote-breakdown">
          <h3>Tu configuración</h3>
          <p className="quote-car-name">{car.name}</p>
          <ul>{selectedItems.map(({ group, option }) => <li key={`${group}-${option.id}`}><span>{group} · {option.name}</span><strong>{option.price ? money.format(option.price) : 'Incluido'}</strong></li>)}</ul>
          <div className="quote-total"><span>Precio total</span><strong>{money.format(totals.totalPrice)}</strong></div>
          <div className="quote-performance"><span>{number.format(totals.totalRangeKm)} km autonomía</span><span>{totals.zeroToHundred.toFixed(1)} s · 0–100 km/h</span></div>
        </div>
      </div>

      <div className="quote-actions">
        <div className="saved-quote">
          <div><h3>Cotización guardada</h3>{savedQuote ? <p>{savedQuote.car.name} · {money.format(savedQuote.totals.totalPrice)} · {new Date(savedQuote.savedAt).toLocaleDateString()} · Interior {savedInterior || 'de serie'}</p> : <p>Aún no tienes una cotización guardada.</p>}</div>
          <div className="button-row"><button type="button" className="button button-secondary" onClick={saveQuote}>Guardar cotización</button><button type="button" className="button button-quiet" onClick={retrieveQuote}>Recuperar</button></div>
        </div>
        <p className="status-message" role="status">{storageMessage}</p>
      </div>

      <form className="reservation-form" noValidate onSubmit={(event) => { event.preventDefault(); setSubmitted(true) }}>
        <div><p className="eyebrow">SIGUIENTE PASO</p><h3>Solicitar una reserva</h3><p className="form-note">Deja tus datos para preparar tu solicitud. Esta demostración no envía información.</p></div>
        <div className="form-fields">
          <label>Nombre<input value={name} onChange={(event) => setName(event.target.value)} aria-invalid={Boolean(nameError)} aria-describedby={nameError ? 'name-error' : undefined} placeholder="Tu nombre" />{nameError && <span className="field-error" id="name-error">{nameError}</span>}</label>
          <label>Correo electrónico<input type="email" value={email} onChange={(event) => setEmail(event.target.value)} aria-invalid={Boolean(emailError)} aria-describedby={emailError ? 'email-error' : undefined} placeholder="nombre@dominio.com" />{emailError && <span className="field-error" id="email-error">{emailError}</span>}</label>
        </div>
        <div className="button-row"><button type="submit" className="button button-primary">Validar solicitud</button><button type="button" className="button button-secondary" onClick={copySummary}>Copiar resumen</button>{copied && <span className="copy-status" role="status">Resumen copiado</span>}{submitted && !nameError && !emailError && <span className="copy-status" role="status">Solicitud validada. Esta demostración no la envía.</span>}</div>
      </form>
    </section>
  )
}
