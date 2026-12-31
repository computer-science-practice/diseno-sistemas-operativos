---
title: 'Topic 3. Entering the kernel, from the inside'
description: Summary of Operating System Design topic 3 for revision.
sidebar:
  label: '3. Entering the kernel, from the inside'
  order: 3
---

- **Vector**: index into the IDT. 0 division, 6 instruction, 13 protection, 14 page fault (address in `cr2`); from 32, devices.
- **`syscall`**: number in `rax`; arguments in `rdi rsi rdx r10 r8 r9`; it overwrites `rcx` and `r11`.
- The kernel uses its own stack, 16 KiB per task, and saves the registers in `pt_regs`.
- The call number is checked **unsigned**.
- Errors: the kernel returns **−number**; the library sets `errno` and returns −1.
- `copy_from_user` returns the bytes **not copied**: if it is not 0, `-EFAULT`.
- Copy once, check the copy and use the copy.
- On leaving, the process switch and signals are dealt with.
- **First half**: short and without blocking. **Second half**: the rest.
