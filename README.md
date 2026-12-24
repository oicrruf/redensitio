# Red en Sitio

Landing de instalación de Starlink, redes y automatización en El Salvador. La primera entrega de [AT-290](https://linear.app/oicrruf/issue/AT-290) fija el orden y la estructura semántica de la página.

## Vista local

Con Python 3, desde la raíz del repositorio ejecutá:

```sh
python3 -m http.server 4321 --bind 127.0.0.1 --directory src
```

Abrí [la vista local](http://127.0.0.1:4321/). El artefacto de esta etapa es `src/index.html` y se sirve directamente. Comprobá que el primer enlace lleve al contenido al pulsar Tab y Enter, que los fragmentos de la cabecera tengan un destino único y que `#cobertura` lleve al título de Preguntas frecuentes.

## Propuesta de stack

Astro con salida estática, TypeScript para la lógica del cotizador y npm con lockfile. La landing puede servirse como HTML estático y cargar JavaScript para el menú y el formulario. Tras acordar el stack, fijar versiones, trasladar esta estructura a la ruta de inicio y documentar los comandos de instalación, validación y build. La estructura de esta rama se puede verificar sin instalar dependencias.

## Referencias

- [Guía visual de Figma](https://www.figma.com/design/b5qO4wHqMDu6RClZDSWtcV/?node-id=62-617)
- [Escritorio de 1440 px](https://www.figma.com/design/b5qO4wHqMDu6RClZDSWtcV/?node-id=59-2)
- [Móvil de 390 px](https://www.figma.com/design/b5qO4wHqMDu6RClZDSWtcV/?node-id=59-554)
- [Plan de desarrollo en Linear](https://linear.app/oicrruf/document/red-en-sitio-plan-de-desarrollo-y-criterios-de-aceptacion-98229aad3b16)
