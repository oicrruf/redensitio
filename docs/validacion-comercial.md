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
| Instalación base | Desde US$200, con kit, mensualidad y materiales aparte | La portada y el estimado usan US$200. | Aprobado US$200 por mano de obra y materiales básicos. El alcance y el costo de una instalación compleja se definen en la visita técnica. Pendiente confirmar tratamiento del IVA. |
| Cobertura | 14 departamentos | El formulario contiene los 14 departamentos oficiales sin duplicados. | Confirmar dónde instala Red en Sitio y bajo qué condiciones. La cobertura propia y la disponibilidad de Starlink por dirección se verifican por separado. |
| Garantía y facturación | 90 días por escrito, factura o CCF | El diseño describe cobertura sobre montaje, sellado, cableado y configuración, incluida la visita si corresponde. | Confirmar duración, fecha de inicio, alcance, exclusiones, atención de visitas y cuándo se emite factura o CCF. |
| Contacto y texto legal | +503 7859 0168 y aviso de servicio independiente | El pie ofrece WhatsApp como único canal de contacto y el borrador usa el mismo número. Se verificaron los destinos sin enviar comunicaciones. | Aprobado +503 7859 0168 como destino de WhatsApp. El correo se podrá mostrar cuando haya una dirección operativa. Pendiente confirmar el texto de independencia de Starlink. |
| Dominio canónico | redensitio.com sugerido por el correo | Las consultas públicas A y MX para el dominio, y A para www, devolvieron NXDOMAIN. El registro .com respondió 404 a RDAP y no se pudo resolver HTTPS. | Indicar el dominio público definitivo y su variante canónica. Si se confirma este dominio, se tendrá que registrar o configurar DNS, HTTPS y correo antes de anunciarlos como operativos. |
| Fotos, marcas y fuentes | Recursos de Figma y tipografías locales | Se verificó SIL OFL 1.1 para Inter, Outfit y Space Grotesk en los archivos de licencia instalados. | Confirmar permiso comercial para fotos conceptuales y marcas. En AT-315 se debe comprobar que los avisos de las fuentes se distribuyen con el build. |

Fuentes de la revisión:

- [Catálogo oficial de Starlink para El Salvador](https://starlink.com/sv/service-plans) y [consulta residencial por dirección](https://starlink.com/sv/residential). La cotización se observó en el navegador sin finalizar un pedido. El resultado residencial corresponde a la dirección indicada. El catálogo general no mostró una tarifa residencial sin dirección.
- [Centro de ayuda de Starlink sobre Itinerante 100 GB](https://starlink.com/support/article/58c9c8b7-474e-246f-7e3c-06db3221d34d).
- [División territorial y zonas del Banco Central de Reserva de El Salvador](https://www.bcr.gob.sv/documental/Inicio/vista/aa8181430eb9421add4db09e490ba420.pdf#page=7). La división territorial sirve de referencia para los departamentos del cotizador.
- [Consulta pública DNS A](https://dns.google/resolve?name=redensitio.com&type=A), [consulta MX](https://dns.google/resolve?name=redensitio.com&type=MX) y [consulta RDAP del registro .com](https://rdap.verisign.com/com/v1/domain/redensitio.com).

## Decisiones de AT-299

### Visita técnica y desplazamiento

Aprobado mostrar «Consultar según ubicación» para la visita técnica y el desplazamiento en cualquier departamento. La FAQ y el cotizador usan el mismo criterio. El importe se confirma para cada ubicación y el estimado permanece parcial mientras ese importe esté pendiente. Los US$40 y US$60 del diseño anterior se retiraron de la presentación.

### Kit, mensualidad y borrador

La consulta oficial residencial mostró un kit Mini a US$100.01 durante la primera visualización, con US$23 de envío y total de compra de equipo de US$123.01. El precio del Mini se mostró como US$100 después de actualizar la selección. El kit Estándar figuró a US$389, más US$23, con total de US$412 e impuestos indicados como incluidos en la pantalla de pago. Estos valores se registran como observaciones de la dirección de prueba y quedan fuera del cálculo local.

| Caso | Comportamiento local verificado | Aprobación necesaria |
|---|---|---|
| Kit propio | El kit figura como «Ya disponible» y no se suma al estimado. | Aprobado cotizar con equipo propio. Cualquier servicio adicional se confirma según el caso. |
| Kit pendiente o por definir | El equipo figura como «Por confirmar». | La solicitud se puede hacer sin equipo propio. Si el cliente aún no tiene el kit, Red en Sitio lo compra por él. El importe queda pendiente hasta confirmarlo. |
| Mensualidad y primer mes | La mensualidad de Itinerante aparece como referencia. Residencial muestra «Consultar por dirección». El cotizador excluye el primer mes del estimado inicial con cualquier selección de plan. | Aprobado. Cada cliente elige su plan y gestiona el pago con Starlink. |
| Total listo para mostrar | La previsión sigue parcial si hay importes aplicables pendientes. | Aprobado confirmar el total después de revisar la ubicación y realizar la visita técnica si aplica. |
| Flujo y destinatario de la consulta | Equipo permite indicar que ya se tiene el kit, que aún no se tiene o que se quiere asesoría. Propiedad permite agregar o quitar la ubicación actual. Si el cliente la agrega, aparece como enlace de mapa en la revisión y en el borrador de WhatsApp. El primer contacto es una solicitud de inspección. El último paso abre esa solicitud en WhatsApp para que el cliente la revise y la envíe. Incluye las selecciones y el punto de referencia si se agregó. El estimado y las condiciones comerciales quedan en el cotizador. | El responsable aprobó ambos mensajes de inspección y el destinatario +503 7859 0168 el 24 de diciembre de 2026. Se verificaron ambos mensajes en el cotizador local. |

## Aprobación parcial aplicada

El usuario aprobó para AT-298 la consulta por dirección en ambos planes residenciales y las referencias itinerantes de US$55 y US$105 con la fecha de la consulta oficial. El usuario también confirmó que la base de US$200 incluye mano de obra y materiales básicos y que el alcance y costo de las instalaciones complejas se definen en la visita técnica. Para AT-299 confirmó que cada cliente elige su plan y gestiona su mensualidad con Starlink. El cotizador excluye el primer mes del estimado inicial.

## Inspección y aprobación de materiales

El responsable confirmó en AT-318 que Red en Sitio determina los materiales durante la inspección y envía la propuesta para aprobación. Red en Sitio compra los materiales después de que el cliente aprueba la propuesta. El cliente puede solicitar la inspección con o sin equipo propio. Si el cliente aún no tiene el kit, Red en Sitio lo compra por él y el cotizador muestra su importe como «Por confirmar».

## Qué desbloquea AT-315

Antes de publicar, el responsable debe confirmar cobertura de instalación, condiciones de garantía, facturación (factura o CCF) y tratamiento del IVA en la instalación base. Las referencias actuales de la interfaz siguen pendientes de esa revisión en AT-298.

[AT-313](https://linear.app/oicrruf/issue/AT-313) y [AT-314](https://linear.app/oicrruf/issue/AT-314) están completados. [AT-299](https://linear.app/oicrruf/issue/AT-299) se completó con las aprobaciones comerciales y de WhatsApp registradas. [AT-298](https://linear.app/oicrruf/issue/AT-298) conserva decisiones pendientes del responsable de Red en Sitio. Puede aprobar una regla manual, un texto de disponibilidad o la omisión de una cifra si falta respaldo. Registrar la decisión explícitamente por dato permite aplicar las reglas aprobadas y repetir las comprobaciones en [AT-315](https://linear.app/oicrruf/issue/AT-315).
