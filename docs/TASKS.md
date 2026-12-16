# VoltLab · Tareas y pruebas

## Pruebas de v1.1.0

Los identificadores enlazan cada tarea con los resultados del [informe de validación](VALIDATION.md#pruebas-funcionales). Estos estados corresponden a las pruebas de la versión 1.1.0.

| ID | Componente | Tarea de prueba | Verificación | Estado |
| --- | --- | --- | --- | --- |
| SVG-01 y SVG-02 | CarPreviewSvg y Configurator | Comparar siluetas, alternar ángulos y modificar el acabado. | Diez trazados distintos con etiquetas correctas y color conservado al cambiar rines. | Completado |
| INT-01 | Configurator y SavingsAndQuote | Personalizar Cargo, guardar, restablecer y recargar. | El precio coincide en ambos componentes y se conserva la copia con el interior elegido. | Completado |
| CMP-01 a CMP-03 | ModelComparator y App | Comparar dos y tres autos, revisar destacados, elegir uno y cerrar con Escape. | Siete filas correctas, empates visibles y vehículo elegido en la cotización. | Completado |
| FIN-01 a FIN-03 | SavingsAndQuote | Verificar enganche, plazo y actualización al personalizar. | La cuota inicial, las ocho combinaciones límite y el recálculo coinciden con los valores de control. | Completado |
| TD-01 y TD-02 | SavingsAndQuote | Probar datos inválidos, confirmar un Test Drive simulado y recargar. | Errores por campo y comprobante temporal con modalidad, sede, fecha y código. | Completado |
| PIE-01 y PIE-02 | Footer | Inspeccionar contactos, horarios y sedes. Recorrer los enlaces internos. | Destinos de contacto correctos y navegación a las cuatro secciones. | Completado |

## Tareas del MVP

El estado refleja el cierre de la planificación de v1.0.0. Consulta los resultados y las diferencias con SPEC en el [informe de validación](VALIDATION.md).

**Tú** corresponde a Anabella y **Miros** a Miroslava. Cada integrante tiene cuatro tareas y diez puntos de esfuerzo estimado. Los puntos expresan complejidad relativa. Las dependencias indican qué debe estar listo para verificar cada entrega. Se puede avanzar con datos de prueba que respeten los contratos del [plan](PLAN.md).

| ID | Responsable | Puntos | Componente | Tarea | Dependencias | Estado | Criterio de verificación |
| --- | --- | ---: | --- | --- | --- | --- | --- |
| AN-01 | Anita | 2 | cars.js | Definir los modelos, sus descripciones y valores base. | Ninguna | Completado | CA-01 y CA-02. Ambos IDs son únicos y los valores coinciden con SPEC. |
| AN-02 | Anita | 2 | package.json y Vite | Preparar Vitest, jsdom y Testing Library con una prueba de datos. | AN-01 | Completado | CA-01. `npm test` ejecuta y aprueba la prueba de los dos modelos. |
| AN-03 | Anita | 3 | Catalog.jsx | Construir tarjetas y ficha accesibles, con selección controlada. | AN-01, AN-02 | Completado | CA-01 y CA-02. El teclado permite elegir Tour y el callback recibe `tour`. La ficha refleja el ID recibido. |
| AN-04 | Anita | 3 | App.jsx e index.css | Integrar los tres bloques y verificar el flujo adaptable con el equipo. | AN-03, TU-04, MI-04 | Completado | CA-01 a CA-08. Registrar resultados a ambos anchos y comprobar que pruebas, lint y build pasan. |
| TU-01 | Tú | 2 | cars.js | Definir opciones, ajustes y configuración predeterminada. | AN-01 | Completado | CA-03. Los cuatro grupos coinciden con SPEC y la selección inicial tiene cero recargos. |
| TU-02 | Tú | 3 | cars.js | Implementar y probar `calculateSpecs` y su desglose. | TU-01, AN-02 | Completado | CA-04 y CA-06. Probar las 64 combinaciones válidas y rechazar IDs desconocidos y extras repetidos. |
| TU-03 | Tú | 3 | Configurator.jsx | Crear controles de selección y resumen en vivo con pruebas de interacción. | TU-02 | Completado | CA-03 y CA-04. Cada cambio emite una configuración nueva. Quitar techo reproduce 37200 USD, 480 km y 7,1 s. |
| TU-04 | Tú | 2 | App.jsx | Conectar catálogo y configurador al estado compartido y derivar prestaciones. | AN-03, TU-03 | Completado | CA-02 y CA-04. Cambiar de modelo restablece opciones. Elegir el mismo conserva la selección. |
| MI-01 | Miros | 2 | SavingsAndQuote.jsx | Implementar los cuatro campos, conversión y validación accesible. | Ninguna | Completado | CA-06. Cada entrada inválida tiene mensaje asociado e impide guardar. Corregirla elimina el error. |
| MI-02 | Miros | 3 | SavingsAndQuote.jsx | Implementar y probar los costos mensuales y anuales con prestaciones de prueba. | MI-01, AN-02 | Completado | CA-05 y CA-06. Reproducir ahorro, empate y sobrecosto sin mostrar valores no finitos. |
| MI-03 | Miros | 3 | SavingsAndQuote.jsx | Crear la vista previa y guardar o recuperar la copia versionada. | MI-02, TU-02 | Completado | CA-07 y CA-08. Guardar dos veces sustituye la copia. Recargar conserva la última y editar no la modifica. |
| MI-04 | Miros | 2 | SavingsAndQuote.jsx | Probar errores de almacenamiento y cambios de props sin perder las entradas. | MI-03 | Completado | CA-02, CA-05 y CA-08. Al cambiar prestaciones se recalculan los gastos. JSON inválido, versión desconocida y acceso denegado producen avisos recuperables. |

## Coordinación

- Anita entrega los modelos antes de que Anabella amplíe `cars.js`. Anabella entrega la selección controlada antes de que Anita complete la integración de `App.jsx`.
- Miros puede iniciar el formulario con las firmas de PLAN y comprobar después los resultados con el cálculo real de Anabella.
- Para cerrar una tarea, adjuntar la prueba o evidencia reproducible del [criterio de aceptación](SPEC.md#criterios-de-aceptación) correspondiente. Si cambia una regla, actualizar primero SPEC, después los contratos y finalmente las tareas y pruebas afectadas.
