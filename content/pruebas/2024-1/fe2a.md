---
title: Energía alta en cinco partículas de dos niveles
topics: [ensembles, probabilidad]
paper: false
---
# pt
Considere um sistema formado por 5 partículas não interagentes e localizadas, todas em contato com um mesmo reservatório térmico de temperatura $T$ $\left[\beta=(\kB T)^{-1}\right]$. Cada partícula é caracterizada pela variável $n_i$ que assume os valores 0 ou 1. A energia do sistema vale $\epsilon(n_1+n_2+n_3+n_4+n_5)$, sendo $\epsilon>0$ constante. A probabilidade de que a energia total do sistema seja maior ou igual a $4\epsilon$ é dada por:

- [x] $\dfrac{5\ee^{-4\beta\epsilon}+\ee^{-5\beta\epsilon}}{(1+\ee^{-\beta\epsilon})^5}$
- [ ] $\dfrac{10\ee^{-3\beta\epsilon}+5\ee^{-4\beta\epsilon}+\ee^{-5\beta\epsilon}}{(1+\ee^{-\beta\epsilon})^5}$
- [ ] $\dfrac{\ee^{-4\beta\epsilon}}{(1+\ee^{-\beta\epsilon})^5}$
- [ ] $\dfrac45$
- [ ] $\dfrac{1+5\ee^{-\beta\epsilon}+10\ee^{-2\beta\epsilon}}{(1+\ee^{-\beta\epsilon})^5}$

# es
Considera un sistema formado por 5 partículas localizadas que no interactúan, todas en contacto con un mismo reservorio térmico de temperatura $T$ $\left[\beta=(\kB T)^{-1}\right]$. Cada partícula se caracteriza por la variable $n_i$, que toma los valores 0 o 1. La energía del sistema es $\epsilon(n_1+n_2+n_3+n_4+n_5)$, con $\epsilon>0$ constante. La probabilidad de que la energía total del sistema sea mayor o igual a $4\epsilon$ es:

# pistas
1. Las partículas son independientes. La función de partición es un producto de cinco factores iguales.
2. ¿Qué energías cumplen la condición? La energía del sistema solo puede ser $0,\epsilon,\dots,5\epsilon$.
3. ¿De cuántas maneras se consigue cada una de esas energías?

# errores

1. Incluye también los 10 estados de energía $3\epsilon$, que es menor que $4\epsilon$.
2. Cuenta un solo estado de energía $4\epsilon$, cuando hay 5, uno por cada partícula que queda en 0. También olvida el estado de energía $5\epsilon$.
3. No depende de la temperatura. Cuando $T\to0$, todas las partículas van a $n_i=0$, y esta probabilidad tiene que anularse.
4. Es la probabilidad de que la energía sea menor o igual a $2\epsilon$.

# solución
El sistema sigue la distribución canónica: un estado de energía $E$ tiene probabilidad $\ee^{-\beta E}/Z$. La probabilidad pedida es la suma sobre todos los estados con $E\ge4\epsilon$.

**Función de partición.** La energía es una suma de términos, uno por partícula. La exponencial de la suma es un producto, y $Z$ se separa en cinco factores iguales. Los estados de una partícula son $n=0$, de energía 0, y $n=1$, de energía $\epsilon$:

$$z=\ee^{0}+\ee^{-\beta\epsilon}=1+\ee^{-\beta\epsilon}$$

$$Z=z^5=(1+\ee^{-\beta\epsilon})^5$$

**Estados con $E\ge4\epsilon$.** La energía es $\epsilon$ por el número de partículas con $n_i=1$, y ese número va de 0 a 5. Solo sirven 4 y 5:

- $E=4\epsilon$: una sola partícula tiene $n_i=0$. Hay 5 maneras de elegirla, y cada estado pesa $\ee^{-4\beta\epsilon}$.
- $E=5\epsilon$: todas tienen $n_i=1$. Hay un estado, que pesa $\ee^{-5\beta\epsilon}$.

**Probabilidad.** Se suman los seis pesos y se divide entre $Z$:

$$P(E\ge4\epsilon)=\frac{5\ee^{-4\beta\epsilon}+\ee^{-5\beta\epsilon}}{(1+\ee^{-\beta\epsilon})^5}$$

**Comprobación.** Si $T\to\infty$, los 32 estados son igual de probables y $P\to6/32$. Si $T\to0$, todas las partículas bajan a $n_i=0$ y $P\to0$.

**Error común.** Olvidar que las partículas localizadas se distinguen por su posición. Por eso hay 5 estados con energía $4\epsilon$, no uno.
