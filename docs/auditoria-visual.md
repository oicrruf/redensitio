# Comparación visual de Red en Sitio

Se compararon las 12 secciones a 1440 y 390 px con sus nodos de Figma, con las fuentes locales cargadas en Chromium. Las alturas están en píxeles CSS y muestran referencia → implementación. La galería de evidencia contiene las parejas `figma/<sección>-<ancho>.png` y `local/<sección>-<ancho>.png`.

| Sección | Figma 1440 / 390 | Componente | Altura 1440 | Altura 390 | Observación |
|---|---|---|---:|---:|---|
| inicio | [67:2543](https://www.figma.com/design/b5qO4wHqMDu6RClZDSWtcV/?node-id=67-2543) / [67:3005](https://www.figma.com/design/b5qO4wHqMDu6RClZDSWtcV/?node-id=67-3005) | Hero y Header | 900 → 900 | 844 → 844 | Conserva el encuadre por dispositivo, CTA y garantías. El móvil incluye la cabecera de 72 px en la medida. |
| acabado | [67:2604](https://www.figma.com/design/b5qO4wHqMDu6RClZDSWtcV/?node-id=67-2604) / [67:3041](https://www.figma.com/design/b5qO4wHqMDu6RClZDSWtcV/?node-id=67-3041) | Installation | 834 → 782 | 1144 → 1106 | Fotos 16:9 y segunda figura apilada. El párrafo fluido ocupa menos líneas. |
| asesoria | [67:2630](https://www.figma.com/design/b5qO4wHqMDu6RClZDSWtcV/?node-id=67-2630) / [67:3067](https://www.figma.com/design/b5qO4wHqMDu6RClZDSWtcV/?node-id=67-3067) | Installation | 423 → 415 | 967 → 961 | Cuatro iconos originales. Altura variable según el contenido. |
| precios | [67:2666](https://www.figma.com/design/b5qO4wHqMDu6RClZDSWtcV/?node-id=67-2666) / [67:3103](https://www.figma.com/design/b5qO4wHqMDu6RClZDSWtcV/?node-id=67-3103) | Plans | 443 → 439 | 955 → 960 | Cuatro planes y fecha de referencia. La disponibilidad sigue pendiente de confirmación. |
| cotizar | [67:2700](https://www.figma.com/design/b5qO4wHqMDu6RClZDSWtcV/?node-id=67-2700) / [67:3137](https://www.figma.com/design/b5qO4wHqMDu6RClZDSWtcV/?node-id=67-3137) | QuoteForm | 583 → 587 | 937 → 946 | Formulario nativo con Inter. La revisión y el borrador se comprueban aparte. |
| servicios | [67:2758](https://www.figma.com/design/b5qO4wHqMDu6RClZDSWtcV/?node-id=67-2758) / [67:3195](https://www.figma.com/design/b5qO4wHqMDu6RClZDSWtcV/?node-id=67-3195) | Services | 654 → 670 | 1371 → 1417 | Rótulo sobre foto en escritorio y debajo en móvil. Las tarjetas crecen con el texto. |
| smart | [67:2789](https://www.figma.com/design/b5qO4wHqMDu6RClZDSWtcV/?node-id=67-2789) / [67:3226](https://www.figma.com/design/b5qO4wHqMDu6RClZDSWtcV/?node-id=67-3226) | SmartHome | 1347 → 1328 | 2793 → 2782 | Dos fotos y ocho funciones. Plataformas en cuatro columnas a 1440 y dos a 390. |
| ayuda-smart | [67:2908](https://www.figma.com/design/b5qO4wHqMDu6RClZDSWtcV/?node-id=67-2908) / [67:3345](https://www.figma.com/design/b5qO4wHqMDu6RClZDSWtcV/?node-id=67-3345) | ServiceProcess | 664 → 635 | 1358 → 1319 | Cuatro pasos y nota sobre importación. Las líneas se adaptan al ancho. |
| proceso | [67:2950](https://www.figma.com/design/b5qO4wHqMDu6RClZDSWtcV/?node-id=67-2950) / [67:3387](https://www.figma.com/design/b5qO4wHqMDu6RClZDSWtcV/?node-id=67-3387) | ServiceProcess | 400 → 391 | 757 → 750 | Tres pasos con los iconos de la referencia. |
| preguntas | [67:2978](https://www.figma.com/design/b5qO4wHqMDu6RClZDSWtcV/?node-id=67-2978) / [67:3415](https://www.figma.com/design/b5qO4wHqMDu6RClZDSWtcV/?node-id=67-3415) | Questions | 379 → 384 | 361 → 369 | Separadores y marcador visible de expansión para el control nativo. |
| cierre | [62:492](https://www.figma.com/design/b5qO4wHqMDu6RClZDSWtcV/?node-id=62-492) / [67:3442](https://www.figma.com/design/b5qO4wHqMDu6RClZDSWtcV/?node-id=67-3442) | ContactCallout | 285 → 272 | 305 → 290 | Título y CTA centrados en ambas medidas. |
| pie | [62:405](https://www.figma.com/design/b5qO4wHqMDu6RClZDSWtcV/?node-id=62-405) / [67:3446](https://www.figma.com/design/b5qO4wHqMDu6RClZDSWtcV/?node-id=67-3446) | ContactFooter | 356 → 351 | 646 → 668 | Marca, navegación y contactos en tres columnas de escritorio y una en móvil. |

## Verificación

- Sin desbordamiento horizontal en 320, 390, 768, 1024 y 1440 px. Todas las fotos e iconos de contenido decodificaron y el contraste mínimo medido en el rectángulo de la introducción fue 6.00:1 a 1024 y 10.34:1 a 1440.
- El enlace de salto, el foco del menú, los enlaces profundos y los errores de Propiedad se verificaron en Chrome. En Safari con VoiceOver activado en Ajustes, el error de Departamento quedó expuesto junto al control. En Chromium se verificaron el foco y la región viva del estimado: al cambiar el kit o la mensualidad, el mensaje incluye el desglose incluso cuando el total sigue igual. La prueba manual de VoiceOver confirmó los dos anuncios del cotizador registrados abajo.
- Se comprobó reflujo a 720 px de ancho CSS, equivalente a un ancho de 1440 px al 200%, y se revisó con reducción de movimiento habilitada. Las cajas pueden crecer con el texto.
- Los resultados de tipografía de los controles se conservan en [AT-295](./verificacion-at-295.md). Los importes de Figma y el borrador del cotizador quedan sujetos a AT-298 y AT-299.

## Prueba manual con VoiceOver

Prueba ejecutada por el usuario en el [cotizador local](http://127.0.0.1:4321/#cotizar). El usuario reportó el resultado después de escuchar los anuncios en VoiceOver.

| Escenario | Anuncio reportado | Resultado |
|---|---|---|
| En Propiedad, dejar Departamento vacío y pulsar Continuar | «Elegí tu departamento para continuar». | Aprobado. VoiceOver leyó la instrucción para corregir el campo. |
| En Equipo, elegir kit propio | VoiceOver leyó el estimado parcial de US$200 y que el kit estaba disponible. | Aprobado. VoiceOver comunicó el cambio del kit con el mismo importe inicial. |

Esta evidencia es el reporte de la prueba manual. Las comprobaciones automatizadas del foco y de la región viva quedan registradas en la sección anterior.

## Pendientes antes de publicar

| Revisión | Estado y evidencia faltante |
|---|---|
| [AT-298](https://linear.app/oicrruf/issue/AT-298) | Confirmar dominio, contacto, cobertura, condiciones de servicio, garantía y tarifas con fecha de vigencia. Verificar permisos de imágenes y logos. |
| [AT-299](https://linear.app/oicrruf/issue/AT-299) | Visita técnica y desplazamiento se consultan según ubicación. El cliente compra el kit y gestiona la mensualidad directamente con Starlink. Pendiente aprobar el flujo de revisión y cuándo se comunica un total completo. |
| [AT-315](https://linear.app/oicrruf/issue/AT-315) | Conciliar las decisiones y repetir los checks antes de publicar. La auditoría en línea de npm reporta cero avisos tras actualizar las dependencias transitivas de SVGO. Consultar la [verificación de dependencias](./dependencias-svg.md). |

Verificación de esta entrega con Node 26.8.2, npm 11.19.1 y Playwright 1.64.1. Las cuatro pruebas unitarias y los seis recorridos sobre el build estático pasaron. WhatsApp se interceptó durante el recorrido.
