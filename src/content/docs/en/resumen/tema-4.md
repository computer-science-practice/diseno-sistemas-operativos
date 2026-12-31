---
title: 'Topic 4. Booting'
description: Summary of Operating System Design topic 4 for revision.
sidebar:
  label: '4. Booting'
  order: 4
---

- **BIOS** reads the first sector (446 bytes of code); **UEFI**, an `.efi` file on a FAT partition.
- **Secure Boot**: each link checks the signature of the next.
- The loader leaves the **kernel**, the **initramfs** and the **parameters** in memory.
- Interrupts are switched on when there is something to serve them. At first a single processor works.
- Tasks: **0** the idle one, **1** `init`, **2** `kthreadd`.
- **initramfs**: it carries the drivers needed to mount the root.
- Panic: no root, no `init` or if process 1 ends.
- `After=` is order; `Requires=`, need.
- Boot time: the **longest path**.
