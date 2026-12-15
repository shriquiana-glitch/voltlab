# VoltLab · Especificación del MVP

**Objetivo.** Permitir que una persona compare autos eléctricos, configure uno, estime sus gastos de energía y conserve una cotización en el mismo navegador.

**Problema.** Al comparar versiones por separado, cuesta distinguir qué parte del precio corresponde al equipamiento y cómo cambian la autonomía y la aceleración. El precio de compra tampoco indica cuánto costará recorrer la distancia habitual.

**Usuarios objetivo.** Personas que evalúan su primer eléctrico y conductores que quieren comparar el gasto de su auto a gasolina con una configuración eléctrica concreta.

**Propuesta de valor.** Mostrar en una sola vista el efecto de cada elección sobre precio, prestaciones y gasto mensual, con supuestos visibles y un desglose que se pueda recuperar.

## Alcance

El MVP incluye catálogo local, ficha de modelo, personalización, simulación mensual y anual y una cotización local reemplazable. Todos los precios, prestaciones y consumos son **datos ficticios de demostración**. Se usa USD en toda la aplicación. Quedan fuera cuentas, backend, inventario en vivo, pagos, financiación, envío de cotizaciones y sincronización entre dispositivos.

## Requisitos funcionales

| ID | Comportamiento requerido |
| --- | --- |
| RF-01 | Mostrar una tarjeta por modelo con nombre, precio base, autonomía y tiempo de 0 a 100 km/h. |
| RF-02 | Abrir la ficha del modelo elegido con descripción, capacidad de batería y prestaciones. Al cambiar de modelo, restablecer sus opciones base y conservar las entradas del simulador. |
| RF-03 | Permitir una batería, un color, un tamaño de rines y cualquier subconjunto de extras, sin duplicados. |
| RF-04 | Actualizar el desglose del precio, la autonomía y el tiempo de aceleración al cambiar cualquier opción. |
| RF-05 | Comparar los costos de electricidad y gasolina según uso y tarifas editables. Mostrar costos y diferencia mensual y anual. |
| RF-06 | Validar las entradas y la configuración antes de calcular el ahorro o guardar. Explicar cómo corregir los errores. |
| RF-07 | Mostrar una vista previa y guardar explícitamente una cotización con fecha, modelo, opciones, importes por concepto, prestaciones, entradas y resultados del simulador. |
| RF-08 | Recuperar la última cotización al recargar, permitir consultarla sin alterar la edición actual y tolerar datos dañados o almacenamiento inaccesible. |

## Reglas de negocio

### Modelos de referencia

| ID | Modelo | Precio base (USD) | Batería (kWh) | Autonomía (km) | 0–100 km/h (s) |
| --- | --- | ---: | ---: | ---: | ---: |
| city | Volt City | 30000 | 60 | 400 | 7,5 |
| tour | Volt Tour | 38000 | 60 | 360 | 6,8 |

Ambos modelos admiten las mismas opciones. La configuración inicial incluye batería estándar de 60 kWh, blanco, rines de 18 pulgadas y ningún extra. Cada opción base aporta cero a todos los ajustes.

| Grupo | Opción e ID | Δ USD | Δ km | Δ segundos |
| --- | --- | ---: | ---: | ---: |
| Batería | Extendida de 75 kWh (`extended`) | +5000 | +100 | −0,6 |
| Color | Azul (`blue`) | +600 | 0 | 0 |
| Rines | 20 pulgadas (`20`) | +1200 | −20 | +0,2 |
| Extras | Techo panorámico (`roof`) | +800 | −10 | +0,1 |
| Extras | Audio prémium (`audio`) | +400 | 0 | 0 |

Cada resultado es el valor base del modelo más la suma de los ajustes activos en su columna. Un tiempo menor indica aceleración más rápida. Recalcular desde la base en cada cambio. La batería extendida sustituye la capacidad de 60 por 75 kWh. No aplicar impuestos, descuentos ni costos adicionales. Rechazar identificadores desconocidos o extras repetidos.

