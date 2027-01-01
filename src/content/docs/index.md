---
title: Diseño de Sistemas Operativos
description: Material de refuerzo para entender cómo está hecho un sistema operativo por dentro (núcleo, planificación, memoria, controladores, sistemas de archivos y sincronización en Linux) para el Grado en Ingeniería Informática.
tableOfContents: false
---

Escribes `ls` y salen unos nombres. Por debajo, el procesador ha cambiado de privilegios, alguien ha elegido qué proceso sigue, se han traducido miles
de direcciones y un controlador ha hablado con el disco. En esta asignatura se abre el sistema operativo y se mira cómo está hecho.

Tiene seis partes: el **núcleo**, cómo se entra en él y cómo arranca; los **procesos** y la planificación; la **memoria**; la **entrada y salida** y
sus controladores; los **sistemas de archivos**, y la **concurrencia** dentro del propio núcleo.

El ejemplo es Linux. Se leen trozos cortos de su código y, en los proyectos, se escriben un módulo y un controlador que funcionan en una máquina virtual
pequeña, sin tocar tu ordenador. Aparece otra vez Radio Marejada, la emisora que no puede dejar de sonar, vista ahora desde abajo.

Hace falta haber estudiado [Sistemas Operativos](https://computer-science-practice.github.io/sistemas-operativos/), que enseña a usar todo esto desde
fuera, y [Estructura de Computadores](https://computer-science-practice.github.io/estructura-computadores/), por el procesador, la caché y las
interrupciones.

Según la universidad, esta materia tiene otros nombres, como "Ampliación de Sistemas Operativos" o "Sistemas Operativos II". El contenido también puede
variar: compáralo con la guía docente de la tuya.

## Qué vas a encontrar

- **Temario**: la explicación completa de cada tema, con ejemplos resueltos, código y dibujos.
- **Conceptos**: una ficha por definición, regla o método. Los términos enlazados del texto abren
  una ventanita con la definición, sin salir de la página.
- **Resumen**: cada tema en una página, para repasar.
- **[Ejercicios](ejercicios/)**: 60 o 100 por tema, de nivel fácil, medio y difícil, con pistas y corrección al momento. Muchos son de
  calcular y completar tablas. Cada tema tiene además un examen.
- **[Práctica rápida](practica-rapida/)**: ejercicios al azar de uno en uno, para un rato suelto.
  Eliges los temas y el nivel, y lo dejas cuando quieras.
- **[Examen final](examen-final/)**: diez preguntas de nivel medio y difícil de los temas que
  elijas, sin saber de cuál es cada una.
- **[Simulador](simulador/)**: escribes unos procesos o unos accesos a memoria y ves, paso a paso, qué hace cada algoritmo.
- **[Proyectos](proyectos/)**: un módulo y un controlador para Linux, en C, con pruebas y solución.
- **[Recursos](recursos/)**: libros abiertos, vídeos y herramientas gratuitas.
- **[Referencias](referencias/)**: de dónde sale el material, con la bibliografía de la asignatura.


Cada tema se apoya en los anteriores, así que lo mejor es seguir el orden.

## Los temas

### El núcleo

1. [Cómo se organiza un núcleo](temario/tema-1/) · [resumen](resumen/tema-1/) · [ejercicios](ejercicios/tema-1/) · [examen](ejercicios/tema-1/examen/)
2. [Lo que pone el procesador: privilegios, reloj y protección](temario/tema-2/) · [resumen](resumen/tema-2/) · [ejercicios](ejercicios/tema-2/) · [examen](ejercicios/tema-2/examen/)
3. [Entrar en el núcleo por dentro](temario/tema-3/) · [resumen](resumen/tema-3/) · [ejercicios](ejercicios/tema-3/) · [examen](ejercicios/tema-3/examen/)
4. [El arranque](temario/tema-4/) · [resumen](resumen/tema-4/) · [ejercicios](ejercicios/tema-4/) · [examen](ejercicios/tema-4/examen/)
5. [Compilar Linux y escribir un módulo](temario/tema-5/) · [resumen](resumen/tema-5/) · [ejercicios](ejercicios/tema-5/) · [examen](ejercicios/tema-5/examen/)

### Procesos

6. [Cómo se guarda un proceso y el cambio de contexto](temario/tema-6/) · [resumen](resumen/tema-6/) · [ejercicios](ejercicios/tema-6/) · [examen](ejercicios/tema-6/examen/)
7. [Planificar: medir y primeros algoritmos](temario/tema-7/) · [resumen](resumen/tema-7/) · [ejercicios](ejercicios/tema-7/) · [examen](ejercicios/tema-7/examen/)
8. [Prioridades, turnos y colas de varios niveles](temario/tema-8/) · [resumen](resumen/tema-8/) · [ejercicios](ejercicios/tema-8/) · [examen](ejercicios/tema-8/examen/)
9. [Varios procesadores y el planificador de Linux](temario/tema-9/) · [resumen](resumen/tema-9/) · [ejercicios](ejercicios/tema-9/) · [examen](ejercicios/tema-9/examen/)

### Memoria

10. [Tablas de páginas y TLB](temario/tema-10/) · [resumen](resumen/tema-10/) · [ejercicios](ejercicios/tema-10/) · [examen](ejercicios/tema-10/examen/)
11. [Algoritmos de reemplazo](temario/tema-11/) · [resumen](resumen/tema-11/) · [ejercicios](ejercicios/tema-11/) · [examen](ejercicios/tema-11/examen/)
12. [Cuánta memoria dar a cada proceso](temario/tema-12/) · [resumen](resumen/tema-12/) · [ejercicios](ejercicios/tema-12/) · [examen](ejercicios/tema-12/examen/)
13. [La memoria del propio núcleo](temario/tema-13/) · [resumen](resumen/tema-13/) · [ejercicios](ejercicios/tema-13/) · [examen](ejercicios/tema-13/examen/)

### Entrada y salida

14. [Las capas de la entrada y salida](temario/tema-14/) · [resumen](resumen/tema-14/) · [ejercicios](ejercicios/tema-14/) · [examen](ejercicios/tema-14/examen/)
15. [Memorias intermedias, y operaciones síncronas y asíncronas](temario/tema-15/) · [resumen](resumen/tema-15/) · [ejercicios](ejercicios/tema-15/) · [examen](ejercicios/tema-15/examen/)
16. [Escribir un controlador para Linux](temario/tema-16/) · [resumen](resumen/tema-16/) · [ejercicios](ejercicios/tema-16/) · [examen](ejercicios/tema-16/examen/)

### Archivos

17. [Discos, SSD y RAID](temario/tema-17/) · [resumen](resumen/tema-17/) · [ejercicios](ejercicios/tema-17/) · [examen](ejercicios/tema-17/examen/)
18. [Cómo se reparte el espacio](temario/tema-18/) · [resumen](resumen/tema-18/) · [ejercicios](ejercicios/tema-18/) · [examen](ejercicios/tema-18/examen/)
19. [Rendimiento y fiabilidad](temario/tema-19/) · [resumen](resumen/tema-19/) · [ejercicios](ejercicios/tema-19/) · [examen](ejercicios/tema-19/examen/)
20. [Sistemas reales: FAT, ext4, NTFS y Btrfs](temario/tema-20/) · [resumen](resumen/tema-20/) · [ejercicios](ejercicios/tema-20/) · [examen](ejercicios/tema-20/examen/)

### Concurrencia

21. [Sincronizar dentro del núcleo](temario/tema-21/) · [resumen](resumen/tema-21/) · [ejercicios](ejercicios/tema-21/) · [examen](ejercicios/tema-21/examen/)
22. [Regiones críticas y monitores](temario/tema-22/) · [resumen](resumen/tema-22/) · [ejercicios](ejercicios/tema-22/) · [examen](ejercicios/tema-22/examen/)
23. [Interbloqueos a fondo](temario/tema-23/) · [resumen](resumen/tema-23/) · [ejercicios](ejercicios/tema-23/) · [examen](ejercicios/tema-23/examen/)

