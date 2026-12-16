# VoltLab

VoltLab es una concesionaria virtual de autos eléctricos. Permite comparar dos o tres modelos entre Volt City, Volt Tour, Volt Terra, Volt Apex GT y Volt Cargo, personalizar el equipamiento, simular cuotas y guardar una cotización en el navegador. Los precios en USD y las prestaciones son datos ficticios de demostración.
**Demo en vivo:** [https://voltlab-lemon.vercel.app/](https://voltlab-lemon.vercel.app/)

## Ejecución local

Se necesitan Node.js y npm. Esta versión se comprobó con Node.js 24.15.0. Desde la raíz del proyecto, ejecuta los siguientes comandos.

```sh
npm install
npm run dev
```

Abre la dirección que Vite muestre en la terminal, normalmente http://localhost:5173. No necesitas base de datos, claves ni backend.

| Comando | Uso |
| --- | --- |
| `npm run lint` | Analiza el código con Oxlint. |
| `npm run build` | Genera los archivos de producción en `dist/`. |
| `npm run preview` | Sirve localmente la última compilación. |

## Cómo probar VoltLab

1. Selecciona un modelo. Al cambiar de auto se restablece el equipamiento base y se conservan los kilómetros mensuales.
2. Alterna entre las dos vistas y elige color, batería, rines, interior y extras. Compara el precio, la autonomía y el tiempo de 0 a 100 km/h antes y después de cada cambio.
3. Ajusta el recorrido entre 200 y 3000 km mensuales. El simulador estima el ahorro anual con valores fijos de 12 km/L, 1,20 USD/L de gasolina y 0,20 USD/kWh de electricidad.
4. Pulsa **Guardar cotización**. Cada guardado reemplaza la copia anterior en `localStorage` bajo la clave `voltlab.quote.v1`. **Recuperar** consulta el resumen sin cambiar las opciones actuales. Usa el mismo navegador y la misma dirección, incluido el puerto.

El formulario de Test Drive valida nombre, correo, modalidad, sucursal y fecha. El comprobante es una simulación local que desaparece al recargar. La aplicación no envía solicitudes ni incluye esos datos en la cotización.

## Equipo

| Integrante | Responsabilidad |
| --- | --- |
| Anita | Datos de modelos, catálogo y selección de vehículo. |
| Miros | Simulador de ahorro, cotización, persistencia y validación. |
| Anabella | Configurador de opciones y cálculo de precio y prestaciones. |

## Arquitectura

React permite compartir el modelo y la configuración desde `App` mediante props. Así los cambios de selección actualizan el configurador y la cotización en el mismo render. El simulador conserva su propio estado de uso y guardado. Vite ofrece actualización rápida durante el desarrollo y genera archivos estáticos para publicar la aplicación sin backend.

```text
voltlab-ev/
├── docs/
│   ├── SPEC.md
│   ├── PLAN.md
│   ├── TASKS.md
│   └── VALIDATION.md
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── CarPreviewSvg.jsx
│   │   ├── Catalog.jsx
│   │   ├── Catalog.module.css
│   │   ├── Configurator.jsx
│   │   ├── Footer.jsx
│   │   ├── ModelComparator.jsx
│   │   └── SavingsAndQuote.jsx
│   ├── data/
│   │   └── cars.js
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
├── package-lock.json
└── vite.config.js
```

## Documentación SDD

La [especificación](docs/SPEC.md) fija los criterios de aceptación. El [plan](docs/PLAN.md) describe la arquitectura propuesta y las [tareas](docs/TASKS.md) distribuyen el trabajo. El [informe de validación](docs/VALIDATION.md) detalla las pruebas realizadas y las diferencias entre el alcance previsto y la versión 1.0.0.
