---
title: 'Topic 12. How much memory to give each process'
description: Summary of Operating System Design topic 12 for revision.
sidebar:
  label: '12. How much memory to give each process'
  order: 12
---

- **Equal** ($m/n$) or **proportional** ($m \cdot s_i / \sum s_i$) sharing. **Local** or **global** replacement; Linux, global.
- **Working set**: different pages in the last $\Delta$ accesses. If the sum exceeds the frames, someone must be suspended.
- **Fault frequency**: many, it is given frames; few, they are taken away.
- Going through matrices by rows and bringing in several pages in a row saves faults.
- Best page size, in theory: $\sqrt{2 s e}$.
- Linux: at `low` `kswapd` wakes, at `high` it sleeps and at `min` whoever asks throws out pages.
- `memory.high` slows down; `memory.max` may kill one in the group.
- The OOM killer kills the one with the most points: pages plus adjustment (−1000 to 1000).
