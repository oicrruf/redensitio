# Verificación comercial de Red en Sitio

Consulta realizada el 24 de diciembre de 2026 UTC. Las cifras del diseño quedan en la vista local como referencias. Para publicar cada dato, registrar resultado, fuente, vigencia y quién lo aprueba.

## Resultados de AT-298

| Dato | Referencia de Figma | Evidencia comprobada | Decisión y pendientes |
|---|---|---|---|
| Residencial 100 Mbps | US$45/mes | El catálogo oficial incluye el plan en áreas seleccionadas y pide una dirección para consultar el precio. La ubicación de prueba mostró Max. | Aprobado mostrar «Consultar por dirección». |
| Residencial Max | US$70/mes | La consulta de servicio para el Palacio Nacional de El Salvador, 4a Calle Poniente, San Salvador, mostró US$77.01/mes. La cifra se mantuvo al seleccionar el kit Estándar. | Aprobado mostrar «Consultar por dirección». |
| Itinerante 100 GB | US$55/mes | El catálogo oficial de El Salvador mostró USD 55 al mes. Informa que, consumidos los 100 GB de alta velocidad, continúan los datos a velocidad reducida. | Aprobado mostrar la cifra como referencia pública del 24 de diciembre de 2026 UTC. |
| Itinerante Ilimitado | US$105/mes | El catálogo oficial de El Salvador mostró USD 105 al mes. | Aprobado mostrar la cifra como referencia pública del 24 de diciembre de 2026 UTC. |
| Fecha del catálogo | 14 de diciembre de 2026 | Corresponde al diseño. La consulta reciente acredita únicamente lo observado el 24 de diciembre UTC. | Aprobado usar la fecha de la consulta oficial de Itinerante, 24 de diciembre de 2026 UTC. |
| Instalación base | Desde US$200, con kit, mensualidad y materiales aparte | Portada, estimado y borrador usan US$200. | Confirmar monto, qué trabajo cubre, exclusiones, cómo se cotizan materiales y si el precio incluye IVA cuando corresponda. |
| Cobertura | 14 departamentos | El formulario contiene los 14 departamentos oficiales sin duplicados. | Confirmar dónde instala Red en Sitio y bajo qué condiciones. La cobertura propia y la disponibilidad de Starlink por dirección se verifican por separado. |
| Garantía y facturación | 90 días por escrito, factura o CCF | El diseño describe cobertura sobre montaje, sellado, cableado y configuración, incluida la visita si corresponde. | Confirmar duración, fecha de inicio, alcance, exclusiones, atención de visitas y cuándo se emite factura o CCF. |
| Contacto y texto legal | +503 7859 0168, cotiza@redensitio.com y aviso de servicio independiente | El pie y el borrador usan el mismo número. Se verificaron formatos y destinos sin enviar comunicaciones. | Confirmar titularidad y uso comercial del número, una dirección de correo operativa y el texto de independencia de Starlink. |
| Dominio canónico | redensitio.com sugerido por el correo | Las consultas públicas A y MX para el dominio, y A para www, devolvieron NXDOMAIN. El registro .com respondió 404 a RDAP y no se pudo resolver HTTPS. | Indicar el dominio público definitivo y su variante canónica. Si se confirma este dominio, se tendrá que registrar o configurar DNS, HTTPS y correo antes de anunciarlos como operativos. |
| Fotos, marcas y fuentes | Recursos de Figma y tipografías locales | Se verificó SIL OFL 1.1 para Inter, Outfit y Space Grotesk en los archivos de licencia instalados. | Confirmar permiso comercial para fotos conceptuales y marcas. En AT-315 se debe comprobar que los avisos de las fuentes se distribuyen con el build. |

Fuentes de la revisión:

