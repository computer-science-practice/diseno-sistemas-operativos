---
title: 'Tema 13. La memoria del propio núcleo'
description: Resumen del tema 13 de Diseño de Sistemas Operativos para repasar.
sidebar:
  label: '13. La memoria del propio núcleo'
  order: 13
---

- La memoria del núcleo **no va al área de intercambio**, y su pila es de 16 KiB y no crece.
- **Mapa directo**: toda la memoria física a la vista; pasar de una dirección a otra es sumar.
- **Compañeros**: bloques de $2^k$ páginas. Se parten por la mitad al dar y se unen al soltar. Compañero = página ^ $2^k$.
- **Caché de objetos**: bloques de páginas cortados en piezas iguales. `kmalloc` usa cachés de tamaños fijos, hasta 8 KiB.
- `GFP_KERNEL` puede dormir; `GFP_ATOMIC`, no. Siempre hay que mirar si devuelve `NULL`.
- `kmalloc` da memoria física seguida; `vmalloc`, páginas sueltas con una tabla.
- Lo que el núcleo no suelta se pierde hasta reiniciar.
