---
title: 'Tema 6. Cómo se guarda un proceso y el cambio de contexto'
description: Resumen del tema 6 de Diseño de Sistemas Operativos para repasar.
sidebar:
  label: '6. Cómo se guarda un proceso y el cambio de contexto'
  order: 6
---

- Cada hilo tiene su `task_struct`: estado, números, punteros a la memoria y a los archivos, registros.
- `pid` es de cada hilo; **`tgid`**, del proceso (lo que da `getpid`). Los hilos comparten `mm` y `files`.
- Listas con el nodo dentro: `container_of` **resta** la distancia para llegar a la ficha.
- R: en ejecución o lista. S: dormida. **D**: dormida y sorda a las señales. T: parada. Z: zombi.
- Dormir bien: apuntarse, **después** mirar la condición y luego `schedule`, en un bucle.
- El cambio forzado se marca y se hace al salir del núcleo.
- Cambio: tabla de páginas, seis registros, **`rsp`** y `ret`.
- `fork` prepara la pila del hijo, con `rax` a 0.
- Un hilo del núcleo no tiene `mm`: usa la tabla prestada.
