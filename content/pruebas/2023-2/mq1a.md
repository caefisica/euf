---
title: Densidad triangular con máximo en a y extremo en b
topics: [formalismo]
paper: false
---
# pt
Considere a dinâmica quântica de uma partícula em uma dimensão. A figura abaixo mostra três possibilidades para o módulo quadrado da função de onda dessa partícula, $|\Psi(x)|^2$, num determinado instante, para diferentes valores do parâmetro $b$. Marque a afirmativa correta:

![Três densidades de probabilidade em forma de triângulo](mq1a-densidades.svg)

- [x] O valor esperado da posição da partícula está à direita da posição mais provável de encontrar a partícula se $b>2a$.
- [ ] O valor esperado da posição da partícula está à esquerda da posição mais provável de encontrar a partícula se $b>2a$.
- [ ] O valor esperado da posição da partícula está à direita da posição mais provável de encontrar a partícula se $b<2a$.
- [ ] O valor esperado da posição da partícula está à esquerda da posição mais provável de encontrar a partícula se $b=2a$.
- [ ] O valor esperado da posição da partícula coincide com a posição mais provável de encontrar a partícula independente do valor de $b$.

# es
Considera la dinámica cuántica de una partícula en una dimensión. La figura muestra tres posibilidades para el módulo al cuadrado de la función de onda de esa partícula, $|\Psi(x)|^2$, en un instante dado, para distintos valores del parámetro $b$. Marca la afirmación correcta:

![Tres densidades de probabilidad en forma de triángulo](mq1a-densidades.svg)

- [x] El valor esperado de la posición de la partícula está a la derecha de la posición más probable de encontrar la partícula si $b>2a$.
- [ ] El valor esperado de la posición de la partícula está a la izquierda de la posición más probable de encontrar la partícula si $b>2a$.
- [ ] El valor esperado de la posición de la partícula está a la derecha de la posición más probable de encontrar la partícula si $b<2a$.
- [ ] El valor esperado de la posición de la partícula está a la izquierda de la posición más probable de encontrar la partícula si $b=2a$.
- [ ] El valor esperado de la posición de la partícula coincide con la posición más probable de encontrar la partícula, sea cual sea el valor de $b$.

# pistas
1. La posición más probable es donde $|\Psi(x)|^2$ tiene su máximo.
2. El valor esperado es el promedio de $x$ con el peso $|\Psi(x)|^2$: es el centro de masa del área bajo la curva.
3. Si una cola es más larga que la otra, ¿hacia dónde se corre el centro de masa?

# errores

1. Con $b>2a$, la cola de la derecha es la más larga. Lleva el valor esperado hacia ese lado, no hacia la izquierda.
2. Con $b<2a$, el valor esperado $(a+b)/3$ es menor que $a$, así que queda a la izquierda del máximo.
3. Con $b=2a$, el triángulo es simétrico y el valor esperado coincide con el máximo.
4. Solo coinciden cuando la densidad es simétrica alrededor del máximo, y eso pasa únicamente con $b=2a$.

# solución
La posición más probable es la del máximo: $x=a$. El valor esperado

$$\mean x=\int x\,|\Psi(x)|^2\,\dd x$$

es el centro de masa del área bajo la curva. Esa área es, salvo las esquinas redondeadas, un triángulo de vértices en $0$, $a$ y $b$. El centro de masa de un triángulo es el promedio de sus vértices:

$$\mean x=\frac{0+a+b}{3}$$

Está a la derecha del máximo cuando

$$\frac{a+b}{3}>a$$

$$a+b>3a$$

$$b>2a$$

**Comprobación.** Si $b=2a$, el triángulo es simétrico y $\mean x=a$. Si $b<2a$, la cola larga es la de la izquierda y $\mean x<a$.

**Error común.** Creer que el valor esperado siempre coincide con el máximo. Eso pasa cuando la densidad es simétrica alrededor de él.
