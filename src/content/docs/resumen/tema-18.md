---
title: 'Tema 18. Cómo se reparte el espacio'
description: Resumen del tema 18 de Diseño de Sistemas Operativos para repasar.
sidebar:
  label: '18. Cómo se reparte el espacio'
  order: 18
---

- Bloques libres: **lista** (rápida, sin orden), **mapa de bits** (se ven los vecinos) o **árboles de huecos**.
- Un bloque de mapa cubre 32 768 bloques: 128 MiB. Es lo que mide un **grupo** de ext4.
- Inodo junto a su carpeta; datos junto a su inodo; carpetas repartidas.
- Para no partir los archivos: reservar de más, elegir tarde y dejar sitio libre.
- **Extensión**: desde qué bloque del archivo, cuántos y desde qué bloque del disco. 4 en el inodo, 340 por bloque.
- Los **huecos** no ocupan. Con `--reflink`, dos archivos comparten bloques hasta que uno cambia.
- Las carpetas grandes se buscan con un árbol por el resumen del nombre.
- Cada archivo desperdicia, de media, medio bloque.
