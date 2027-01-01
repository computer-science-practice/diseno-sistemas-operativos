---
title: 'Topic 13. The kernel''s own memory'
description: Summary of Operating System Design topic 13 for revision.
sidebar:
  label: '13. The kernel''s own memory'
  order: 13
---

- Kernel memory **does not go to the swap area**, and its stack is 16 KiB and does not grow.
- **Direct map**: all physical memory in view; going from one address to the other is an addition.
- **Buddies**: blocks of $2^k$ pages. They are split in half when given and joined when released. Buddy = page ^ $2^k$.
- **Object cache**: blocks of pages cut into equal pieces. `kmalloc` uses caches of fixed sizes, up to 8 KiB.
- `GFP_KERNEL` may sleep; `GFP_ATOMIC` may not. Always check whether it returns `NULL`.
- `kmalloc` gives contiguous physical memory; `vmalloc`, scattered pages with a table.
- What the kernel does not release is lost until a reboot.
