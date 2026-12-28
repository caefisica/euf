---
title: Dos partículas interagentes, estado de energía Δ
topics: [ensembles]
paper: false
---
# pt
Considere um sistema de duas partículas interagentes 1 e 2, ambas em contato com um mesmo reservatório térmico de temperatura $T$ $[\beta=(k_BT)^{-1}]$. Cada partícula é caracterizada pela variável $n_i$ ($i=1,2$), que pode assumir os valores 0 ou 1. A energia do sistema vale $\epsilon(n_1+n_2)$ se $n_1\neq n_2$ e $\epsilon(n_1+n_2)+\Delta$ se $n_1=n_2$, onde $\epsilon$ e $\Delta$ são constantes positivas. A probabilidade do sistema ocupar o estado com energia $\Delta$ é dada por:

- [x] $\dfrac{e^{-\beta\Delta}}{e^{-\beta\Delta}+2e^{-\beta\epsilon}+e^{-\beta(2\epsilon+\Delta)}}$
- [ ] $\dfrac{e^{-\beta(2\epsilon+\Delta)}}{e^{-\beta\Delta}+2e^{-\beta\epsilon}+e^{-\beta(2\epsilon+\Delta)}}$
- [ ] $\dfrac{e^{-\beta\Delta}}{e^{-\beta\Delta}+e^{-\beta\epsilon}+e^{-\beta(\epsilon+\Delta)}}$
- [ ] $\dfrac{e^{-\beta\Delta}}{e^{-\beta\Delta}+2e^{-\beta\epsilon}+e^{-2\beta\epsilon}}$
- [ ] $\dfrac{1}{1+2e^{-\beta\epsilon}+e^{-2\beta\epsilon}}$

# es
Considera un sistema de dos partículas 1 y 2 que interactúan, ambas en contacto con un mismo reservorio térmico de temperatura $T$ $[\beta=(k_BT)^{-1}]$. Cada partícula se caracteriza por la variable $n_i$ ($i=1,2$), que puede tomar los valores 0 o 1. La energía del sistema vale $\epsilon(n_1+n_2)$ si $n_1\neq n_2$ y $\epsilon(n_1+n_2)+\Delta$ si $n_1=n_2$, donde $\epsilon$ y $\Delta$ son constantes positivas. La probabilidad de que el sistema ocupe el estado de energía $\Delta$ es:

# pistas
1. Haz la lista de los estados $(n_1,n_2)$ y calcula la energía de cada uno.
2. La probabilidad de un estado es $e^{-\beta E}/Z$, donde $Z$ suma sobre todos los estados.
3. ¿Hay dos estados distintos con la misma energía? Cada uno cuenta en $Z$.

# solución
El sistema está en contacto con un reservorio a temperatura $T$, así que vale la distribución canónica: un estado de energía $E$ tiene probabilidad $e^{-\beta E}/Z$. Las partículas interactúan, y por eso los estados son los del par, no los de cada partícula.

**Estados y energías.** Cada $n_i$ vale 0 o 1, lo que da $2\cdot2=4$ estados $(n_1,n_2)$:

- $(0,0)$: son iguales, $E=\epsilon(0+0)+\Delta=\Delta$.
- $(1,0)$: son distintos, $E=\epsilon(1+0)=\epsilon$.
- $(0,1)$: son distintos, $E=\epsilon(0+1)=\epsilon$.
- $(1,1)$: son iguales, $E=\epsilon(1+1)+\Delta=2\epsilon+\Delta$.

**Función de partición.** Es la suma de $e^{-\beta E}$ sobre los cuatro. La energía $\epsilon$ aparece dos veces:

$$Z=e^{-\beta\Delta}+2e^{-\beta\epsilon}+e^{-\beta(2\epsilon+\Delta)}$$

**Estado de energía $\Delta$.** Es $(0,0)$, y es uno solo. Su probabilidad es

$$P=\frac{e^{-\beta\Delta}}{e^{-\beta\Delta}+2e^{-\beta\epsilon}+e^{-\beta(2\epsilon+\Delta)}}$$

**Comprobación.** Si $T\to\infty$, los cuatro estados son igual de probables y da $\frac14$. Si $T\to0$ y $\Delta<\epsilon$, el estado $(0,0)$ es el de menor energía y la probabilidad tiende a 1.

**Error común.** Contar una sola vez la energía $\epsilon$. Los estados $(1,0)$ y $(0,1)$ son distintos, y de ahí sale el factor 2.
