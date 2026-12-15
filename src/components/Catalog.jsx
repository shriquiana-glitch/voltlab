import styles from './Catalog.module.css'

const usd = new Intl.NumberFormat('es-BO', {
  style: 'currency',
  currency: 'USD',
  currencyDisplay: 'code',
})

const profiles = {
  gt: 'M10 47 L54 27 Q95 8 143 29 L178 46 L218 54 Q230 58 230 74 H10 Z',
  pickup: 'M9 39 H87 L90 16 H143 L177 41 L227 46 V74 H9 Z',
  city: 'M36 61 L42 33 Q44 26 51 26 L111 26 Q127 26 158 50 L186 56 Q198 59 198 74 H36 Z',
  tour: 'M12 54 L47 48 Q104 12 163 47 L211 55 Q229 58 229 74 H13 Z',
  terra: 'M15 51 L24 22 Q27 18 38 18 H132 Q144 18 176 43 L216 49 Q225 51 225 74 H15 Z',
}

function CarProfile({ id }) {
  const compact = id === 'city'
  return (
    <svg className={styles.profile} viewBox="0 0 240 100" aria-hidden="true">
      <path d="M6 89H234" stroke="currentColor" opacity=".35" />
      <path d={profiles[id] ?? profiles.tour} stroke="currentColor" strokeWidth="2"
        fill="currentColor" fillOpacity=".12" />
      <path d={compact ? 'M40 51H157 M99 27V51' : id === 'pickup' ? 'M88 17V71 M89 41H177 M123 17V41' : 'M46 48H166 M105 32V48'}
        stroke="currentColor" opacity=".7" />
      <path d={compact ? 'M182 61H194' : 'M207 57H220'} stroke="currentColor" strokeWidth="3" />
      {(compact ? [68, 165] : [54, 186]).map(x => (
        <g key={x} stroke="currentColor">
          <circle cx={x} cy="74" r="15" fill="#09111b" strokeWidth="2" />
          <circle cx={x} cy="74" r="8" fill="currentColor" fillOpacity=".2" />
        </g>
      ))}
    </svg>
  )
}

export default function Catalog({ cars, selectedCarId, onSelectCar }) {
  return (
    <section className={styles.catalog} aria-label="Modelos eléctricos">
      {cars.map(car => {
        const selected = selectedCarId === car.id
        return (
          <button
            key={car.id}
            type="button"
            className={styles.card}
            aria-pressed={selected}
            onClick={() => onSelectCar(car.id)}
          >
            <span className={styles.category}>{car.category}</span>
            <strong className={styles.name}>{car.name}</strong>
            <CarProfile id={car.id} />
            <span className={styles.tagline}>{car.tagline}</span>
            <span className={styles.specs}>
              <span>Autonomía<strong>{car.baseRangeKm} km</strong></span>
              <span>0–100 km/h<strong>{car.baseZeroToHundred.toFixed(1).replace('.', ',')} s</strong></span>
              <span>Batería<strong>{car.batteries[0].capacityKwh} kWh</strong></span>
            </span>
            <span className={styles.price}>Desde <strong>{usd.format(car.basePrice)}</strong></span>
            <span className={styles.action}>
              {selected ? '✓ Seleccionado' : 'Seleccionar modelo'}
            </span>
          </button>
        )
      })}
    </section>
  )
}
