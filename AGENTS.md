# Red en Sitio

## Ramas y commits

- `main` contiene versiones publicables. `develop` integra el trabajo.
- Creá `feature/at-<número>-<tema>` desde `develop`. Abrí PR hacia `develop` y vinculá el issue.
- Usá `release/*` desde `develop` y `hotfix/*` desde `main`. Integrá ambos de vuelta en `develop` después de incorporarlos a `main`.
- Usá Conventional Commits con cambios acotados. Ejemplo `feat(landing): add semantic structure`. Agregá `Refs: AT-290` al cuerpo cuando corresponda.

## Linear y verificación

- Leé los criterios del subissue y sus bloqueos en [Red en Sitio](https://linear.app/oicrruf/project/red-en-sitio-62be580408b2/overview). Integrá primero los requisitos previos.
- En la PR, registrá comandos y resultados de validación. Actualizá el subissue según el estado real. Cerrá el issue padre cuando sus subissues y criterios estén completos.
- Usá la [guía de Figma](https://www.figma.com/design/b5qO4wHqMDu6RClZDSWtcV/?node-id=62-617) y los nodos del subissue. Para cambios visuales compará la sección a 390 y 1440 px. Conservá un DOM compartido, español de El Salvador, voseo y USD.
- Cuando un cambio afecte el diseño, sincronizá los componentes, las pantallas y la guía de Figma que correspondan. Vinculá Figma y la PR en el issue de Linear y registrá qué se verificó.
- Antes de publicar, verificá con AT-298 y AT-299 los datos comerciales y las reglas de cotización. Conservá los valores pendientes de confirmación como tales.
