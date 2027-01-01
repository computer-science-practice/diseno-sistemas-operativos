---
title: 'Tema 14. Las capas de la entrada y salida'
description: Resumen del tema 14 de Diseño de Sistemas Operativos para repasar.
sidebar:
  label: '14. Las capas de la entrada y salida'
  order: 14
---

- Camino de un `read`: VFS, caché de páginas, sistema de archivos, capa de bloques y controlador.
- **Mayor**: qué controlador. **Menor**: cuál de sus dispositivos.
- Cada bus une dispositivos y controladores comparando números; `probe` prepara el dispositivo.
- La capa de bloques **junta** peticiones seguidas. Los sectores se cuentan de 512 bytes.
- Peticiones por segundo = las que hay a la vez / lo que tarda cada una.
- **Anillo**: pendientes = (c − d) mod N; caben N − 1.
- Con muchas peticiones, las interrupciones se agrupan o se apagan y se mira.
- Un dispositivo de bloques se puede poner encima de otro: cifrado, volúmenes, RAID.
- La red va aparte: no tiene archivo en `/dev`.
