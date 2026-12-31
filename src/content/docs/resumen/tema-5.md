---
title: 'Tema 5. Compilar Linux y escribir un módulo'
description: Resumen del tema 5 de Diseño de Sistemas Operativos para repasar.
sidebar:
  label: '5. Compilar Linux y escribir un módulo'
  order: 5
---

- `y` dentro, `m` módulo, `n` nada. Si algo es `y`, lo que necesita también.
- `make -j8`, `make modules_install`, `make install` y reiniciar, sin borrar el núcleo anterior.
- Módulo: `module_init` y `module_exit`. Si la primera devuelve un error, no se carga.
- `insmod` carga un archivo; `modprobe`, también lo que necesita. `rmmod`, solo si no se usa.
- `module_param(nombre, tipo, permisos)`; se cambia en `/sys/module/…/parameters/`.
- Un archivo de `/proc` es una función que se ejecuta al leerlo.
- Si algo falla al empezar, se **deshace al revés** con `goto`.
- *Tainted*: 1 no libre, 128 oops, 4096 de fuera, 8192 sin firmar.
- Oops: `pc` dice dónde; `Call trace`, cómo se llegó.
