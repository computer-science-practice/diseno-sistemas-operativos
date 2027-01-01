---
title: 'Topic 23. Deadlocks in depth'
description: Summary of Operating System Design topic 23 for revision.
sidebar:
  label: '23. Deadlocks in depth'
  order: 23
---

- With **n × (k − 1) + 1** copies there is never a deadlock.
- **Detecting**: remove those that can finish with what they ask for *now*; those left are trapped.
- **Avoiding**: the same with what they *could* ask for. If granting it is not safe, wait.
- On cancelling, also count how many times each has been cancelled already.
- The **order** works because whoever holds the highest number can always go on.
- By **age**: wait-die, or wound-wait. On repeating, the time is kept.
- There are also deadlocks with **messages** and with **memory** itself.
- lockdep looks for circles between **classes** of locks.
