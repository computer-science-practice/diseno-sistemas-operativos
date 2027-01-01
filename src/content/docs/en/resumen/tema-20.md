---
title: 'Topic 20. Real systems: FAT, ext4, NTFS and Btrfs'
description: Summary of Operating System Design topic 20 for revision.
sidebar:
  label: '20. Real systems: FAT, ext4, NTFS and Btrfs'
  order: 20
---

- **FAT32**: chain in a table, 32-byte entries in the folder. No permissions and no journal; files under 4 GiB. Clusters start at 2.
- **exFAT**: without that limit, with a bitmap and a mark for contiguous files.
- **ext4**: superblock with copies in group 1 and powers of 3, 5 and 7; groups, extents and journal.
- **NTFS**: everything is a file; a 1 KiB row per file in the **MFT**, with attributes inside or outside; runs.
- **Btrfs**: everything in sorted trees; never overwrites; checksums, snapshots, subvolumes and copies on several disks.
- The same `open` works for all thanks to **VFS**.
