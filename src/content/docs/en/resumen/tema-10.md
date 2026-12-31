---
title: 'Topic 10. Page tables and the TLB'
description: Summary of Operating System Design topic 10 for revision.
sidebar:
  label: '10. Page tables and the TLB'
  order: 10
---

- 48 bits: four indexes of 9 and an offset of 12. Each table is a page of 512 rows.
- A row covers 4 KiB, 2 MiB, 1 GiB or 512 GiB, depending on the level.
- Row bits: P (0), W (1), U (2), A (5), D (6) and NX (63). The frame, from 12 to 51.
- **Inverted table**: one row per frame for the whole computer.
- TLB **reach**: entries × page size. 2 MiB pages multiply it by 512.
- On removing a page or a permission, the TLB entry must be deleted, on **every** processor that may have it.
- The kernel keeps **areas** with what should be there. On a fault it decides: `SIGSEGV`, first time, swap area or pending copy.
- **Copy-on-write**: W is cleared and the users of each frame are counted.
