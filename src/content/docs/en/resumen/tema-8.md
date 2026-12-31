---
title: 'Topic 8. Priorities, time slices and multilevel queues'
description: Summary of Operating System Design topic 8 for revision.
sidebar:
  label: '8. Priorities, time slices and multilevel queues'
  order: 8
---

- **Priority**: the ready one with the lowest number goes. A tie is not enough to preempt.
- **Ageing**: whoever waits moves up; it avoids starvation.
- **Priority and turns**: one queue per level and turns within. The level is found with a bitmap.
- **Fixed queues**: one per type of process, with strict priority or a share for each.
- **Feedback (MLFQ)**: start at the top, go down on using up the turn, and stay if you block before. Longer turns lower down.
- Everyone is moved up every so often and the total used at each level is counted.
- **Priority inversion**: a high one waits because of a medium one, as a low one holds the lock.
- **Inheritance**: whoever holds the lock takes the priority of whoever waits for it.
