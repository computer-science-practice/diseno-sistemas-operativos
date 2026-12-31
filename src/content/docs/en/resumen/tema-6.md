---
title: 'Topic 6. How a process is stored and the context switch'
description: Summary of Operating System Design topic 6 for revision.
sidebar:
  label: '6. How a process is stored and the context switch'
  order: 6
---

- Each thread has its `task_struct`: state, numbers, pointers to memory and files, registers.
- `pid` belongs to each thread; **`tgid`**, to the process (what `getpid` gives). Threads share `mm` and `files`.
- Lists with the node inside: `container_of` **subtracts** the distance to reach the record.
- R: running or ready. S: asleep. **D**: asleep and deaf to signals. T: stopped. Z: zombie.
- Sleeping well: sign up, **then** check the condition and then `schedule`, in a loop.
- A forced switch is marked and made on leaving the kernel.
- Switch: page table, six registers, **`rsp`** and `ret`.
- `fork` sets up the child's stack, with `rax` at 0.
- A kernel thread has no `mm`: it uses the table on loan.
