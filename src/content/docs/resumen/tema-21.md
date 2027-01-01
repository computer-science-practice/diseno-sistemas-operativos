---
title: 'Tema 21. Sincronizar dentro del núcleo'
description: Resumen del tema 21 de Diseño de Sistemas Operativos para repasar.
sidebar:
  label: '21. Sincronizar dentro del núcleo'
  order: 21
---

- Primero, **quién más** puede entrar: otro procesador, otra tarea, la segunda mitad o la interrupción.
- Con la interrupción por medio, `spin_lock_irqsave`; con la segunda mitad, `spin_lock_bh`; con tareas, `spin_lock`.
- Con un cerrojo de giro **no se duerme**. Si hay que dormir, `mutex`.
- **Turnos** para que nadie pase hambre; **cola** para que cada uno gire en lo suyo.
- Un número: **atómicos** y `refcount_t`. Muchas sumas: un contador por procesador.
- Leer mucho y cambiar poco: **número de secuencia**, o **RCU** si hay punteros.
- RCU: copiar, cambiar el puntero, esperar el **periodo de gracia** y borrar.
- **lockdep** avisa del orden malo antes de que se pare nada.
