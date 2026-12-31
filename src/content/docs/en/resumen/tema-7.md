---
title: 'Topic 7. Scheduling: measuring and first algorithms'
description: Summary of Operating System Design topic 7 for revision.
sidebar:
  label: '7. Scheduling: measuring and first algorithms'
  order: 7
---

- **Batch**: finishing many. **Interactive**: answering soon. **Real-time**: meeting deadlines.
- Decisions are made on blocking, ending, another's arrival and the clock; without preemption, only on the first two.
- **Normalised turnaround** = turnaround / what is needed; the best is 1.
- **Little**: $N = \lambda \cdot T$.
- Utilisation with $n$ processes that wait a fraction $p$: $1 - p^n$.
- Round robin efficiency: $q / (q + s)$.
- Shortest first is best for average waiting if all arrive at once.
- **SRTF**: the one with least left, with preemption.
- Estimating: $\alpha \cdot \text{last} + (1 - \alpha) \cdot \text{estimate}$.
- **HRRN**: highest (waiting + needs) / needs; nobody waits endlessly.
