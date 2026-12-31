---
title: 'Tema 9. Varios procesadores y el planificador de Linux'
description: Resumen del tema 9 de Diseño de Sistemas Operativos para repasar.
sidebar:
  label: '9. Varios procesadores y el planificador de Linux'
  order: 9
---

- Linux tiene **una cola por procesador** y las iguala: al quedarse vacía una, al despertar una tarea y cada cierto tiempo.
- **Afinidad**: conviene seguir donde se estaba, por la caché.
- **Clases**, en orden: `stop`, `dl`, `rt`, `fair`, `ext`, `idle`.
- **Peso**: sale de *nice* (1024 con nice 0; unas 1,25 veces por paso). La parte es peso / suma de pesos.
- **Tiempo virtual**: tiempo usado / peso. Media: $V = \sum w v / \sum w$.
- **EEVDF**: de las que no van por delante de la media, la de menor $v$ + trozo / peso.
- **Grupos**: `cpu.weight` reparte; `cpu.max` pone un tope.
- **EDF**: el plazo que vence antes; cumple en un procesador si $\sum C / T \le 1$. En Linux es `SCHED_DEADLINE`.
