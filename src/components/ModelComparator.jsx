import { useEffect, useRef, useState } from 'react'

const priceFormat = new Intl.NumberFormat('es-BO', {
  style: 'currency',
  currency: 'USD',
  currencyDisplay: 'code',
  maximumFractionDigits: 0,
})

const accelerationFormat = new Intl.NumberFormat('es-BO', {
  minimumFractionDigits: 1,
  maximumFractionDigits: 1,
})

const integerFormat = new Intl.NumberFormat('es-BO', { maximumFractionDigits: 0 })
const tractionScore = { Delantera: 1, Trasera: 2, Integral: 3 }

function maximumRange(car) {
  if (!Number.isFinite(car.baseRangeKm)) return null

  const batteryGain = Math.max(0, ...(car.batteries ?? []).map((battery) => (
    Number.isFinite(battery.extraRangeKm) ? battery.extraRangeKm : 0
  )))
  const wheelGain = Math.max(0, ...(car.wheels ?? []).map((wheel) => (
    Number.isFinite(wheel.rangeDeltaKm) ? wheel.rangeDeltaKm : 0
  )))
  return car.baseRangeKm + batteryGain + wheelGain
}

function fastestAcceleration(car) {
  if (!Number.isFinite(car.baseZeroToHundred)) return null
  const adjustments = (car.batteries ?? []).map((battery) => (
    Number.isFinite(battery.accelerationDelta) ? battery.accelerationDelta : 0
  ))
  return Math.max(0, car.baseZeroToHundred + Math.min(0, ...adjustments))
}

function maximumPower(car) {
  if (!Number.isFinite(car.powerHp)) return null
  const additions = (car.batteries ?? []).map((battery) => (
    Number.isFinite(battery.powerDeltaHp) ? battery.powerDeltaHp : 0
  ))
  return car.powerHp + Math.max(0, ...additions)
}

const comparisonRows = [
  {
    id: 'price',
    label: 'Precio base',
    direction: 'min',
    value: (car) => car.basePrice,
    format: (value) => Number.isFinite(value) ? priceFormat.format(value) : 'No disponible',
  },
  {
    id: 'range',
    label: 'Autonomía eléctrica máxima',
    direction: 'max',
    value: maximumRange,
    format: (value) => Number.isFinite(value) ? `${integerFormat.format(value)} km` : 'No disponible',
  },
  {
    id: 'acceleration',
    label: '0–100 km/h',
    direction: 'min',
    value: fastestAcceleration,
    format: (value) => Number.isFinite(value) ? `${accelerationFormat.format(value)} s` : 'No disponible',
  },
  {
    id: 'power',
    label: 'Potencia',
    direction: 'max',
    value: maximumPower,
    format: (value) => Number.isFinite(value) ? `${integerFormat.format(value)} HP` : 'No disponible',
  },
  {
    id: 'traction',
    label: 'Tracción',
    direction: 'max',
    score: (value) => tractionScore[value] ?? 0,
    value: (car) => car.maxDrivetrain ?? car.drivetrain,
    format: (value) => value ? `${value} (${value === 'Integral' ? 'AWD' : value === 'Trasera' ? 'RWD' : 'FWD'})` : 'No disponible',
  },
  {
    id: 'charge',
    label: 'Carga rápida DC (minutos)',
    direction: 'min',
    value: (car) => car.fastChargeMinutes,
    format: (value) => Number.isFinite(value) ? `${integerFormat.format(value)} min` : 'No disponible',
  },
  {
    id: 'warranty',
    label: 'Garantía de batería',
    direction: 'max',
    value: (car) => car.warrantyYears,
    format: (value) => Number.isFinite(value) ? `${integerFormat.format(value)} años` : 'No disponible',
  },
]

function initialSelection(cars, selectedCarId) {
  const ids = cars.map((car) => car.id)
  const start = ids.includes(selectedCarId) ? [selectedCarId] : []
  return [...new Set([...start, ...ids])].slice(0, 2)
}