- [Catálogo oficial de Starlink para El Salvador](https://starlink.com/sv/service-plans) y [consulta residencial por dirección](https://starlink.com/sv/residential). La cotización se observó en el navegador sin finalizar un pedido. El resultado residencial corresponde a la dirección indicada. El catálogo general no mostró una tarifa residencial sin dirección.
- [Centro de ayuda de Starlink sobre Itinerante 100 GB](https://starlink.com/support/article/58c9c8b7-474e-246f-7e3c-06db3221d34d).
- [División territorial y zonas del Banco Central de Reserva de El Salvador](https://www.bcr.gob.sv/documental/Inicio/vista/aa8181430eb9421add4db09e490ba420.pdf#page=7). Las zonas geográficas de la tabla siguiente son una referencia administrativa.
- [Consulta pública DNS A](https://dns.google/resolve?name=redensitio.com&type=A), [consulta MX](https://dns.google/resolve?name=redensitio.com&type=MX) y [consulta RDAP del registro .com](https://rdap.verisign.com/com/v1/domain/redensitio.com).

## Decisiones de AT-299

### Inspección y desplazamiento

Confirmar si el FAQ describe un mismo cargo o dos conceptos distintos. Indicar cuándo se cobra, si es independiente de la instalación o se descuenta del precio, y qué condiciones afectan a cada importe. Si la regla es uniforme por región, basta confirmar la correspondencia y dar una tarifa por zona con sus excepciones. Si cambia por departamento, completar una fila por departamento. US$40 en occidente y US$60 en oriente siguen siendo referencias de Figma.

| Departamento | Zona administrativa | ¿Cuándo aplica? | Importe aprobado |
|---|---|---|---|
| Ahuachapán | Occidental | Por confirmar | Por confirmar |
| Cabañas | Paracentral | Por confirmar | Por confirmar |
| Chalatenango | Central | Por confirmar | Por confirmar |
| Cuscatlán | Central | Por confirmar | Por confirmar |
| La Libertad | Central | Por confirmar | Por confirmar |
| La Paz | Paracentral | Por confirmar | Por confirmar |
| La Unión | Oriental | Por confirmar | Por confirmar |
| Morazán | Oriental | Por confirmar | Por confirmar |
| San Miguel | Oriental | Por confirmar | Por confirmar |
| San Salvador | Central | Por confirmar | Por confirmar |
| San Vicente | Paracentral | Por confirmar | Por confirmar |
| Santa Ana | Occidental | Por confirmar | Por confirmar |
| Sonsonate | Occidental | Por confirmar | Por confirmar |
| Usulután | Oriental | Por confirmar | Por confirmar |

La tabla del BCR permite comprobar los nombres y agrupaciones. Red en Sitio debe aprobar si usa esas mismas zonas para cobrar.

### Kit, primer mes y borrador

La consulta oficial residencial mostró un kit Mini a US$100.01 durante la primera visualización, con US$23 de envío y total de compra de equipo de US$123.01. El precio del Mini se mostró como US$100 después de actualizar la selección. El kit Estándar figuró a US$389, más US$23, con total de US$412 e impuestos indicados como incluidos en la pantalla de pago. Estos valores se registran como observaciones de la dirección de prueba y quedan fuera del cálculo local.

| Caso | Comportamiento local verificado | Aprobación necesaria |
|---|---|---|
| Kit propio | El kit figura como «Ya disponible» y no se suma al estimado. | Confirmar si siempre se excluye su compra y si una revisión o reactivación tiene costo aparte. |
| Kit por comprar o por definir | El valor queda «Por confirmar». | Confirmar quién lo vende, modelos que se cotizarán, importes y vigencia, o autorizar cotizar manualmente. Definir quién paga envío e impuestos. |
| Primer mes con plan elegido | La mensualidad de Itinerante aparece por separado. Residencial muestra «Consultar por dirección». El primer mes queda «Por confirmar». | Confirmar si el cliente paga directamente a Starlink o si Red en Sitio cobra el primer mes en algún caso, y cuándo se considera confirmado. |
| Primer mes sin plan o no aplicable | El primer mes queda pendiente. El cálculo admite excluirlo cuando se apruebe la regla. | Confirmar cuándo corresponde «No aplica» y cuándo se debe esperar la selección de plan. |
| Total listo para mostrar | La previsión sigue parcial si hay importes aplicables pendientes. | Confirmar si la base, materiales o visita requieren revisión incluso cuando los demás importes sean conocidos. Aprobar ejemplos de kit propio y compra, con y sin primer mes, y visita aplicable y no aplicable. |
| Flujo y destinatario de la consulta | Equipo permite kit propio, compra o asesoría. El último paso abre un borrador editable de WhatsApp bajo acción expresa. | Aprobar el flujo, contenido exacto del borrador y destinatario. |

## Aprobación parcial aplicada

El usuario aprobó para AT-298 la consulta por dirección en ambos planes residenciales y las referencias itinerantes de US$55 y US$105 con la fecha de la consulta oficial. El catálogo, el estimado y el borrador usan esa regla. La selección de plan no suma al pago inicial. Las demás decisiones de AT-298 y AT-299 siguen pendientes.

## Qué desbloquea AT-315

[AT-313](https://linear.app/oicrruf/issue/AT-313) y [AT-314](https://linear.app/oicrruf/issue/AT-314) están completados. Las reglas comerciales de [AT-298](https://linear.app/oicrruf/issue/AT-298) y [AT-299](https://linear.app/oicrruf/issue/AT-299) tienen pendiente la aprobación del responsable de Red en Sitio. Puede aprobar una regla manual, un texto de disponibilidad o la omisión de una cifra si falta respaldo. Registrar la decisión explícitamente por dato permite aplicar las reglas aprobadas y repetir las comprobaciones en [AT-315](https://linear.app/oicrruf/issue/AT-315).
