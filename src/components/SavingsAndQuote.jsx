import { useMemo, useState } from 'react'

const STORAGE_KEY = 'voltlab.quote.v1'
const GAS_KM_PER_LITER = 12
const GAS_USD_PER_LITER = 1.2
const ELECTRICITY_USD_PER_KWH = 0.2
const GAS_CO2_KG_PER_LITER = 2.31
const TEST_DRIVE_EMAIL = 'info@crown.bo'

const money = new Intl.NumberFormat('en-US', {
  style: 'currency', currency: 'USD', minimumFractionDigits: 0, maximumFractionDigits: 0,
})
const preciseMoney = new Intl.NumberFormat('en-US', {
  style: 'currency', currency: 'USD', minimumFractionDigits: 2, maximumFractionDigits: 2,
})
const number = new Intl.NumberFormat('es-BO', { maximumFractionDigits: 0 })

function getConfigItems(car, config) {
  const groups = [
    ['Batería / versión', car.batteries, config?.batteryId],
    ['Color', car.colors, config?.colorId],
    ['Rines', car.wheels, config?.wheelId],
  ]
  const items = groups.map(([group, options, id]) => ({ group, option: options?.find((item) => item.id === id) }))
  for (const id of config?.extraIds ?? []) items.push({ group: 'Accesorio', option: car.extras?.find((item) => item.id === id) })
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

function monthlyPayment(principal, annualRatePercent, months) {
  if (![principal, annualRatePercent, months].every(Number.isFinite) || principal < 0 || months <= 0) return null
  const monthlyRate = Math.max(0, annualRatePercent) / 1200
  if (monthlyRate === 0) return principal / months
  const payment = principal * monthlyRate / (1 - (1 + monthlyRate) ** -months)
  return Number.isFinite(payment) ? Math.max(0, payment) : null
}

function buildMailto({ name, email, phone, city, preferredDate, car, totals }) {
  const subject = `Solicitud académica de prueba de manejo · ${car.name}`
  const body = [
    'Hola, quisiera consultar la disponibilidad de una prueba de manejo.',
    '',
    `Nombre: ${name.trim()}`,
    `Correo: ${email.trim()}`,
    `Teléfono: ${phone.trim() || 'No indicado'}`,
    `Ciudad: ${city.trim() || 'No indicada'}`,
    `Fecha preferida: ${preferredDate || 'Flexible'}`,
    `Modelo de interés: ${car.name}`,
    `Precio de referencia de la simulación: ${money.format(totals.totalPrice)} USD`,
    '',
    'Solicitud creada desde la plataforma académica independiente VoltLab.',
  ].join('\n')
  return `mailto:${TEST_DRIVE_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}

export default function SavingsAndQuote({ car, config, totals }) {
  const [monthlyKm, setMonthlyKm] = useState(1000)
  const [downPaymentPercent, setDownPaymentPercent] = useState(20)
  const [annualRate, setAnnualRate] = useState(12.5)
  const [termMonths, setTermMonths] = useState(60)
  const [savedQuote, setSavedQuote] = useState(() => readQuote().quote)
  const [storageMessage, setStorageMessage] = useState(() => readQuote().error)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [city, setCity] = useState('')
  const [preferredDate, setPreferredDate] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [copied, setCopied] = useState(false)
  const [requestUrl, setRequestUrl] = useState('')

  const selectedItems = getConfigItems(car, config)
  const capacityKwh = car?.batteries?.find((battery) => battery.id === config?.batteryId)?.capacityKwh
  const safeRange = totals?.totalRangeKm > 0 ? totals.totalRangeKm : null
  const electricityMonthly = safeRange && Number.isFinite(capacityKwh)
    ? Math.max(0, monthlyKm * capacityKwh / safeRange * ELECTRICITY_USD_PER_KWH)
    : 0
  const gasMonthly = monthlyKm / GAS_KM_PER_LITER * GAS_USD_PER_LITER
  const netAnnualDifference = (gasMonthly - electricityMonthly) * 12
  const annualCo2Saved = Math.max(0, monthlyKm / GAS_KM_PER_LITER * GAS_CO2_KG_PER_LITER * 12)

  const finance = useMemo(() => {
    if (!Number.isFinite(totals?.totalPrice) || totals.totalPrice < 0) return null
    const downPayment = Math.max(0, totals.totalPrice * downPaymentPercent / 100)
    const principal = Math.max(0, totals.totalPrice - downPayment)
    const payment = monthlyPayment(principal, annualRate, termMonths)
    const totalInstallments = payment == null ? null : payment * termMonths
    const totalInterest = totalInstallments == null ? null : Math.max(0, totalInstallments - principal)
    return [downPayment, principal, payment, totalInstallments, totalInterest].every(Number.isFinite)
      ? { downPayment, principal, payment, totalInstallments, totalInterest }
      : null
  }, [annualRate, downPaymentPercent, termMonths, totals?.totalPrice])

  const nameError = submitted && !name.trim() ? 'Escribe tu nombre.' : ''
  const emailError = submitted && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) ? 'Ingresa un correo válido.' : ''
  const summary = [
    `Cotización ${car.name}`,
    `Precio total simulado: ${money.format(totals.totalPrice)}`,
    `Autonomía eléctrica de referencia: ${number.format(totals.totalRangeKm)} km · 0–100 km/h: ${totals.zeroToHundred.toFixed(1)} s`,
    ...(totals.combinedRangeKm ? [`Autonomía combinada de referencia: ${number.format(totals.combinedRangeKm)} km`] : []),
    `Uso estimado: ${number.format(monthlyKm)} km/mes`,
    `Ahorro/costo neto anual estimado: ${preciseMoney.format(netAnnualDifference)}`,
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
      annualSavings: netAnnualDifference,
      annualCo2Saved,
      finance,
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
      setStorageMessage('Resumen copiado al portapapeles.')
    } catch {
      setCopied(false)
      setStorageMessage('No se pudo acceder al portapapeles. Puedes seleccionar y copiar el resumen manualmente.')
    }
  }

  function prepareTestDrive(event) {
    event.preventDefault()
    setSubmitted(true)
    setRequestUrl('')
    if (!name.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) return
    setRequestUrl(buildMailto({ name, email, phone, city, preferredDate, car, totals }))
  }

  if (!car || !totals) return <section className="quote-panel"><p>Selecciona un modelo y opciones válidas para ver las estimaciones.</p></section>

  return (
    <section className="quote-panel" aria-labelledby="quote-title">
      <div className="quote-panel__heading">
        <div><p className="eyebrow">COSTO DE USO</p><h3 id="quote-title">Explora tus números</h3></div>
        <span className="live-pill">Estimación en vivo</span>
      </div>

      <div className="savings-layout">
        <div className="savings-card">
          <p className="panel-kicker">01 / AHORRO ENERGÉTICO</p>
          <label className="range-label" htmlFor="monthly-km">Kilómetros al mes <strong>{number.format(monthlyKm)} km</strong></label>
          <input id="monthly-km" type="range" min="200" max="3000" step="100" value={monthlyKm} onChange={(event) => setMonthlyKm(Number(event.target.value))} />
          <div className="range-ends"><span>200 km</span><span>3.000 km</span></div>
          <div className="savings-result">
            <span>{netAnnualDifference >= 0 ? 'Ahorro anual estimado' : 'Costo anual adicional estimado'}</span>
            <strong>{money.format(Math.abs(netAnnualDifference))}</strong>
            <span className="co2-result">Hasta {number.format(annualCo2Saved)} kg de CO₂ evitados/año si se compara con gasolina</span>
          </div>
          <p className="assumptions">Supuestos editables: gasolina a 12 km/L y $1,20/L; electricidad a $0,20/kWh. En híbridos, representa un escenario con carga frecuente y conducción eléctrica; no suma gasolina cuando entra el motor térmico.</p>
        </div>

        <div className="quote-breakdown">
          <p className="panel-kicker">02 / TU CONFIGURACIÓN</p>
          <h4>{car.name}</h4>
          <ul>{selectedItems.map(({ group, option }) => <li key={`${group}-${option.id}`}><span>{group} · {option.name}</span><strong>{option.price ? money.format(option.price) : 'Incluido'}</strong></li>)}</ul>
          <div className="quote-total"><span>Precio total simulado</span><strong>{money.format(totals.totalPrice)}</strong></div>
          <div className="quote-performance"><span>{number.format(totals.totalRangeKm)} km eléctricos · NEDC</span>{totals.combinedRangeKm && <span>{number.format(totals.combinedRangeKm)} km combinados</span>}<span>{totals.zeroToHundred.toFixed(1)} s · 0–100 km/h</span></div>
        </div>
      </div>

      <section className="finance-panel" aria-labelledby="finance-title">
        <div className="finance-panel__intro"><p className="panel-kicker">03 / FINANCIAMIENTO</p><h4 id="finance-title">Simula una cuota</h4><p>Escenario académico con tasa fija y pagos mensuales. No es una oferta bancaria.</p></div>
        <div className="finance-controls">
          <label htmlFor="down-payment">Cuota inicial <strong>{downPaymentPercent}% · {money.format(finance?.downPayment ?? 0)}</strong></label>
          <input id="down-payment" type="range" min="10" max="50" step="5" value={downPaymentPercent} onChange={(event) => setDownPaymentPercent(Number(event.target.value))} />
          <div className="range-ends"><span>10%</span><span>50%</span></div>
          <label htmlFor="interest-rate">Tasa anual simulada</label>
          <div className="finance-number"><input id="interest-rate" type="number" min="0" max="40" step="0.5" value={annualRate} onChange={(event) => setAnnualRate(Math.min(40, Math.max(0, Number(event.target.value) || 0)))} /><span>%</span></div>
          <label htmlFor="finance-term">Plazo</label>
          <select id="finance-term" value={termMonths} onChange={(event) => setTermMonths(Number(event.target.value))}>
            {[12, 24, 36, 48, 60, 72, 84].map((months) => <option value={months} key={months}>{months} meses</option>)}
          </select>
        </div>
        <div className="finance-result" aria-live="polite">
          <span>Cuota mensual aproximada</span>
          <strong>{finance ? preciseMoney.format(finance.payment) : 'Consultar'}</strong>
          <dl><div><dt>Monto financiado</dt><dd>{money.format(finance?.principal ?? 0)}</dd></div><div><dt>Interés estimado total</dt><dd>{money.format(finance?.totalInterest ?? 0)}</dd></div></dl>
        </div>
        <p className="finance-note">Cálculo de amortización mensual. No incluye seguros, impuestos, comisiones, tipo de cambio ni condiciones de una entidad financiera.</p>
      </section>

      <section className="quote-actions" aria-labelledby="saved-quote-title">
        <div className="saved-quote">
          <div><p className="panel-kicker">04 / COTIZACIÓN</p><h4 id="saved-quote-title">Guarda este escenario</h4>{savedQuote ? <p>{savedQuote.car.name} · {money.format(savedQuote.totals.totalPrice)} · {new Date(savedQuote.savedAt).toLocaleDateString()}</p> : <p>Tu cotización se almacena solo en este navegador.</p>}</div>
          <div className="button-row"><button type="button" className="button button-dark" onClick={saveQuote}>Guardar cotización</button><button type="button" className="button button-outline" onClick={retrieveQuote}>Recuperar</button><button type="button" className="button button-text" onClick={copySummary}>Copiar resumen</button></div>
        </div>
        <p className="status-message" role="status">{storageMessage || (copied ? 'Resumen copiado.' : '')}</p>
      </section>

      <form className="reservation-form" id="test-drive" noValidate onSubmit={prepareTestDrive}>
        <div className="reservation-form__intro"><p className="panel-kicker">05 / PRUEBA DE MANEJO</p><h4>Solicita una prueba</h4><p>Prepara un borrador de correo a BYD Bolivia. VoltLab no envía ni guarda tus datos.</p></div>
        <div className="form-fields">
          <label>Nombre<input value={name} onChange={(event) => setName(event.target.value)} aria-invalid={Boolean(nameError)} aria-describedby={nameError ? 'name-error' : undefined} placeholder="Tu nombre" />{nameError && <span className="field-error" id="name-error">{nameError}</span>}</label>
          <label>Correo electrónico<input type="email" value={email} onChange={(event) => setEmail(event.target.value)} aria-invalid={Boolean(emailError)} aria-describedby={emailError ? 'email-error' : undefined} placeholder="nombre@dominio.com" />{emailError && <span className="field-error" id="email-error">{emailError}</span>}</label>
          <label>Teléfono <span>(opcional)</span><input type="tel" value={phone} onChange={(event) => setPhone(event.target.value)} placeholder="+591 ..." /></label>
          <label>Ciudad <span>(opcional)</span><input value={city} onChange={(event) => setCity(event.target.value)} placeholder="La Paz, Santa Cruz..." /></label>
          <label>Fecha preferida <span>(opcional)</span><input type="date" value={preferredDate} onChange={(event) => setPreferredDate(event.target.value)} /></label>
          <label>Modelo de interés<input value={car.name} readOnly /></label>
        </div>
        <div className="reservation-form__actions">
          <button type="submit" className="button button-dark">Preparar solicitud</button>
          {requestUrl && <a className="button button-outline" href={requestUrl}>Abrir borrador de correo ↗</a>}
          {requestUrl && <span className="copy-status" role="status">Borrador listo para {TEST_DRIVE_EMAIL}; revisa el contenido antes de enviarlo.</span>}
        </div>
      </form>
    </section>
  )
}
