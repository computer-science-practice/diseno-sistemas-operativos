---
title: 'Tema 17. Discos, SSD y RAID'
description: Resumen del tema 17 de Diseño de Sistemas Operativos para repasar.
sidebar:
  label: '17. Discos, SSD y RAID'
  order: 17
---

- Una petición a un disco que gira: búsqueda + media vuelta + tamaño / velocidad. Pedir grande es lo que más ayuda.
- **SSTF**, la más cercana: recorre poco y puede dejar a alguien sin atender. **SCAN** y **LOOK** barren en los dos sentidos; **C-SCAN** y **C-LOOK**, en uno.
- **SSD**: se escribe por páginas, se borra por bloques y no se escribe encima.
- Amplificación = (pedido + copiado) / pedido = 1 / (1 − u).
- **RAID 0**, repartir; **1**, copiar; **5**, una paridad; **6**, dos; **10**, repartir entre parejas.
- Paridad = XOR de los datos. Una escritura suelta en RAID 5 son 4 operaciones.
- Reconstruir = tamaño / velocidad: horas.
- RAID no sustituye a las copias de seguridad.
