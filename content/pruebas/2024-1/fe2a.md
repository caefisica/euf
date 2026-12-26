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

# solución
Cada partícula aporta un factor $1+\ee^{-\beta\epsilon}$, y las cinco dan

$$Z=(1+\ee^{-\beta\epsilon})^5$$

La energía es al menos $4\epsilon$ en dos casos:

- $E=4\epsilon$: una sola partícula tiene $n_i=0$. Hay 5 maneras de elegirla.
- $E=5\epsilon$: todas tienen $n_i=1$. Hay 1 manera.

$$P(E\ge4\epsilon)=\frac{5\ee^{-4\beta\epsilon}+\ee^{-5\beta\epsilon}}{(1+\ee^{-\beta\epsilon})^5}$$

**Comprobación.** Si $T\to\infty$, los 32 estados son igual de probables y $P\to6/32$. Si $T\to0$, todas las partículas bajan a $n_i=0$ y $P\to0$.

**Error común.** Olvidar que las partículas localizadas se distinguen por su posición. Por eso hay 5 estados con energía $4\epsilon$, no uno.
