---
title: 'Topic 22. Critical regions and monitors'
description: Summary of Operating System Design topic 22 for revision.
sidebar:
  label: '22. Critical regions and monitors'
  order: 22
---

- Testing does not prove: go through **all the states** or look for an **invariant**.
- **Safety**: the bad thing never happens. **Liveness**: the good thing happens in the end.
- For *n* threads: **bakery**; so that nobody goes hungry, the one leaving chooses by turns.
- **Compare and swap**: read, compute and try. Beware of **ABA**.
- Semaphore on the inside: number, queue and a brief spinlock. Negative: how many are waiting.
- Mutex: 0, 1 or 2; the kernel is only called if waiting is needed.
- Monitor: the signaller **continues**, so check with `while`. One condition per reason for waiting.
- If it is not known who the signal is useful to, signal everyone.
- Do not call another monitor while holding your own.
