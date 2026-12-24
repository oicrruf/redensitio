# Red en Sitio

Landing de instalación de Starlink, redes y automatización en El Salvador. La primera entrega de [AT-290](https://linear.app/oicrruf/issue/AT-290) fija el orden y la estructura semántica de la página.

## Vista local

Usá la versión de Node indicada en `.nvmrc` y npm. Desde la raíz del repositorio:

```sh
npm ci
npm run dev
```

Abrí [la vista local](http://127.0.0.1:4321/). El servidor de Astro actualiza la vista al cambiar el código.

## Verificación

```sh
npm run check
npm run build
npm run preview
```

El build estático se genera en `dist/`. Comprobá que el primer enlace lleve al contenido con Tab y Enter, que los fragmentos de la cabecera tengan un destino único y que `#cobertura` lleve al título de Preguntas frecuentes.

## Referencias

- [Guía visual de Figma](https://www.figma.com/design/b5qO4wHqMDu6RClZDSWtcV/?node-id=62-617)
- [Escritorio de 1440 px](https://www.figma.com/design/b5qO4wHqMDu6RClZDSWtcV/?node-id=59-2)
- [Móvil de 390 px](https://www.figma.com/design/b5qO4wHqMDu6RClZDSWtcV/?node-id=59-554)
- [Plan de desarrollo en Linear](https://linear.app/oicrruf/document/red-en-sitio-plan-de-desarrollo-y-criterios-de-aceptacion-98229aad3b16)
