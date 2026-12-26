---
title: Dos partículas interagentes, estado de mayor energía
topics: [ensembles]
paper: false
---
# pt
Considere um sistema de duas partículas interagentes 1 e 2, ambas em contato com um mesmo reservatório térmico de temperatura $T$ $[\beta=(k_BT)^{-1}]$. Cada partícula é caracterizada pela variável $n_i$ ($i=1,2$), que pode assumir os valores 0 ou 1. A energia do sistema vale $\epsilon(n_1+n_2)$ se $n_1\neq n_2$ e $\epsilon(n_1+n_2)+\Delta$ se $n_1=n_2$, onde $\epsilon$ e $\Delta$ são constantes positivas. A probabilidade do sistema estar no estado de maior energia é dada por:

- [x] $\dfrac{e^{-\beta(2\epsilon+\Delta)}}{e^{-\beta\Delta}+2e^{-\beta\epsilon}+e^{-\beta(2\epsilon+\Delta)}}$
- [ ] $\dfrac{e^{-\beta\Delta}}{e^{-\beta\Delta}+2e^{-\beta\epsilon}+e^{-\beta(2\epsilon+\Delta)}}$
- [ ] $\dfrac{e^{-\beta\Delta}}{e^{-\beta\Delta}+e^{-\beta\epsilon}+e^{-\beta(\epsilon+\Delta)}}$
- [ ] $\dfrac{e^{-\beta\Delta}}{e^{-\beta\Delta}+2e^{-\beta\epsilon}+e^{-2\beta\epsilon}}$
- [ ] $\dfrac{1}{1+2e^{-\beta\epsilon}+e^{-2\beta\epsilon}}$

# es
Considera un sistema de dos partículas 1 y 2 que interactúan, ambas en contacto con un mismo reservorio térmico de temperatura $T$ $[\beta=(k_BT)^{-1}]$. Cada partícula se caracteriza por la variable $n_i$ ($i=1,2$), que puede tomar los valores 0 o 1. La energía del sistema vale $\epsilon(n_1+n_2)$ si $n_1\neq n_2$ y $\epsilon(n_1+n_2)+\Delta$ si $n_1=n_2$, donde $\epsilon$ y $\Delta$ son constantes positivas. La probabilidad de que el sistema esté en el estado de mayor energía es:

# pistas
1. Haz la lista de los estados $(n_1,n_2)$ y calcula la energía de cada uno.
2. La probabilidad de un estado es $e^{-\beta E}/Z$, donde $Z$ suma sobre todos los estados.
3. ¿Hay dos estados distintos con la misma energía? Cada uno cuenta en $Z$.

# solución
Hay cuatro estados:

- $(0,0)$: energía $\Delta$
- $(1,0)$ y $(0,1)$: energía $\epsilon$ cada uno
- $(1,1)$: energía $2\epsilon+\Delta$

La función de partición suma los cuatro:

$$Z=e^{-\beta\Delta}+2e^{-\beta\epsilon}+e^{-\beta(2\epsilon+\Delta)}$$

El estado de mayor energía es $(1,1)$, con $2\epsilon+\Delta$. Su probabilidad es

$$P=\frac{e^{-\beta(2\epsilon+\Delta)}}{e^{-\beta\Delta}+2e^{-\beta\epsilon}+e^{-\beta(2\epsilon+\Delta)}}$$

**Comprobación.** Si $T\to0$, la probabilidad tiende a cero, porque hay estados de menor energía. Si $T\to\infty$, los cuatro estados son igual de probables y da $\frac14$.

**Error común.** Contar una sola vez la energía $\epsilon$. Los estados $(1,0)$ y $(0,1)$ son distintos, y de ahí sale el factor 2.
