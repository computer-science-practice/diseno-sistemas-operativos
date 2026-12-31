---
title: 'Topic 2. What the processor provides: privileges, clock and protection'
description: Summary of Operating System Design topic 2 for revision.
sidebar:
  label: '2. What the processor provides: privileges, clock and protection'
  order: 2
---

- x86-64: programs in **ring 3**, kernel in **0** (the 2 low bits of `cs`). ARM: **EL0** and **EL1**.
- Whatever would allow damaging others or keeping the processor is privileged.
- All three are needed: levels, protected memory and a timer.
- Page: **P** present, **W** write, **U** user, **NX** no execution.
- **SMEP**: the kernel does not execute user pages. **SMAP**: it does not read or write them without asking.
- **IOMMU**: permissions for devices.
- **HZ**: ticks per second. A tick lasts 1/HZ. `jiffies`: ticks since booting.
- Times that wrap round: subtract and check the sign.
- Durations with `CLOCK_MONOTONIC`.
- `cli` only affects its own processor.
