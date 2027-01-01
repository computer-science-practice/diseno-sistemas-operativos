---
title: 'Topic 18. How space is allocated'
description: Summary of Operating System Design topic 18 for revision.
sidebar:
  label: '18. How space is allocated'
  order: 18
---

- Free blocks: **list** (fast, no order), **bitmap** (neighbours can be seen) or **trees of gaps**.
- One bitmap block covers 32,768 blocks: 128 MiB. That is the size of an ext4 **group**.
- Inode next to its folder; data next to its inode; folders spread out.
- To avoid splitting files: reserve extra, choose late and leave free space.
- **Extent**: from which file block, how many and from which disk block. 4 in the inode, 340 per block.
- **Holes** take up nothing. With `--reflink`, two files share blocks until one changes.
- Large folders are searched with a tree by the hash of the name.
- On average, each file wastes half a block.
