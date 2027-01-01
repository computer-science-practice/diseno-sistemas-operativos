---
title: 'Tema 16. Escribir un controlador para Linux'
description: Resumen del tema 16 de Diseño de Sistemas Operativos para repasar.
sidebar:
  label: '16. Escribir un controlador para Linux'
  order: 16
---

- Un controlador declara los números que admite; el núcleo llama a `probe` cuando aparece uno.
- En `probe`, el archivo de `/dev` se crea **lo último**. Lo que empieza por `devm_` o `pcim_` se suelta solo.
- Los registros se usan con `ioread32` e `iowrite32`, nunca con `*p`.
- `read` copia como mucho lo pedido y devuelve 0 al acabar; `write` no se fía de nada.
- `ioctl`: sentido, tamaño, letra y número en 32 bits. Orden desconocida: `-ENOTTY`.
- Al atender la interrupción: ¿he sido yo?, callar el aparato, apuntar y despertar. Sin dormir.
- `wait_event_interruptible` no pierde avisos y deja cortar con una señal.
- Se prueba en una máquina virtual.
