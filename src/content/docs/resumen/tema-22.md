---
title: 'Tema 22. Regiones críticas y monitores'
description: Resumen del tema 22 de Diseño de Sistemas Operativos para repasar.
sidebar:
  label: '22. Regiones críticas y monitores'
  order: 22
---

- Probar no demuestra: se recorren **todos los estados** o se busca un **invariante**.
- **Seguridad**: nunca pasa lo malo. **Viveza**: al final pasa lo bueno.
- Para *n* hilos: **panadería**; para que nadie pase hambre, el que sale elige por turno.
- **Comparar y cambiar**: leer, calcular y probar. Cuidado con **ABA**.
- Semáforo por dentro: número, cola y un cerrojo de giro corto. Negativo: cuántos esperan.
- Mutex: 0, 1 o 2; solo se llama al núcleo si hay que esperar.
- Monitor: el que avisa **sigue**, así que se mira con `while`. Una condición por motivo de espera.
- Si no se sabe a quién le sirve el aviso, se avisa a todos.
- No llamar a otro monitor con el propio cerrado.