export default function ModelComparator({ cars, selectedCarId, onClose, onConfigureCar }) {
  const dialogRef = useRef(null)
  const [selectedIds, setSelectedIds] = useState(() => initialSelection(cars, selectedCarId))
  const selectedCars = cars.filter((car) => selectedIds.includes(car.id))

  useEffect(() => {
    const dialog = dialogRef.current
    if (dialog && !dialog.open) dialog.showModal()

    return () => {
      if (dialog?.open) dialog.close()
    }
  }, [])

  function toggleModel(modelId, checked) {
    setSelectedIds((current) => {
      if (checked) {
        return current.length < 3 && !current.includes(modelId) ? [...current, modelId] : current
      }
      return current.length > 2 ? current.filter((id) => id !== modelId) : current
    })
  }

  function getBestScore(row) {
    const scores = selectedCars
      .map((car) => row.value(car))
      .filter((value) => typeof value === 'number' ? Number.isFinite(value) : value != null)
      .map((value) => row.score ? row.score(value) : value)
    if (scores.length === 0) return null
    return row.direction === 'min' ? Math.min(...scores) : Math.max(...scores)
  }

  function isBest(row, value, bestScore) {
    if (bestScore == null || value == null) return false
    const score = row.score ? row.score(value) : value
    return score === bestScore
  }

  function handleBackdropClick(event) {
    if (event.target === dialogRef.current) onClose()
  }

  return (
    <dialog
      ref={dialogRef}
      className="model-comparator"
      aria-labelledby="model-comparator-title"
      onCancel={(event) => { event.preventDefault(); onClose() }}
      onClick={handleBackdropClick}
    >
      <section className="model-comparator__panel">
        <header className="model-comparator__header">
          <div>
            <p className="eyebrow">COMPARA TU PRÓXIMO VOLT</p>
            <h2 id="model-comparator-title">Comparar modelos</h2>
          <p className="model-comparator__intro">Elige dos o tres modelos BYD de la gama boliviana para ver sus especificaciones lado a lado.</p>
          </div>
          <button type="button" className="model-comparator__close" aria-label="Cerrar comparación" onClick={onClose} autoFocus>×</button>
        </header>

        <fieldset className="model-comparator__picker">
          <legend>Modelos incluidos <span>{selectedCars.length} de 3</span></legend>
          <div className="model-comparator__choices">
            {cars.map((car) => {
              const checked = selectedIds.includes(car.id)
              const disabled = checked ? selectedIds.length <= 2 : selectedIds.length >= 3
              return (
                <label className={`model-comparator__choice${checked ? ' is-selected' : ''}`} key={car.id}>
                  <input
                    type="checkbox"
                    checked={checked}
                    disabled={disabled}
                    onChange={(event) => toggleModel(car.id, event.target.checked)}
                  />
                  <span><strong>{car.name}</strong><small>{car.category}</small></span>
                </label>
              )
            })}
          </div>
          <p className="model-comparator__selection-hint">Mantén al menos dos modelos seleccionados. Puedes incluir hasta tres.</p>
        </fieldset>

        <div className="model-comparator__table-wrap" role="region" aria-label="Tabla comparativa de modelos" tabIndex="0">
          <table className="model-comparator__table">
            <thead>
              <tr>
                <th scope="col">Especificación</th>
                {selectedCars.map((car) => (
                  <th scope="col" key={car.id}>
                    <span className="model-comparator__car-name">{car.name}</span>
                    <button type="button" className="button button-primary model-comparator__configure" onClick={() => onConfigureCar(car.id)}>
                      Configurar este
                    </button>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {comparisonRows.map((row) => {
                const bestScore = getBestScore(row)
                return (
                  <tr key={row.id}>
                    <th scope="row">{row.label}</th>
                    {selectedCars.map((car) => {
                      const value = row.value(car)
                      const best = isBest(row, value, bestScore)
                      return (
                        <td className={best ? 'is-best' : undefined} key={car.id}>
                          <span>{row.format(value)}</span>
                          {best && <small>Mejor valor</small>}
                        </td>
                      )
                    })}
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>

        <p className="model-comparator__note">
          Los precios son simulados. Las fichas técnicas corresponden a versiones y ciclos indicados por cada fuente y pueden variar por mercado.
          Potencia, autonomía y aceleración muestran la versión más capaz cuando hay varias. La garantía indicada corresponde a la batería BYD (8 años/150.000 km); la unidad motriz tiene otra cobertura.
          En tracción se destaca la integral. Consulta la versión boliviana antes de decidir.
        </p>
      </section>
    </dialog>
  )
}
