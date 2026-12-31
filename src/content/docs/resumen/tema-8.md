---
title: 'Tema 8. Prioridades, turnos y colas de varios niveles'
description: Resumen del tema 8 de Diseño de Sistemas Operativos para repasar.
sidebar:
  label: '8. Prioridades, turnos y colas de varios niveles'
  order: 8
---

- **Prioridad**: pasa el listo de número menor. Empatar no basta para expulsar.
- **Envejecimiento**: quien espera va subiendo; evita la inanición.
- **Prioridad y turnos**: una cola por nivel y turnos dentro. El nivel se busca con un mapa de bits.
- **Colas fijas**: una por tipo de proceso, con prioridad estricta o una parte para cada una.
- **Retroalimentación (MLFQ)**: se empieza arriba, se baja al agotar el turno y se queda quien se bloquea antes. Turnos más largos abajo.
- Se sube a todos cada cierto tiempo y se cuenta el total usado en cada nivel.
- **Inversión de prioridad**: uno alto espera por culpa de uno medio, porque uno bajo tiene el cerrojo.
- **Herencia**: quien tiene el cerrojo toma la prioridad de quien lo espera.
