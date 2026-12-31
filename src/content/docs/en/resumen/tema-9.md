---
title: 'Topic 9. Several processors and the Linux scheduler'
description: Summary of Operating System Design topic 9 for revision.
sidebar:
  label: '9. Several processors and the Linux scheduler'
  order: 9
---

- Linux has **one queue per processor** and evens them out: when one becomes empty, when a task wakes and every so often.
- **Affinity**: it is best to go on where you were, because of the cache.
- **Classes**, in order: `stop`, `dl`, `rt`, `fair`, `ext`, `idle`.
- **Weight**: comes from *nice* (1024 at nice 0; about 1.25 times per step). The share is weight / sum of weights.
- **Virtual time**: time used / weight. Average: $V = \sum w v / \sum w$.
- **EEVDF**: of those not ahead of the average, the one with the lowest $v$ + slice / weight.
- **Groups**: `cpu.weight` shares; `cpu.max` sets a cap.
- **EDF**: the deadline that comes first; it meets them on one processor if $\sum C / T \le 1$. On Linux it is `SCHED_DEADLINE`.
