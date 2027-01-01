---
title: 'Topic 15. Buffers, and synchronous and asynchronous operations'
description: Summary of Operating System Design topic 15 for revision.
sidebar:
  label: '15. Buffers, and synchronous and asynchronous operations'
  order: 15
---

- Per block: with no buffer, T + C; with one, max(T, C) + M; with two, max(T, C + M).
- Buffer to hold out a delay = speed · delay.
- Writing part of a block means **reading** it first.
- **Readahead**: groups of 4, 8, 16, 32, 32… pages while reading in a row.
- **Delayed writing**: after 30 s, or earlier if dirty data goes above 10%; at 20% writers are slowed down.
- **Blocking**: whether it puts you to sleep. **Synchronous**: whether it is done on return.
- `epoll` says "you can now"; `io_uring`, "it is done". With files, `epoll` is useless.
- Until notice arrives, the buffer of an asynchronous operation is not touched.
