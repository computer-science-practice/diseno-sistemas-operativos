---
title: 'Topic 16. Writing a driver for Linux'
description: Summary of Operating System Design topic 16 for revision.
sidebar:
  label: '16. Writing a driver for Linux'
  order: 16
---

- A driver declares the numbers it accepts; the kernel calls `probe` when one appears.
- In `probe`, the `/dev` file is created **last**. Whatever starts with `devm_` or `pcim_` is released by itself.
- Registers are used with `ioread32` and `iowrite32`, never with `*p`.
- `read` copies at most what is asked and returns 0 at the end; `write` trusts nothing.
- `ioctl`: direction, size, letter and number in 32 bits. Unknown command: `-ENOTTY`.
- When serving the interrupt: was it me?, quiet the device, note it down and wake up. No sleeping.
- `wait_event_interruptible` loses no notices and can be cut short by a signal.
- It is tested in a virtual machine.
