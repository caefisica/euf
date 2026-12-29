---
title: Medio oscilador contra una pared a la izquierda
topics: [oscilador, potenciales-1d]
paper: false
---
# pt
Assinale a alternativa que melhor representa as funções de onda de uma partícula sujeita ao potencial unidimensional

$$V(x)=\begin{cases}\dfrac{m\omega^2x^2}{2},&x>0\\[6pt]\infty,&x<0\end{cases}$$

- [x] ![Quatro funções de onda: todas começam em zero no eixo vertical, com 1, 2, 3 e 4 extremos de baixo para cima](mq4a-curvas-1.svg)
- [ ] ![Quatro funções de onda: todas têm um extremo no eixo vertical](mq4a-curvas-2.svg)
- [ ] ![Quatro funções de onda: a primeira e a terceira têm um extremo no eixo vertical, a segunda e a quarta valem zero ali](mq4a-curvas-3.svg)
- [ ] ![Quatro funções de onda: concentradas longe do eixo vertical, com 1, 2, 3 e 4 extremos de baixo para cima](mq4a-curvas-4.svg)
- [ ] ![Quatro funções de onda: todas valem zero no eixo vertical, com 1, 3, 2 e 5 extremos de baixo para cima](mq4a-curvas-5.svg)

# es
Marca la alternativa que mejor representa las funciones de onda de una partícula sometida al potencial unidimensional

$$V(x)=\begin{cases}\dfrac{m\omega^2x^2}{2},&x>0\\[6pt]\infty,&x<0\end{cases}$$

- [x] ![Cuatro funciones de onda: todas valen cero en el eje vertical, con 1, 2, 3 y 4 extremos de abajo hacia arriba](mq4a-curvas-1.svg)
- [ ] ![Cuatro funciones de onda: todas tienen un extremo en el eje vertical](mq4a-curvas-2.svg)
- [ ] ![Cuatro funciones de onda: la primera y la tercera tienen un extremo en el eje vertical, la segunda y la cuarta valen cero ahí](mq4a-curvas-3.svg)
- [ ] ![Cuatro funciones de onda: concentradas lejos del eje vertical, con 1, 2, 3 y 4 extremos de abajo hacia arriba](mq4a-curvas-4.svg)
- [ ] ![Cuatro funciones de onda: todas valen cero en el eje vertical, con 1, 3, 2 y 5 extremos de abajo hacia arriba](mq4a-curvas-5.svg)

# pistas
1. ¿Cuánto debe valer la función de onda en el borde de una pared infinita?
2. Donde $x>0$, la ecuación es la del oscilador armónico completo. ¿Cuáles de sus soluciones cumplen la condición en la pared?
3. Al subir de un nivel al siguiente, la función de onda gana un nodo.

# errores

1. Son las funciones pares del oscilador completo. No se anulan en $x=0$, y ahí hay una pared infinita.
2. Son todas las funciones del oscilador completo, pares e impares. Las pares no se anulan en la pared, así que solo sirven las impares.
3. Parecen las de un oscilador con el centro lejos de la pared. Aquí el mínimo del potencial está justo en $x=0$, y las funciones empiezan a crecer desde la pared.
4. Se anulan en la pared, pero están en desorden. Cada nivel tiene un extremo más que el anterior: 1, 2, 3 y 4.

# solución
Donde $x<0$ el potencial es infinito, así que $\psi=0$ ahí. Por continuidad,

$$\psi(0)=0$$

Donde $x>0$ la ecuación es la del oscilador armónico. De sus soluciones sirven solo las que se anulan en el origen, que son las impares: $n=1,3,5,7,\ldots$ Las energías son

$$E=\tfrac32\hbar\omega,\ \tfrac72\hbar\omega,\ \tfrac{11}2\hbar\omega,\ \tfrac{15}2\hbar\omega,\ldots$$

Los niveles están separados por $2\hbar\omega$, y cada función gana un nodo respecto de la anterior. De abajo hacia arriba tienen 1, 2, 3 y 4 extremos, y se extienden hasta donde la recta de su energía corta a $V(x)$, con una cola que decae más allá.

**Comprobación.** En un pozo de una dimensión, el estado fundamental no tiene nodos interiores, el siguiente tiene uno, y así sucesivamente. Al quedarnos con la mitad derecha de $n=1,3,5,7$ quedan $0,1,2,3$ nodos interiores.

**Error común.** Las funciones con un extremo en $x=0$ son las pares del oscilador completo. No se anulan en la pared.

**Un detalle del enunciado.** La prueba imprime el potencial armónico en $x<0$ y la pared en $x>0$, pero todas las figuras están dibujadas en $x>0$. Aquí el potencial está corregido para que coincida con las figuras.
