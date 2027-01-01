# Operating System Design

The Operating System Design course of **Computer Science Practice**, a project with study material
for the Computer Engineering degree. It explains how an operating system is built inside, with Linux
as the example: the kernel, booting, scheduling, memory, drivers, file systems and synchronisation.
The content follows the curricula of Spanish universities.

Website: https://computer-science-practice.github.io/diseno-sistemas-operativos/en/

## Content

| Section | What it includes |
|---|---|
| Lessons | A full explanation of each topic, with programs and figures. |
| Concepts | One card per concept. |
| Summary | A condensed version of each topic, for revision. |
| Exercises | Between 60 and 100 per topic, at three levels, with hints and instant marking, and an exam per topic. |
| Quick practice | Random exercises one at a time, from the topics and levels you choose. |
| Final exam | Ten random questions from the topics you choose. |
| Simulator | Processor scheduling and page replacement, step by step and with your own data. |
| Projects | A Linux module and a device driver, in C, to write on your own computer, with tests and a solution. |
| Resources | Videos, open books and external tools. |
| References | Where the material comes from, with the subject's bibliography. |

Everything is available in Spanish and English. Spanish is the reference version.

## Syllabus

Twenty-three topics in six blocks:

**The kernel**

1. [How a kernel is organised](https://computer-science-practice.github.io/diseno-sistemas-operativos/en/temario/tema-1/)
2. [What the processor provides: privileges, clock and protection](https://computer-science-practice.github.io/diseno-sistemas-operativos/en/temario/tema-2/)
3. [Entering the kernel, from the inside](https://computer-science-practice.github.io/diseno-sistemas-operativos/en/temario/tema-3/)
4. [Booting](https://computer-science-practice.github.io/diseno-sistemas-operativos/en/temario/tema-4/)
5. [Compiling Linux and writing a module](https://computer-science-practice.github.io/diseno-sistemas-operativos/en/temario/tema-5/)

**Processes**

6. [How a process is stored and the context switch](https://computer-science-practice.github.io/diseno-sistemas-operativos/en/temario/tema-6/)
7. [Scheduling: measuring and first algorithms](https://computer-science-practice.github.io/diseno-sistemas-operativos/en/temario/tema-7/)
8. [Priorities, time slices and multilevel queues](https://computer-science-practice.github.io/diseno-sistemas-operativos/en/temario/tema-8/)
9. [Several processors and the Linux scheduler](https://computer-science-practice.github.io/diseno-sistemas-operativos/en/temario/tema-9/)

**Memory**

10. [Page tables and the TLB](https://computer-science-practice.github.io/diseno-sistemas-operativos/en/temario/tema-10/)
11. [Replacement algorithms](https://computer-science-practice.github.io/diseno-sistemas-operativos/en/temario/tema-11/)
12. [How much memory to give each process](https://computer-science-practice.github.io/diseno-sistemas-operativos/en/temario/tema-12/)
13. [The kernel's own memory](https://computer-science-practice.github.io/diseno-sistemas-operativos/en/temario/tema-13/)

**Input and output**

14. [The layers of input and output](https://computer-science-practice.github.io/diseno-sistemas-operativos/en/temario/tema-14/)
15. [Buffers, and synchronous and asynchronous operations](https://computer-science-practice.github.io/diseno-sistemas-operativos/en/temario/tema-15/)
16. [Writing a driver for Linux](https://computer-science-practice.github.io/diseno-sistemas-operativos/en/temario/tema-16/)

**Files**

17. [Disks, SSDs and RAID](https://computer-science-practice.github.io/diseno-sistemas-operativos/en/temario/tema-17/)
18. [How space is allocated](https://computer-science-practice.github.io/diseno-sistemas-operativos/en/temario/tema-18/)
19. [Performance and reliability](https://computer-science-practice.github.io/diseno-sistemas-operativos/en/temario/tema-19/)
20. [Real systems: FAT, ext4, NTFS and Btrfs](https://computer-science-practice.github.io/diseno-sistemas-operativos/en/temario/tema-20/)

**Concurrency**

21. [Synchronising inside the kernel](https://computer-science-practice.github.io/diseno-sistemas-operativos/en/temario/tema-21/)
22. [Critical regions and monitors](https://computer-science-practice.github.io/diseno-sistemas-operativos/en/temario/tema-22/)
23. [Deadlocks in depth](https://computer-science-practice.github.io/diseno-sistemas-operativos/en/temario/tema-23/)

## Structure

```
src/content/docs/        ← pages in Spanish
src/content/docs/en/     ← the same pages in English
src/content/conceptos/   ← concept cards (one YAML file each, in both languages)
src/content/ejercicios/  ← exercises (one YAML file each, in both languages)
astro.config.mjs         ← course configuration
```

The figures are drawn at build time, from the data written in the lessons and the exercises. The
shared configuration, header, footer and deployment come from the shared
[toolkit](https://github.com/computer-science-practice/toolkit) repository.

## Deployment

Changes go in through pull requests: `main` is protected and only what passes the tests, the build
and the site checks, which run automatically on every pull request, can be merged. Every merge into
`main` publishes the site to GitHub Pages automatically.

## Licence

- **Content** (everything in `src/content/`: lessons, concepts, summaries, exercises and
  exams): [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.en)
  ([legal code](LICENSE-CONTENT)). You may share and adapt it with credit to Computer Science
  Practice, for non-commercial purposes and under the same licence.
- **Code** (everything else): [MIT licence](LICENSE).
