# Verificación de dependencias SVG

La auditoría en línea de npm pasó de cinco avisos a cero. El cambio está acotado a la cadena de SVGO 4.1.0 de Astro 7.4.13. El lockfile resuelve css-select 7.0.0, css-what 8.1.0 y domutils 4.1.2. Astro y SVGO conservan sus versiones.

- `npm ci --offline`, `npm test`, `npm run check` y `npm run test:e2e` pasaron desde el lockfile actualizado.
- SVGO optimizó el isotipo original y un SVG local con una regla CSS, conservando el elemento SVG y su trazado.
- `npm audit --audit-level=moderate` consultó el registro en línea y reportó cero avisos.

Las resoluciones de npm se limitan a SVGO. Revisarlas cuando el paquete adopte estas dependencias en su propia publicación.
