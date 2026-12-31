---
title: 'Tema 1. Cómo se organiza un núcleo'
description: Resumen del tema 1 de Diseño de Sistemas Operativos para repasar.
sidebar:
  label: '1. Cómo se organiza un núcleo'
  order: 1
---

- El núcleo se ejecuta por una **llamada o excepción**, por una **interrupción** (no puede esperar) o en un **hilo del núcleo**.
- Sin biblioteca de C, con **16 KiB de pila**, sin decimales, y un fallo afecta a todos.
- **Coma fija**: el número por un factor; al multiplicar dos, se divide una vez.
- **Capas**: cada una usa las de abajo; el problema es quién va debajo.
- **Micronúcleo**: 2 mensajes por servidor. **Exonúcleo**: solo reparte. **Uninúcleo**: un programa y su sistema juntos.
- **Tabla de operaciones**: punteros a funciones; `NULL` si falta una.
- Cargar un módulo: antes, los que usa. Quitarlo: al revés.
- `arch/` procesador · `kernel/` procesos · `mm/` memoria · `fs/` archivos · `drivers/` drivers.
- Las llamadas al sistema no cambian; lo de dentro, sí.
