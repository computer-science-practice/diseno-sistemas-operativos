---
title: 'Topic 14. The layers of input and output'
description: Summary of Operating System Design topic 14 for revision.
sidebar:
  label: '14. The layers of input and output'
  order: 14
---

- Path of a `read`: VFS, page cache, file system, block layer and driver.
- **Major**: which driver. **Minor**: which of its devices.
- Each bus binds devices and drivers by comparing numbers; `probe` sets up the device.
- The block layer **merges** requests in a row. Sectors are counted as 512 bytes.
- Requests per second = those in progress at once / what each takes.
- **Ring**: pending = (c − d) mod N; N − 1 fit.
- With many requests, interrupts are grouped, or turned off and the device is polled.
- A block device can be put on top of another: encryption, volumes, RAID.
- The network is separate: it has no file in `/dev`.
