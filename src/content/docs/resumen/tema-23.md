---
title: 'Tema 23. Interbloqueos a fondo'
description: Resumen del tema 23 de Diseño de Sistemas Operativos para repasar.
sidebar:
  label: '23. Interbloqueos a fondo'
  order: 23
---

- Con **n × (k − 1) + 1** copias nunca hay interbloqueo.
- **Detectar**: quitar a los que pueden acabar con lo que piden *ahora*; los que quedan están atrapados.
- **Evitar**: lo mismo con lo que *podrían* pedir. Si tras dárselo no es seguro, espera.
- Al cancelar, cuenta también las veces que ya se ha cancelado a cada uno.
- El **orden** funciona porque quien tiene el número más alto siempre puede seguir.
- Por **edad**: esperar o morir, o herir o esperar. Al repetir, se conserva la hora.
- También hay interbloqueos con **mensajes** y con la propia **memoria**.
- lockdep busca círculos entre **clases** de cerrojos.
