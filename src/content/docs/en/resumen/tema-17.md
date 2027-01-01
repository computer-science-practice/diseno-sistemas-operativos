---
title: 'Topic 17. Disks, SSDs and RAID'
description: Summary of Operating System Design topic 17 for revision.
sidebar:
  label: '17. Disks, SSDs and RAID'
  order: 17
---

- A request to a spinning disk: seek + half a turn + size / speed. Asking for a lot at once is what helps most.
- **SSTF**, the nearest: travels little and may leave someone unserved. **SCAN** and **LOOK** sweep both ways; **C-SCAN** and **C-LOOK**, one way.
- **SSD**: written by pages, erased by blocks and never overwritten.
- Amplification = (asked + copied) / asked = 1 / (1 − u).
- **RAID 0**, striping; **1**, mirroring; **5**, one parity; **6**, two; **10**, striping across pairs.
- Parity = XOR of the data. A small write in RAID 5 is 4 operations.
- Rebuilding = size / speed: hours.
- RAID does not replace backups.
