---
title: 'Topic 19. Performance and reliability'
description: Summary of Operating System Design topic 19 for revision.
sidebar:
  label: '19. Performance and reliability'
  order: 19
---

- Opening a path with n folders, counting the root: 2n + 1 reads. The **name cache** saves them.
- Creating a file is several writes, and the disk only guarantees one sector.
- `fsck` checks the whole disk: slow, and it only fixes the tables.
- Never point to something not yet written.
- **Journal**: blocks, commit mark, each to its place. On boot, whatever has a mark is replayed.
- `ordered`: data in its place and then the tables to the journal.
- **Never overwrite**: a new path up to the root is written and one sector is changed.
- **Snapshot**: not releasing the old data. It is not a backup.
- Backups: full, incremental and differential. The 3-2-1 rule, and test them.
- Availability = between failures / (between failures + repair).
