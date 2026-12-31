---
title: 'Tema 2. Lo que pone el procesador: privilegios, reloj y protección'
description: Resumen del tema 2 de Diseño de Sistemas Operativos para repasar.
sidebar:
  label: '2. Lo que pone el procesador: privilegios, reloj y protección'
  order: 2
---

- x86-64: programas en el **anillo 3**, núcleo en el **0** (los 2 bits bajos de `cs`). ARM: **EL0** y **EL1**.
- Es privilegiado lo que permitiría estropear a otro o quedarse con el procesador.
- Hacen falta las tres: niveles, memoria protegida y temporizador.
- Página: **P** está, **W** escribir, **U** usuario, **NX** no ejecutar.
- **SMEP**: el núcleo no ejecuta páginas de usuario. **SMAP**: no las lee ni escribe sin pedirlo.
- **IOMMU**: permisos para los dispositivos.
- **HZ**: tics por segundo. Un tic dura 1/HZ. `jiffies`: tics desde el arranque.
- Tiempos que dan la vuelta: restar y mirar el signo.
- Duraciones con `CLOCK_MONOTONIC`.
- `cli` solo afecta a su procesador.
