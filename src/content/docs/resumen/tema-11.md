---
title: 'Tema 11. Algoritmos de reemplazo'
description: Resumen del tema 11 de Diseño de Sistemas Operativos para repasar.
sidebar:
  label: '11. Algoritmos de reemplazo'
  order: 11
---

- **Óptimo**: echa la que más tardará en volver. No se puede hacer; sirve para comparar.
- **Distancia** en la pila LRU: LRU con $n$ marcos falla si es mayor que $n$ o es la primera vez.
- En un **algoritmo de pila** (LRU, óptimo), más marcos nunca dan más fallos.
- **Reloj**: con R a 1, se pone a 0 y se pasa; con R a 0, sale.
- Con M, el orden para echar es (0,0), (0,1), (1,0), (1,1).
- **Envejecimiento**: contador a la derecha y R por la izquierda.
- LRU falla siempre en un bucle que no cabe, y una lectura larga lo estropea.
- Linux separa lo usado una vez: lista **inactiva** y **activa**, o **generaciones**.
- El **mapa inverso** lleva de un marco a todas las tablas que lo tienen.
