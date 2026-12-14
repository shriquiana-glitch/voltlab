# VoltLab · Plan técnico

La [especificación](SPEC.md) define las reglas y los resultados esperados. Este plan fija los contratos que permiten implementar en paralelo las [tareas](TASKS.md). Describe el MVP por construir.

## Estructura objetivo

Árbol de fuentes y documentación. Se omiten dependencias, salida de compilación, archivos de configuración y recursos de ejemplo de Vite.

```text
voltlab-ev/
├── docs/
│   ├── SPEC.md
│   ├── PLAN.md
│   └── TASKS.md
├── index.html
├── package.json
├── package-lock.json
└── src/
    ├── data/
    │   └── cars.js
    ├── components/
    │   ├── Catalog.jsx
    │   ├── Configurator.jsx
    │   └── SavingsAndQuote.jsx
    ├── App.jsx
    ├── App.css
    ├── index.css
    └── main.jsx
```

## Arquitectura y estado

Vite carga `index.html` y `main.jsx` monta `App`. La vista única contiene catálogo y ficha, configurador y simulador con cotización. Los componentes usan exportación por defecto. El módulo de datos usa exportaciones nombradas. No se necesita enrutador, almacén global ni backend.

1. `cars.js` exporta `cars`, `options`, `defaultConfig` y la función pura `calculateSpecs(car, config)`. Los datos reproducen las tablas de SPEC. La función valida los IDs y calcula desde la base sin modificar los argumentos. Acumula los tiempos en décimas enteras.
2. `App` mantiene `selectedCarId` y `config` con `useState`. Empieza con `cars[0].id` y una copia de `defaultConfig`. Al seleccionar otro ID válido cambia el modelo y reinicia la configuración. Seleccionar el mismo ID conserva la edición.
3. En cada render, `App` busca `car` por ID y deriva `specs` con `calculateSpecs`. Distribuye el mismo resultado al configurador y al simulador. Un resultado `null` activa un aviso y permite corregir opciones. Nunca se guarda un total como estado editable.
4. `SavingsAndQuote` mantiene las cuatro entradas como cadenas inicialmente vacías, la copia guardada y el aviso de almacenamiento. Se monta sin una `key` asociada al modelo para conservar las entradas. Deriva validación, simulación y vista previa durante el render.
5. `App.css` contiene la distribución y estilos de los tres bloques. `index.css` define tipografía, colores, foco y estilos globales.

## Contratos de datos

Estas firmas documentan objetos JavaScript. Las unidades forman parte de los nombres. Todos los importes se expresan en USD.

```ts
type Car = {
  id: string, name: string, description: string,
  basePriceUsd: number, baseRangeKm: number, baseZeroTo100Sec: number
}
type Config = {
  battery: 'standard' | 'extended', color: 'white' | 'blue',
  wheels: '18' | '20', extras: ('roof' | 'audio')[]
}
type Option = {
  id: string, label: string, priceDeltaUsd: number,
  rangeDeltaKm: number, timeDeltaSec: number
}
type Options = {
  battery: (Option & { capacityKWh: number })[],
  color: Option[], wheels: Option[], extras: Option[]
}
type Specs = {
  priceUsd: number, rangeKm: number, zeroTo100Sec: number,
  capacityKWh: number, breakdown: { label: string, amountUsd: number }[]
}
type Inputs = {
  monthlyKm: number, kmPerLiter: number,
  gasUsdPerLiter: number, electricityUsdPerKWh: number
}
type Costs = { gasUsd: number, electricityUsd: number, savingsUsd: number }
type Quote = {
  version: 1, savedAt: string, car: Car, config: Config,
  specs: Specs, inputs: Inputs, monthly: Costs, annual: Costs
}
```

`defaultConfig` vale `{ battery: 'standard', color: 'white', wheels: '18', extras: [] }`. El desglose incluye la base y una línea por opción seleccionada, incluso si cuesta cero. La suma coincide con `priceUsd`. `savingsUsd` conserva su signo.

## Props exactas

Todas las props enumeradas son obligatorias. Los componentes hijos reciben valores de solo lectura.

| Componente | Props y tipos | Responsabilidad |
| --- | --- | --- |
| `App` | Ninguna | Importar datos, coordinar selección y calcular prestaciones. |
| `Catalog` | `cars: Car[]`, `selectedCarId: string`, `onSelectCar: (id: string) => void` | Renderizar tarjetas y ficha base. Emitir el ID al seleccionar. |
| `Configurator` | `car: Car`, `options: Options`, `config: Config`, `specs: Specs \| null`, `onConfigChange: (next: Config) => void` | Emitir una configuración completa nueva por cambio, mostrar desglose y prestaciones o error. |
| `SavingsAndQuote` | `car: Car`, `config: Config`, `specs: Specs \| null` | Validar entradas, calcular costos, mostrar vista previa y administrar la copia local. |

## Persistencia y errores

- Usar la clave `voltlab.quote.v1`. En el inicializador de estado leer con `getItem` dentro de `try/catch`. Ausencia de la clave significa que todavía no se guardó nada.
- Analizar JSON y comprobar versión, estructura, fecha ISO, números finitos e IDs válidos antes de mostrar la copia. Ante un error, avisar y mantener la edición disponible. No escribir al montar ni al editar.
- Validar las cadenas antes de convertirlas a números. Usar las fórmulas de SPEC solo con entradas válidas y prestaciones disponibles. Asociar cada mensaje al campo con `aria-describedby`.
- Al pulsar Guardar, construir `Quote` con `savedAt` en ISO UTC. Serializar y ejecutar `setItem` dentro de `try/catch`. Actualizar la copia en memoria desde el JSON únicamente tras el éxito. Ante un fallo, mantener la anterior y avisar mediante una región de estado accesible.

## Estrategia de pruebas

| Nivel | Procedimiento | Cobertura |
| --- | --- | --- |
| Funciones puras | Con Vitest, recorrer las 64 configuraciones de ambos modelos en total. Verificar sumas, reversibilidad, entradas inmutables, IDs inválidos y extras duplicados. Probar ahorro positivo, cero, negativo y redondeo al final. | CA-03 a CA-06 |
| Componentes | Con Testing Library y jsdom, activar controles por nombre accesible, comprobar los argumentos de cada callback y el reinicio al cambiar de modelo. | CA-01 a CA-04 |
| Integración | Montar App, modificar rines y confirmar que cambia el costo eléctrico. Simular entradas inválidas, guardar dos veces, desmontar y volver a montar. Probar JSON corrupto, versión inválida y excepciones de lectura y escritura. | CA-05 a CA-08 |
| Manual | Con `npm run dev`, recorrer los ocho escenarios de SPEC a 360 y 1280 px, usando teclado. Comprobar foco, mensajes, persistencia tras recarga y ausencia de solicitudes a APIs de negocio. | CA-01 a CA-08 y requisitos no funcionales |

La plantilla trae Oxlint y Vite. La tarea AN-02 incorporará Vitest, jsdom, Testing Library y el script `test` con `vitest run`. Colocar pruebas junto al módulo con sufijo `.test.js` o `.test.jsx`. Para integrar, exigir `npm test`, `npm run lint` y `npm run build` exitosos y registrar evidencia de los escenarios manuales en la revisión.
