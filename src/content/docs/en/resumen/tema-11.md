---
title: 'Topic 11. Replacement algorithms'
description: Summary of Operating System Design topic 11 for revision.
sidebar:
  label: '11. Replacement algorithms'
  order: 11
---

- **Optimal**: throws out the one that will take longest to come back. It cannot be done; it is for comparing.
- **Distance** in the LRU stack: LRU with $n$ frames faults if it is greater than $n$ or it is the first time.
- In a **stack algorithm** (LRU, optimal), more frames never give more faults.
- **Clock**: with R at 1, it is set to 0 and passed over; with R at 0, it leaves.
- With M, the order for throwing out is (0,0), (0,1), (1,0), (1,1).
- **Ageing**: counter shifted right and R in on the left.
- LRU always faults in a loop that does not fit, and a long read spoils it.
- Linux separates what is used once: **inactive** and **active** lists, or **generations**.
- The **reverse map** leads from a frame to all the tables that have it.
