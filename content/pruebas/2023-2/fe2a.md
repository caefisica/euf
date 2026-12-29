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

# errores

1. Tiene la fracción invertida. Tendería a cero al subir la temperatura, y la energía media tiene que crecer.
2. Usa $e^{\beta\epsilon}$ en lugar de $e^{2\beta\epsilon}$. La separación entre niveles vecinos es $2\epsilon$, porque solo hay $n$ impares.
3. Tiene la fracción invertida y usa $e^{\beta\epsilon}$ en lugar de $e^{2\beta\epsilon}$. Tendería a cero al subir la temperatura.
4. Es la energía cuando todas las partículas están en el nivel más bajo, $n=1$. Eso solo pasa cuando $T\to0$.

# solución
Las partículas son independientes: basta la función de partición $z$ de una, su energía media $u$, y multiplicar por $N$.

**Función de partición.** Los impares se escriben $n=2k+1$, con $k=0,1,2,\ldots$:

$$z=\sum_{k=0}^\infty e^{-(2k+1)\beta\epsilon}=e^{-\beta\epsilon}\sum_{k=0}^\infty\left(e^{-2\beta\epsilon}\right)^k$$

Es una serie geométrica de razón $r=e^{-2\beta\epsilon}<1$, y $\sum r^k=1/(1-r)$:

$$z=\frac{e^{-\beta\epsilon}}{1-e^{-2\beta\epsilon}}$$

$$\ln z=-\beta\epsilon-\ln\left(1-e^{-2\beta\epsilon}\right)$$

**Energía media de una partícula.** Se usa $u=-\partial\ln z/\partial\beta$. La derivada de $1-e^{-2\beta\epsilon}$ es $2\epsilon e^{-2\beta\epsilon}$:

$$u=\epsilon+\frac{2\epsilon\,e^{-2\beta\epsilon}}{1-e^{-2\beta\epsilon}}$$

En la fracción se multiplica arriba y abajo por $e^{2\beta\epsilon}$:

$$u=\epsilon+\frac{2\epsilon}{e^{2\beta\epsilon}-1}$$

Con denominador común, el numerador es $e^{2\beta\epsilon}-1+2=e^{2\beta\epsilon}+1$:

$$u=\epsilon\,\frac{e^{2\beta\epsilon}+1}{e^{2\beta\epsilon}-1}$$

**Todo el sistema.** Las energías de las $N$ partículas se suman:

$$U=N\epsilon\left(\frac{e^{2\beta\epsilon}+1}{e^{2\beta\epsilon}-1}\right)$$

**Comprobación.** Si $T\to0$, todas caen al nivel más bajo, $n=1$, y $U\to N\epsilon$. Si $T\to\infty$, $U\to N\kB T$, el valor clásico para niveles muy juntos.

**Error común.** Usar $e^{\beta\epsilon}$ en lugar de $e^{2\beta\epsilon}$. La separación entre niveles vecinos es $2\epsilon$, porque solo hay $n$ impares.
