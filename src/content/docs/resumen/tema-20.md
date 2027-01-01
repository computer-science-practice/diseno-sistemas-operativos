---
title: 'Tema 20. Sistemas reales: FAT, ext4, NTFS y Btrfs'
description: Resumen del tema 20 de Diseño de Sistemas Operativos para repasar.
sidebar:
  label: '20. Sistemas reales: FAT, ext4, NTFS y Btrfs'
  order: 20
---

- **FAT32**: cadena en una tabla, entradas de 32 bytes en la carpeta. Sin permisos ni diario; archivos de menos de 4 GiB. Los clústeres empiezan en el 2.
- **exFAT**: sin ese límite, con mapa de bits y una marca para los archivos seguidos.
- **ext4**: superbloque con copias en los grupos 1 y potencias de 3, 5 y 7; grupos, extensiones y diario.
- **NTFS**: todo es un archivo; una fila de 1 KiB por archivo en la **MFT**, con atributos dentro o fuera; tramos.
- **Btrfs**: todo en árboles ordenados; nunca encima; sumas, instantáneas, subvolúmenes y copias en varios discos.
- El mismo `open` vale para todos gracias a **VFS**.
