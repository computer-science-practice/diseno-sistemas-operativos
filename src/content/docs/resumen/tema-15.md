---
title: 'Tema 15. Memorias intermedias, y operaciones síncronas y asíncronas'
description: Resumen del tema 15 de Diseño de Sistemas Operativos para repasar.
sidebar:
  label: '15. Memorias intermedias, y operaciones síncronas y asíncronas'
  order: 15
---

- Por bloque: sin búfer, T + C; con uno, máx(T, C) + M; con dos, máx(T, C + M).
- Búfer para aguantar un retraso = velocidad · retraso.
- Escribir parte de un bloque obliga a **leerlo** antes.
- **Lectura adelantada**: grupos de 4, 8, 16, 32, 32… páginas mientras se lea seguido.
- **Escritura retrasada**: a los 30 s, o antes si lo modificado pasa del 10 %; al 20 % se frena a quien escribe.
- **Bloqueante**: si te duerme. **Síncrona**: si al volver está hecho.
- `epoll` dice "ya puedes"; `io_uring`, "ya está". Con archivos, `epoll` no sirve.
- Hasta el aviso, el búfer de una operación asíncrona no se toca.
