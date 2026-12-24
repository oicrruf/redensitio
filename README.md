# Red en Sitio

Landing de instalación de Starlink, redes y automatización en El Salvador. Incluye la portada, los servicios y un cotizador que prepara una consulta para WhatsApp. Los importes son referencias pendientes de validación comercial.

## Vista local

Usá la versión de Node indicada en `.nvmrc` y npm. Desde la raíz del repositorio:

```sh
npm ci
npm run dev
```

Abrí [la vista local](http://127.0.0.1:4321/). El servidor de Astro actualiza la vista al cambiar el código.

## Verificación

```sh
npm test
npm run check
npm run build
npm run preview
```

El build estático se genera en `dist/`. Comprobá que el primer enlace lleve al contenido con Tab y Enter, que los fragmentos de la cabecera tengan un destino único y que `#cobertura` lleve al título de Preguntas frecuentes.

Las pruebas de navegador cubren 390 y 1440 px sobre el build estático. Instalá Chromium de Playwright una vez y ejecutá:

```sh
npx playwright install chromium
npm run test:e2e
```

El servidor de pruebas usa 127.0.0.1:4322, separado de la vista de desarrollo. WhatsApp se intercepta durante la prueba del borrador.

## Referencias

- [Guía visual de Figma](https://www.figma.com/design/b5qO4wHqMDu6RClZDSWtcV/?node-id=62-617)
- [Escritorio de 1440 px](https://www.figma.com/design/b5qO4wHqMDu6RClZDSWtcV/?node-id=59-2)
- [Móvil de 390 px](https://www.figma.com/design/b5qO4wHqMDu6RClZDSWtcV/?node-id=59-554)
- [Plan de desarrollo en Linear](https://linear.app/oicrruf/document/red-en-sitio-plan-de-desarrollo-y-criterios-de-aceptacion-98229aad3b16)
