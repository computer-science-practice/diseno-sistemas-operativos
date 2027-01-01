---
title: 'Tema 12. Cuánta memoria dar a cada proceso'
description: Resumen del tema 12 de Diseño de Sistemas Operativos para repasar.
sidebar:
  label: '12. Cuánta memoria dar a cada proceso'
  order: 12
---

- Reparto **igual** ($m/n$) o **proporcional** ($m \cdot s_i / \sum s_i$). Reemplazo **local** o **global**; Linux, global.
- **Conjunto de trabajo**: páginas distintas en los últimos $\Delta$ accesos. Si la suma pasa de los marcos, hay que suspender a alguien.
- **Frecuencia de fallos**: muchos, se le dan marcos; pocos, se le quitan.
- Recorrer las matrices por filas y traer varias páginas seguidas ahorra fallos.
- Mejor tamaño de página, en teoría: $\sqrt{2 s e}$.
- Linux: en `low` despierta `kswapd`, en `high` se duerme y en `min` echa páginas quien pide.
- `memory.high` frena; `memory.max` puede acabar con alguien del grupo.
- El OOM killer acaba con el de más puntos: páginas más ajuste (−1000 a 1000).
