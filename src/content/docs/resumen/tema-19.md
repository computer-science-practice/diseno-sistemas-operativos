---
title: 'Tema 19. Rendimiento y fiabilidad'
description: Resumen del tema 19 de Diseño de Sistemas Operativos para repasar.
sidebar:
  label: '19. Rendimiento y fiabilidad'
  order: 19
---

- Abrir una ruta con n carpetas, contando la raíz: 2n + 1 lecturas. La **caché de nombres** las ahorra.
- Crear un archivo son varias escrituras, y el disco solo asegura un sector.
- `fsck` revisa todo el disco: lento, y solo arregla las tablas.
- Nunca señalar a algo que aún no está escrito.
- **Diario**: bloques, marca de final, cada uno a su sitio. Al arrancar se repite lo que tiene marca.
- `ordered`: datos en su sitio y luego las tablas al diario.
- **Nunca encima**: se escribe un camino nuevo hasta la raíz y se cambia un sector.
- **Instantánea**: no soltar lo viejo. No es una copia de seguridad.
- Copias: completa, incremental y diferencial. Regla 3-2-1, y probarlas.
- Disponibilidad = entre fallos / (entre fallos + arreglo).
