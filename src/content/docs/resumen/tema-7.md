---
title: 'Tema 7. Planificar: medir y primeros algoritmos'
description: Resumen del tema 7 de Diseño de Sistemas Operativos para repasar.
sidebar:
  label: '7. Planificar: medir y primeros algoritmos'
  order: 7
---

- **Por lotes**: acabar muchos. **Interactivo**: contestar pronto. **Tiempo real**: cumplir plazos.
- Se decide al bloquearse, al acabar, al llegar otro y con el reloj; sin expulsión, solo en los dos primeros.
- **Vuelta normalizada** = vuelta / lo que necesita; lo mejor es 1.
- **Little**: $N = \lambda \cdot T$.
- Uso con $n$ procesos que esperan una parte $p$: $1 - p^n$.
- Eficiencia por turnos: $q / (q + s)$.
- El más corto primero es lo mejor en espera media si llegan todos a la vez.
- **SRTF**: el que menos le queda, con expulsión.
- Estimar: $\alpha \cdot \text{última} + (1 - \alpha) \cdot \text{estimación}$.
- **HRRN**: mayor (espera + necesita) / necesita; nadie espera sin fin.
