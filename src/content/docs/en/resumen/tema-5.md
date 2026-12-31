---
title: 'Topic 5. Compiling Linux and writing a module'
description: Summary of Operating System Design topic 5 for revision.
sidebar:
  label: '5. Compiling Linux and writing a module'
  order: 5
---

- `y` built in, `m` module, `n` nothing. If something is `y`, so is what it needs.
- `make -j8`, `make modules_install`, `make install` and restart, without deleting the previous kernel.
- Module: `module_init` and `module_exit`. If the first returns an error, it is not loaded.
- `insmod` loads a file; `modprobe`, also what it needs. `rmmod`, only if not in use.
- `module_param(name, type, permissions)`; changed in `/sys/module/…/parameters/`.
- A file in `/proc` is a function that runs when it is read.
- If something fails at the start, it is **undone in reverse** with `goto`.
- Tainted: 1 not free, 128 oops, 4096 from outside, 8192 unsigned.
- Oops: `pc` says where; `Call trace`, how it got there.
