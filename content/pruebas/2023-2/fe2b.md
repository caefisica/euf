---
title: Energía media con niveles pares
topics: [ensembles]
paper: false
---
# pt
Considere um sistema formado por $N$ partículas independentes em contato com um reservatório térmico à temperatura $T$ ($\beta=1/k_BT$), no qual cada partícula pode assumir valores de energia $\epsilon_n=n\epsilon$, onde $\epsilon>0$ e $n=0,2,4,6,\ldots$. A expressão para a energia total média do sistema $U$ é dada por:

- [x] $U=\dfrac{2N\epsilon}{e^{2\beta\epsilon}-1}$
- [ ] $U=N\epsilon\left(\dfrac{e^{\beta\epsilon}-1}{e^{\beta\epsilon}+1}\right)$
- [ ] $U=\dfrac{2N\epsilon}{e^{2\beta\epsilon}+1}$
- [ ] $U=\dfrac{N\epsilon}{e^{\beta\epsilon}-1}$
- [ ] $U=N\epsilon\left(\dfrac{e^{\beta\epsilon}+1}{e^{\beta\epsilon}-1}\right)$

# es
Considera un sistema de $N$ partículas independientes en contacto con un reservorio térmico a temperatura $T$ ($\beta=1/k_BT$), en el que cada partícula puede tomar valores de energía $\epsilon_n=n\epsilon$, donde $\epsilon>0$ y $n=0,2,4,6,\ldots$ La expresión de la energía total media del sistema, $U$, es:

# pistas
1. Las partículas son independientes: basta con resolver una y multiplicar por $N$.
2. La función de partición de una partícula es una serie geométrica. ¿Cuál es su razón?
3. La energía media es $u=-\dfrac{\partial\ln z}{\partial\beta}$.

# errores

1. Con $T\to0$ da $N\epsilon$. El nivel más bajo es $n=0$, así que la energía tiene que tender a cero.
2. Tiene un signo $+$ en el denominador. Con él, la energía nunca pasaría de $N\epsilon$, y aquí los niveles no tienen tope.
3. Es la respuesta cuando $n$ toma todos los enteros. Aquí solo hay $n$ pares y la separación entre niveles es $2\epsilon$.
4. Con $T\to0$ da $N\epsilon$. El nivel más bajo es $n=0$, así que la energía tiene que tender a cero.

# solución
Las partículas son independientes: basta la función de partición $z$ de una, su energía media $u$, y multiplicar por $N$.

**Función de partición.** Los pares se escriben $n=2k$, con $k=0,1,2,\ldots$:

$$z=\sum_{k=0}^\infty e^{-2k\beta\epsilon}=\sum_{k=0}^\infty\left(e^{-2\beta\epsilon}\right)^k$$

Es una serie geométrica de razón $r=e^{-2\beta\epsilon}<1$, y $\sum r^k=1/(1-r)$:

$$z=\frac1{1-e^{-2\beta\epsilon}}$$

$$\ln z=-\ln\left(1-e^{-2\beta\epsilon}\right)$$

**Energía media de una partícula.** Se usa $u=-\partial\ln z/\partial\beta$. La derivada de $1-e^{-2\beta\epsilon}$ es $2\epsilon e^{-2\beta\epsilon}$:

$$u=\frac{2\epsilon\,e^{-2\beta\epsilon}}{1-e^{-2\beta\epsilon}}$$

Se multiplica arriba y abajo por $e^{2\beta\epsilon}$:

$$u=\frac{2\epsilon}{e^{2\beta\epsilon}-1}$$

**Todo el sistema.** Las energías de las $N$ partículas se suman:

$$U=\frac{2N\epsilon}{e^{2\beta\epsilon}-1}$$

**Comprobación.** Si $T\to0$, todas caen al nivel $n=0$ y $U\to0$. Si $T\to\infty$, $U\to N\kB T$, el valor clásico para niveles muy juntos.

**Error común.** Usar la separación $\epsilon$ da $N\epsilon/(e^{\beta\epsilon}-1)$, la respuesta cuando $n$ toma todos los enteros. Aquí solo hay $n$ pares y la separación es $2\epsilon$.
