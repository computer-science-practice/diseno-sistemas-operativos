---
title: 'Topic 21. Synchronising inside the kernel'
description: Summary of Operating System Design topic 21 for revision.
sidebar:
  label: '21. Synchronising inside the kernel'
  order: 21
---

- First, **who else** can get in: another processor, another task, the second half or the interrupt.
- With the interrupt involved, `spin_lock_irqsave`; with the second half, `spin_lock_bh`; with tasks, `spin_lock`.
- **No sleeping** with a spinlock. If sleeping is needed, `mutex`.
- **Turns** so that nobody goes hungry; a **queue** so that each spins on its own data.
- One number: **atomics** and `refcount_t`. Many additions: one counter per processor.
- Read a lot and change little: **sequence number**, or **RCU** if there are pointers.
- RCU: copy, change the pointer, wait for the **grace period** and delete.
- **lockdep** warns about the wrong order before anything gets stuck.
