---
title: Operating System Design
description: Study material for understanding how an operating system is built inside (kernel, scheduling, memory, drivers, file systems and synchronisation on Linux) for Computer Science degree students.
tableOfContents: false
---

You type `ls` and some names come out. Underneath, the processor has changed privileges, someone has chosen which process goes on, thousands of addresses
have been translated and a driver has talked to the disk. In this subject the operating system is opened up to see how it is built.

It has six parts: the **kernel**, how you get into it and how it boots; **processes** and scheduling; **memory**; **input and output** and its
drivers; **file systems**; and **concurrency** inside the kernel itself.

The example is Linux. Short pieces of its code are read and, in the projects, a module and a driver are written which run in a small virtual machine,
without touching your computer. Radio Marejada, the station that cannot stop playing, appears again, now seen from below.

You need to have studied [Operating Systems](https://computer-science-practice.github.io/sistemas-operativos/en/), which teaches how to use all this from
the outside, and [Computer Organisation](https://computer-science-practice.github.io/estructura-computadores/en/), for the processor, the cache and
interrupts.

Depending on the university, this subject has other names, such as "Ampliación de Sistemas Operativos" or "Sistemas Operativos II" in Spanish. The content
may also vary: compare it with the syllabus of your own course.

## What you will find

- **Lessons**: the full explanation of each topic, with worked examples, code and drawings.
- **Concepts**: one card per definition, rule or method. Linked terms in the text open a small window
  with the definition, without leaving the page.
- **Summary**: each topic on one page, for revision.
- **[Exercises](ejercicios/)**: 60 or 100 per topic, easy, intermediate and hard, with hints and instant checking. Many are about working
  things out and filling in tables. Each topic also has an exam.
- **[Quick practice](practica-rapida/)**: random exercises one at a time, for when you have a
  moment. You choose the topics and the level, and stop whenever you want.
- **[Final exam](examen-final/)**: ten intermediate and hard questions from the topics you
  choose, without knowing which topic each one comes from.
- **[Simulator](simulador/)**: you type some processes or some memory accesses and see, step by step, what each algorithm does.
- **[Projects](proyectos/)**: a module and a driver for Linux, in C, with tests and a solution.
- **[Resources](recursos/)**: open books, videos and free tools.
- **[References](referencias/)**: where the material comes from, with the subject's bibliography.


Each topic builds on the previous ones, so it is best to follow the order.

## The topics

### The kernel

1. [How a kernel is organised](temario/tema-1/) · [summary](resumen/tema-1/) · [exercises](ejercicios/tema-1/) · [exam](ejercicios/tema-1/examen/)
2. [What the processor provides: privileges, clock and protection](temario/tema-2/) · [summary](resumen/tema-2/) · [exercises](ejercicios/tema-2/) · [exam](ejercicios/tema-2/examen/)
3. [Entering the kernel, from the inside](temario/tema-3/) · [summary](resumen/tema-3/) · [exercises](ejercicios/tema-3/) · [exam](ejercicios/tema-3/examen/)
4. [Booting](temario/tema-4/) · [summary](resumen/tema-4/) · [exercises](ejercicios/tema-4/) · [exam](ejercicios/tema-4/examen/)
5. [Compiling Linux and writing a module](temario/tema-5/) · [summary](resumen/tema-5/) · [exercises](ejercicios/tema-5/) · [exam](ejercicios/tema-5/examen/)

### Processes

6. [How a process is stored and the context switch](temario/tema-6/) · [summary](resumen/tema-6/) · [exercises](ejercicios/tema-6/) · [exam](ejercicios/tema-6/examen/)
7. [Scheduling: measuring and first algorithms](temario/tema-7/) · [summary](resumen/tema-7/) · [exercises](ejercicios/tema-7/) · [exam](ejercicios/tema-7/examen/)
8. [Priorities, time slices and multilevel queues](temario/tema-8/) · [summary](resumen/tema-8/) · [exercises](ejercicios/tema-8/) · [exam](ejercicios/tema-8/examen/)
9. [Several processors and the Linux scheduler](temario/tema-9/) · [summary](resumen/tema-9/) · [exercises](ejercicios/tema-9/) · [exam](ejercicios/tema-9/examen/)

### Memory

10. [Page tables and the TLB](temario/tema-10/) · [summary](resumen/tema-10/) · [exercises](ejercicios/tema-10/) · [exam](ejercicios/tema-10/examen/)
11. [Replacement algorithms](temario/tema-11/) · [summary](resumen/tema-11/) · [exercises](ejercicios/tema-11/) · [exam](ejercicios/tema-11/examen/)
12. [How much memory to give each process](temario/tema-12/) · [summary](resumen/tema-12/) · [exercises](ejercicios/tema-12/) · [exam](ejercicios/tema-12/examen/)
13. [The kernel's own memory](temario/tema-13/) · [summary](resumen/tema-13/) · [exercises](ejercicios/tema-13/) · [exam](ejercicios/tema-13/examen/)

### Input and output

14. [The layers of input and output](temario/tema-14/) · [summary](resumen/tema-14/) · [exercises](ejercicios/tema-14/) · [exam](ejercicios/tema-14/examen/)
15. [Buffers, and synchronous and asynchronous operations](temario/tema-15/) · [summary](resumen/tema-15/) · [exercises](ejercicios/tema-15/) · [exam](ejercicios/tema-15/examen/)
16. [Writing a driver for Linux](temario/tema-16/) · [summary](resumen/tema-16/) · [exercises](ejercicios/tema-16/) · [exam](ejercicios/tema-16/examen/)

### Files

17. [Disks, SSDs and RAID](temario/tema-17/) · [summary](resumen/tema-17/) · [exercises](ejercicios/tema-17/) · [exam](ejercicios/tema-17/examen/)
18. [How space is allocated](temario/tema-18/) · [summary](resumen/tema-18/) · [exercises](ejercicios/tema-18/) · [exam](ejercicios/tema-18/examen/)
19. [Performance and reliability](temario/tema-19/) · [summary](resumen/tema-19/) · [exercises](ejercicios/tema-19/) · [exam](ejercicios/tema-19/examen/)
20. [Real systems: FAT, ext4, NTFS and Btrfs](temario/tema-20/) · [summary](resumen/tema-20/) · [exercises](ejercicios/tema-20/) · [exam](ejercicios/tema-20/examen/)

### Concurrency

21. [Synchronising inside the kernel](temario/tema-21/) · [summary](resumen/tema-21/) · [exercises](ejercicios/tema-21/) · [exam](ejercicios/tema-21/examen/)
22. [Critical regions and monitors](temario/tema-22/) · [summary](resumen/tema-22/) · [exercises](ejercicios/tema-22/) · [exam](ejercicios/tema-22/examen/)
23. [Deadlocks in depth](temario/tema-23/) · [summary](resumen/tema-23/) · [exercises](ejercicios/tema-23/) · [exam](ejercicios/tema-23/examen/)

