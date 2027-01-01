# Diseño de Sistemas Operativos

Asignatura de Diseño de Sistemas Operativos de **Computer Science Practice**, un proyecto con
material de refuerzo para el Grado en Ingeniería Informática. Explica cómo está hecho un sistema
operativo por dentro, con Linux como ejemplo: el núcleo, el arranque, la planificación, la memoria,
los controladores, los sistemas de archivos y la sincronización. El contenido sigue los planes de
estudio de las universidades españolas.

Web: https://computer-science-practice.github.io/diseno-sistemas-operativos/

## Contenido

| Sección | Qué incluye |
|---|---|
| Temario | Explicación completa de cada tema, con programas y figuras. |
| Conceptos | Una ficha por concepto. |
| Resumen | Versión condensada de cada tema, para repasar. |
| Ejercicios | Entre 60 y 100 por tema, de tres niveles, con pistas y corrección al momento, y un examen por tema. |
| Práctica rápida | Ejercicios al azar de uno en uno, de los temas y niveles que elijas. |
| Examen final | Diez preguntas al azar de los temas que elijas. |
| Simulador | El reparto del procesador y el reemplazo de páginas, paso a paso y con tus datos. |
| Proyectos | Un módulo de Linux y un controlador de dispositivo, en C, para hacer en tu ordenador, con pruebas y solución. |
| Recursos | Vídeos, libros abiertos y herramientas externas. |
| Referencias | De dónde sale el material, con la bibliografía de la asignatura. |

Todo está en español y en inglés. El español es la versión de referencia.

## Temario

Veintitrés temas en seis bloques:

**El núcleo**

1. [Cómo se organiza un núcleo](https://computer-science-practice.github.io/diseno-sistemas-operativos/temario/tema-1/)
2. [Lo que pone el procesador: privilegios, reloj y protección](https://computer-science-practice.github.io/diseno-sistemas-operativos/temario/tema-2/)
3. [Entrar en el núcleo por dentro](https://computer-science-practice.github.io/diseno-sistemas-operativos/temario/tema-3/)
4. [El arranque](https://computer-science-practice.github.io/diseno-sistemas-operativos/temario/tema-4/)
5. [Compilar Linux y escribir un módulo](https://computer-science-practice.github.io/diseno-sistemas-operativos/temario/tema-5/)

**Procesos**

6. [Cómo se guarda un proceso y el cambio de contexto](https://computer-science-practice.github.io/diseno-sistemas-operativos/temario/tema-6/)
7. [Planificar: medir y primeros algoritmos](https://computer-science-practice.github.io/diseno-sistemas-operativos/temario/tema-7/)
8. [Prioridades, turnos y colas de varios niveles](https://computer-science-practice.github.io/diseno-sistemas-operativos/temario/tema-8/)
9. [Varios procesadores y el planificador de Linux](https://computer-science-practice.github.io/diseno-sistemas-operativos/temario/tema-9/)

**Memoria**

10. [Tablas de páginas y TLB](https://computer-science-practice.github.io/diseno-sistemas-operativos/temario/tema-10/)
11. [Algoritmos de reemplazo](https://computer-science-practice.github.io/diseno-sistemas-operativos/temario/tema-11/)
12. [Cuánta memoria dar a cada proceso](https://computer-science-practice.github.io/diseno-sistemas-operativos/temario/tema-12/)
13. [La memoria del propio núcleo](https://computer-science-practice.github.io/diseno-sistemas-operativos/temario/tema-13/)

**Entrada y salida**

14. [Las capas de la entrada y salida](https://computer-science-practice.github.io/diseno-sistemas-operativos/temario/tema-14/)
15. [Memorias intermedias, y operaciones síncronas y asíncronas](https://computer-science-practice.github.io/diseno-sistemas-operativos/temario/tema-15/)
16. [Escribir un controlador para Linux](https://computer-science-practice.github.io/diseno-sistemas-operativos/temario/tema-16/)

**Archivos**

17. [Discos, SSD y RAID](https://computer-science-practice.github.io/diseno-sistemas-operativos/temario/tema-17/)
18. [Cómo se reparte el espacio](https://computer-science-practice.github.io/diseno-sistemas-operativos/temario/tema-18/)
19. [Rendimiento y fiabilidad](https://computer-science-practice.github.io/diseno-sistemas-operativos/temario/tema-19/)
20. [Sistemas reales: FAT, ext4, NTFS y Btrfs](https://computer-science-practice.github.io/diseno-sistemas-operativos/temario/tema-20/)

**Concurrencia**

21. [Sincronizar dentro del núcleo](https://computer-science-practice.github.io/diseno-sistemas-operativos/temario/tema-21/)
22. [Regiones críticas y monitores](https://computer-science-practice.github.io/diseno-sistemas-operativos/temario/tema-22/)
23. [Interbloqueos a fondo](https://computer-science-practice.github.io/diseno-sistemas-operativos/temario/tema-23/)

## Estructura

```
src/content/docs/        ← páginas en español
src/content/docs/en/     ← las mismas páginas en inglés
src/content/conceptos/   ← fichas de concepto (una por archivo YAML, en los dos idiomas)
src/content/ejercicios/  ← ejercicios (uno por archivo YAML, en los dos idiomas)
astro.config.mjs         ← configuración de la asignatura
```

Las figuras se dibujan al compilar, a partir de los datos escritos en el temario y en los
ejercicios. La configuración común, el encabezado, el pie y el despliegue vienen del repositorio
compartido [toolkit](https://github.com/computer-science-practice/toolkit).

## Despliegue

Los cambios entran por pull request: `main` está protegida y solo se une lo que pasa las pruebas,
la compilación y las comprobaciones de la web, que se lanzan solas en cada pull request. Cada unión a
`main` publica la web en GitHub Pages automáticamente.

## Licencia

- **Contenido** (todo lo que hay en `src/content/`: temario, conceptos, resúmenes, ejercicios y
  exámenes): [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.es)
  ([texto legal](LICENSE-CONTENT)). Puedes compartirlo y adaptarlo citando a Computer Science
  Practice, sin fines comerciales y con la misma licencia.
- **Código** (el resto): [licencia MIT](LICENSE).
