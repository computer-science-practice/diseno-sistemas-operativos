---
title: 'Topic 1. How a kernel is organised'
description: Summary of Operating System Design topic 1 for revision.
sidebar:
  label: '1. How a kernel is organised'
  order: 1
---

- The kernel runs because of a **call or exception**, an **interrupt** (it cannot wait) or in a **kernel thread**.
- No C library, a **16 KiB stack**, no decimals, and a failure affects everyone.
- **Fixed point**: the number times a factor; when multiplying two, divide once.
- **Layers**: each uses those below; the trouble is who goes below.
- **Microkernel**: 2 messages per server. **Exokernel**: it only shares out. **Unikernel**: a program and its system together.
- **Operations table**: function pointers; `NULL` if one is missing.
- Loading a module: first, those it uses. Removing it: the other way round.
- `arch/` processor · `kernel/` processes · `mm/` memory · `fs/` files · `drivers/` drivers.
- System calls do not change; the inside does.
