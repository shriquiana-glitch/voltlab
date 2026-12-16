const branches = [
  { name: 'Showroom Zona Sur', address: 'Av. Costanera, zona Sur · La Paz' },
  { name: 'Showroom Centro', address: 'Av. Mariscal Santa Cruz · La Paz' },
  { name: 'Punto de Carga Norte', address: 'Av. Ballivián, zona Norte · La Paz' },
]
const currentYear = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="corporate-footer">
      <div className="footer-main">
        <div className="footer-about">
          <a className="brand" href="#top" aria-label="VoltLab EV, volver al inicio"><span className="brand-mark">V</span><span>volt<span className="brand-light">lab</span><small className="brand-ev"> EV</small></span></a>
          <p>Movilidad eléctrica pensada para cada camino. Descubre tu próximo Volt y avanza con más energía, tecnología y libertad.</p>
          <span className="footer-demo-note">Ubicaciones y teléfonos de referencia para esta demostración.</span>
        </div>

        <nav className="footer-links" aria-label="Enlaces rápidos">
          <h2>Explora VoltLab</h2>
          <a href="#catalog">Catálogo</a>
          <a href="#configuration">Configurador</a>
          <a href="#quote">Ahorro y financiamiento</a>
        </nav>

        <div className="footer-contact">
          <h2>Hablemos</h2>
          <a href="tel:+59120000000">Teléfono: +591 2 000 0000</a>
          <a href="https://wa.me/59170000000" target="_blank" rel="noreferrer">WhatsApp comercial: +591 700 00000</a>
          <a href="mailto:ventas@voltlab-ev.com">ventas@voltlab-ev.com</a>
          <p>Lunes a sábado<br />9:00–19:00</p>
        </div>

        <div className="footer-showrooms">
          <h2>Encuéntranos</h2>
          {branches.map((branch) => <div className="showroom-address" key={branch.name}><strong>{branch.name}</strong><span>{branch.address}</span></div>)}
        </div>
      </div>

      <div className="footer-bottom">
        <a className="footer-brand-mini" href="#top">VoltLab EV</a>
        <p>Diseño, producto y desarrollo · Equipo VoltLab</p>
        <span>© {currentYear} VOLTLAB · DATOS DE DEMOSTRACIÓN</span>
      </div>
    </footer>
  )
}
