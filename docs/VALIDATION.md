# VoltLab · Validación de v1.0.0

**15 de diciembre de 2026 · Rama `release/v1.0.0` · Código evaluado `29e9894`**

La compilación y el análisis estático finalizaron sin errores. De los ocho [criterios de aceptación](SPEC.md#criterios-de-aceptación), cinco se cumplieron, dos no se cumplieron y uno se verificó parcialmente. La aceptación completa requiere habilitar los parámetros editables del simulador y repetir CA-05 a CA-07.

## Entorno y procedimiento

Se ejecutaron `npm run build` y `npm run lint` con Node.js 24.15.0, Vite 8.4.3 y Oxlint en Windows. Vite transformó 23 módulos. Se sirvió la compilación con la API de vista previa de Vite y se probaron los tres componentes juntos en Chrome 159 con Playwright Core y un perfil temporal. La automatización fue externa al proyecto. El repositorio no incluye un script `npm test` ni la instalación de Vitest prevista en PLAN.

Para repetir las pruebas, ejecutar `npm run build` y `npm run preview`, abrir la URL local y usar un perfil de prueba limpio. Los importes de la tabla están en USD.

## Criterios de aceptación

| ID | Prueba | Resultado observado | Estado |
| --- | --- | --- | --- |
| CA-01 | Abrir el catálogo y comparar las tarjetas con SPEC. | City muestra 30 000, 400 km y 7,5 s. Tour muestra 38 000, 360 km y 6,8 s. También aparece Terra con 44 000, 340 km y 8,2 s. | Cumple |
| CA-02 | Personalizar City a 1000 km/mes y seleccionar Tour con Enter. | Tour muestra descripción, 60 kWh, blanco, rines de 18 pulgadas y ningún extra. Se obtienen 38 000, 360 km y 6,8 s. Se conservan los 1000 km. | Cumple |
| CA-03 | Elegir azul y ambos extras, luego quitar el techo. | El desglose mantiene solo el azul como color y el audio como extra. | Cumple |
| CA-04 | En City elegir azul, batería extendida, rines de 20 pulgadas y ambos extras. Quitar el techo. | Configurador y cotización pasan de 38 000, 470 km y 7,2 s a 37 200, 480 km y 7,1 s sin confirmar el cambio. | Cumple |
| CA-05 | Intentar configurar 1000 km, 10 km/L, 1,50 USD/L y 0,20 USD/kWh. Probar tarifas de 1 y 1,20. | Solo se editan los km. Con los valores fijos de 12 km/L, 1,20 USD/L y 0,20 USD/kWh, City muestra 840 USD anuales. No se pueden reproducir los 120 mensuales y 1440 anuales de SPEC, el empate ni el sobrecosto. | No cumple |
| CA-06 | Intentar introducir vacío, texto, cero y negativos en los cuatro campos del simulador. | El deslizador limita los km a 200–3000 y faltan tres entradas editables. No se pueden comprobar los mensajes por campo ni el bloqueo de guardado requerido. No se inyectaron IDs inválidos. | No cumple |
| CA-07 | Guardar City base con 1000 km y las tarifas disponibles. Cambiar a azul y volver a guardar. | La copia conserva 30 000 mientras la vista previa muestra 30 600. El segundo guardado actualiza la misma clave con fecha, color azul y desglose. Faltó repetirlo con los parámetros exactos de CA-05. | Parcial |
| CA-08 | Recargar tras guardar y simular errores de lectura y escritura. | Reaparece el resumen de 30 600. Los errores producen avisos y se conserva la copia anterior ante escritura fallida. El catálogo sigue operativo. | Cumple |

## Pruebas complementarias

| Escenario | Pasos y evidencia | Estado |
| --- | --- | --- |
| Cambio de modelo | Aumentar el recorrido con la flecha derecha y pasar de Tour a Terra. Se mantienen 1100 km/mes. | Cumple |
| Reserva vacía | Enviar sin nombre ni correo. Se muestran dos mensajes de error. | Cumple |
| Correo inválido | Escribir Ana y `bad`. Permanece el error de correo. Al corregir a `ana@example.com` aparece la confirmación sin enviar datos. | Cumple |
| Persistencia | Inspeccionar `voltlab.quote.v1` tras guardar. Contiene versión 1, fecha, modelo, opciones, totales, recorrido, ahorro anual y CO₂. No incluye nombre ni correo. | Cumple |
| Datos dañados | Probar por separado `{` y `{"version":2}` como valor de la clave y recargar. En ambos casos aparece un aviso y se puede elegir Tour. | Cumple |
| Lectura denegada | Simular una excepción de `Storage.prototype.getItem` al cargar. Aparece el aviso de lectura y se puede elegir Tour. | Cumple |
| Escritura fallida | Tras recuperar la copia azul, simular una excepción de `Storage.prototype.setItem` e intentar guardar City blanco. Se mantiene el resumen de 30 600 y aparece un aviso de fallo. | Cumple |
| Ancho de página | Comparar el ancho del documento con el de la ventana a 360 y 1280 px. Coinciden en ambos casos, sin desbordamiento horizontal de la página. | Cumple |

La validación de la reserva cubre nombre y correo. CA-06 se refiere a las entradas del simulador y requiere pruebas independientes.