### Simulación y validación

Las cuatro entradas obligatorias son distancia mensual en km, rendimiento de gasolina en km/L, precio de gasolina en USD/L y tarifa eléctrica en USD/kWh. Aceptar decimales finitos mayores que cero. Rechazar campos vacíos, texto, cero, negativos y resultados no finitos. Ocultar resultados inválidos y bloquear el guardado hasta corregirlos.

- Electricidad mensual = km mensuales × capacidad seleccionada en kWh ÷ autonomía configurada en km × tarifa eléctrica.
- Gasolina mensual = km mensuales ÷ rendimiento en km/L × precio por litro.
- Ahorro mensual = gasolina mensual − electricidad mensual. Si es negativo, mostrar «Sobrecosto» y su magnitud. Si es cero, mostrar «Sin diferencia».
- Multiplicar cada resultado mensual por 12 para obtener el anual. Usar valores sin redondear hasta la presentación. Mostrar USD con dos decimales, km enteros y aceleración con una cifra decimal.

La estimación solo compara energía y combustible. La cotización se conserva como copia independiente hasta el siguiente guardado exitoso o hasta que el usuario borre los datos del sitio.

## Criterios de aceptación

Cada criterio verifica el requisito con el mismo número. Los escenarios parten de los datos de referencia.

| ID | Prueba y resultado esperado |
| --- | --- |
| CA-01 | Al abrir la aplicación aparecen City y Tour con los cuatro valores de sus tarjetas según la tabla de modelos. |
| CA-02 | Con City personalizado y 1000 km mensuales, elegir Tour muestra su descripción, 60 kWh, blanco, 18 pulgadas, ningún extra, 38000 USD, 360 km y 6,8 s. Se mantienen los 1000 km. |
| CA-03 | Cambiar blanco por azul y activar ambos extras deja un solo color y dos extras. Desmarcar techo mantiene audio y azul. |
| CA-04 | En City, elegir extendida, azul, 20 pulgadas y ambos extras da 38000 USD, 470 km y 7,2 s. Quitar techo da 37200 USD, 480 km y 7,1 s sin pulsar un botón de cálculo. |
| CA-05 | En City base con 1000 km, 10 km/L, 1,50 USD/L y 0,20 USD/kWh, la gasolina cuesta 150 USD y la electricidad 30 USD al mes. El ahorro es 120 USD mensual y 1440 USD anual. Con tarifa 1 hay empate y con 1,20 hay 30 USD de sobrecosto mensual. |
| CA-06 | Probar vacío, texto, cero y negativo en cada campo. Aparece un error asociado, se oculta el ahorro y se impide guardar. Al corregirlo se recuperan los resultados. Una opción desconocida también bloquea el guardado. |
| CA-07 | Guardar el caso CA-05 y cambiar a azul. La copia sigue mostrando 30000 USD y la vista previa 30600 USD. Guardar de nuevo deja una sola copia de 30600 USD con fecha y desglose. |
| CA-08 | Recargar tras CA-07 recupera la copia azul. Con JSON corrupto, versión desconocida o acceso denegado se muestra un aviso y el catálogo sigue operativo. Si falla la escritura no se anuncia éxito ni se sustituye la copia anterior. |

## Requisitos no funcionales

- **Plataforma y privacidad.** React y Vite en el navegador. Cero solicitudes a servicios de negocio. Persistir solo la cotización en `localStorage`, sin datos personales.
- **Accesibilidad.** Completar el flujo solo con teclado, con foco visible, etiquetas asociadas y errores anunciados. Identificar los colores también por nombre.
- **Adaptación.** A 360 y 1280 px de ancho todos los controles y resultados son legibles sin desplazamiento horizontal de la página.
- **Respuesta.** Reflejar cada cambio en el siguiente render de React, sin recargar la página ni requerir una solicitud de red.
- **Calidad.** La compilación de producción y el análisis estático deben finalizar sin errores. Verificar los ocho criterios antes de integrar el MVP.
