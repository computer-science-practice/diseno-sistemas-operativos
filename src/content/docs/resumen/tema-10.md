---
title: 'Tema 10. Tablas de páginas y TLB'
description: Resumen del tema 10 de Diseño de Sistemas Operativos para repasar.
sidebar:
  label: '10. Tablas de páginas y TLB'
  order: 10
---

- 48 bits: cuatro índices de 9 y un desplazamiento de 12. Cada tabla es una página de 512 filas.
- Una fila cubre 4 KiB, 2 MiB, 1 GiB o 512 GiB, según el nivel.
- Bits de la fila: P (0), W (1), U (2), A (5), D (6) y NX (63). El marco, del 12 al 51.
- **Tabla invertida**: una fila por marco para todo el ordenador.
- **Alcance** de la TLB: entradas × tamaño de página. Las páginas de 2 MiB lo multiplican por 512.
- Al quitar una página o un permiso hay que borrar la entrada de la TLB, **en todos** los procesadores que la puedan tener.
- El núcleo guarda **zonas** con lo que debería haber. En un fallo decide: `SIGSEGV`, primera vez, área de intercambio o copia pendiente.
- **Copia al escribir**: se quita W y se cuenta cuántos usan cada marco.
