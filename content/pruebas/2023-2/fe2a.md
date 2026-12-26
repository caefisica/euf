---
title: Energía media con niveles impares
topics: [ensembles]
paper: false
---
# pt
Considere um sistema formado por $N$ partículas independentes em contato com um reservatório térmico à temperatura $T$ ($\beta=1/k_BT$), no qual cada partícula pode assumir valores de energia $\epsilon_n=n\epsilon$, onde $\epsilon>0$ e $n=1,3,5,7,\ldots$. A expressão para a energia total média do sistema $U$ é dada por:

- [x] $U=N\epsilon\left(\dfrac{e^{2\beta\epsilon}+1}{e^{2\beta\epsilon}-1}\right)$
- [ ] $U=N\epsilon\left(\dfrac{e^{2\beta\epsilon}-1}{e^{2\beta\epsilon}+1}\right)$
- [ ] $U=N\epsilon\left(\dfrac{e^{\beta\epsilon}+1}{e^{\beta\epsilon}-1}\right)$
- [ ] $U=N\epsilon\left(\dfrac{e^{\beta\epsilon}-1}{e^{\beta\epsilon}+1}\right)$
- [ ] $U=N\epsilon$

# es
Considera un sistema de $N$ partículas independientes en contacto con un reservorio térmico a temperatura $T$ ($\beta=1/k_BT$), en el que cada partícula puede tomar valores de energía $\epsilon_n=n\epsilon$, donde $\epsilon>0$ y $n=1,3,5,7,\ldots$ La expresión de la energía total media del sistema, $U$, es:

# pistas
1. Las partículas son independientes: basta con resolver una y multiplicar por $N$.
2. La función de partición de una partícula es una serie geométrica. ¿Cuál es su razón?
3. La energía media es $u=-\dfrac{\partial\ln z}{\partial\beta}$.

# solución
Cada nivel se escribe $n=2k+1$, con $k=0,1,2,\ldots$ La función de partición de una partícula es una serie geométrica:

$$z=e^{-\beta\epsilon}\sum_{k=0}^\infty e^{-2k\beta\epsilon}=\frac{e^{-\beta\epsilon}}{1-e^{-2\beta\epsilon}}$$

$$\ln z=-\beta\epsilon-\ln\left(1-e^{-2\beta\epsilon}\right)$$

La energía media de una partícula es $-\partial\ln z/\partial\beta$:

$$u=\epsilon+\frac{2\epsilon}{e^{2\beta\epsilon}-1}=\epsilon\,\frac{e^{2\beta\epsilon}+1}{e^{2\beta\epsilon}-1}$$

Las $N$ partículas son independientes, así que

$$U=N\epsilon\left(\frac{e^{2\beta\epsilon}+1}{e^{2\beta\epsilon}-1}\right)$$

**Comprobación.** Si $T\to0$, todas caen al nivel más bajo, $n=1$, y $U\to N\epsilon$. Si $T\to\infty$, $U\to N\kB T$, el valor clásico para niveles muy juntos.

**Error común.** Usar $e^{\beta\epsilon}$ en lugar de $e^{2\beta\epsilon}$. La separación entre niveles vecinos es $2\epsilon$, porque solo hay $n$ impares.
