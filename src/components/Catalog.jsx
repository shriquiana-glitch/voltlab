import { useState } from 'react'
import styles from './Catalog.module.css'

const usd = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 0,
})

function formatAcceleration(value) {
  return Number.isFinite(value) && value >= 0 ? `${value.toFixed(1).replace('.', ',')} s` : 'Consultar'
}

export default function Catalog({ cars, selectedCarId, onSelectCar }) {
  const [failedPhotos, setFailedPhotos] = useState({})

  return (
    <div className={styles.catalog} aria-label="Catálogo de modelos BYD">
      {cars.map((car) => {
        const selected = selectedCarId === car.id
        const cover = car.photos?.[0]
        const photoIsAvailable = cover && !failedPhotos[cover.src]

        return (
          <article className={styles.card} key={car.id}>
            <button
              type="button"
              className={styles.select}
              aria-pressed={selected}
              aria-label={`Seleccionar ${car.name}`}
              onClick={() => onSelectCar(car.id)}
            >
              <span className={styles.cardHeading}>
                <span className={styles.category}>{car.category}</span>
                <span className={styles.index}>BYD / {String(cars.indexOf(car) + 1).padStart(2, '0')}</span>
              </span>
              <strong className={styles.name}>{car.name}</strong>
              {photoIsAvailable ? (
                <img className={styles.photo} src={cover.src} alt="" loading="lazy" onError={() => setFailedPhotos((current) => ({ ...current, [cover.src]: true }))} />
              ) : (
                <span className={styles.photoFallback}>Fotografía temporalmente no disponible</span>
              )}
              <span className={styles.tagline}>{car.tagline}</span>
              <span className={styles.specs}>
                <span>Autonomía eléctrica<strong>{car.baseRangeKm} km</strong><small>NEDC · referencia</small></span>
                <span>0–100 km/h<strong>{formatAcceleration(car.baseZeroToHundred)}</strong></span>
                <span>Potencia<strong>{Number.isFinite(car.powerHp) ? `${car.powerHp} HP` : 'Consultar'}</strong><small>Versión base</small></span>
              </span>
              <span className={styles.priceLabel}>Precio de referencia simulado</span>
              <span className={styles.price}>{usd.format(car.basePrice)}</span>
              <span className={styles.action}>{selected ? 'Modelo seleccionado' : 'Configurar este modelo'} <span aria-hidden="true">→</span></span>
            </button>
            <div className={styles.meta}>
              {cover && <span className={styles.photoCredit}>Foto: <a href={cover.sourceUrl} target="_blank" rel="noreferrer">{cover.author}</a> · <a href={cover.licenseUrl} target="_blank" rel="noreferrer">{cover.license}</a></span>}
              <a href={car.specSource} target="_blank" rel="noreferrer">{car.specSourceLabel} ↗</a>
            </div>
          </article>
        )
      })}
    </div>
  )
}
