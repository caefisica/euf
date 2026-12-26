---
title: Campo que produce cierta magnetización en iones de espín ±1
topics: [ensembles]
paper: false
---
# pt
Um sistema é formado por $N$ íons magnéticos localizados e não interagentes entre si, em contato com um banho térmico de temperatura $T$ $\left[\beta=(\kB T)^{-1}\right]$. Cada íon tem energia dada por $\epsilon=-\mu_0hS_i$, onde $\mu_0$, $h$ e $S_i$ denotam, respectivamente, o magneton de Bohr, a intensidade do campo magnético e a variável de spin, esta última podendo assumir os valores $S_i=\pm1$. O valor de $\beta\mu_0h$ em que a magnetização por íon $m=\sum_{i=1}^N\mean{S_i}/N$ vale $-0{,}2\mu_0$ é dado por:

- [x] $\beta\mu_0h=-\tanh^{-1}(0{,}2)$
- [ ] $\beta\mu_0h=-\sinh^{-1}(0{,}2)$
- [ ] $\beta\mu_0h=\cosh^{-1}(0{,}2)$
- [ ] $\beta\mu_0h=\tanh^{-1}(0{,}2)$
- [ ] $\beta\mu_0h=\sinh^{-1}(0{,}2)$

# es
Un sistema está formado por $N$ iones magnéticos localizados que no interactúan entre sí, en contacto con un baño térmico de temperatura $T$ $\left[\beta=(\kB T)^{-1}\right]$. Cada ion tiene energía $\epsilon=-\mu_0hS_i$, donde $\mu_0$, $h$ y $S_i$ son, respectivamente, el magnetón de Bohr, la intensidad del campo magnético y la variable de espín, que puede tomar los valores $S_i=\pm1$. El valor de $\beta\mu_0h$ con el que la magnetización por ion $m=\sum_{i=1}^N\mean{S_i}/N$ vale $-0{,}2\mu_0$ es:

# pistas
1. Los iones son independientes: basta estudiar uno, con sus dos estados.
2. Calcula $\mean{S_i}$ con los factores de Boltzmann de $S_i=+1$ y $S_i=-1$.
3. El cociente de exponenciales que sale es una función hiperbólica de $\beta\mu_0h$.

# solución
Sea $x=\beta\mu_0h$. Los factores de Boltzmann de $S_i=+1$ y $S_i=-1$ son $\ee^{x}$ y $\ee^{-x}$. El promedio es

$$\mean{S_i}=\frac{\ee^{x}-\ee^{-x}}{\ee^{x}+\ee^{-x}}=\tanh x$$

Todos los iones son iguales, así que la magnetización por ion, en unidades de $\mu_0$, es $\tanh x$:

$$\tanh(\beta\mu_0h)=-0{,}2\quad\Rightarrow\quad\beta\mu_0h=-\tanh^{-1}(0{,}2)$$

El signo sale fuera porque la tangente hiperbólica es impar.

**Comprobación.** La magnetización es negativa, así que el campo también lo es y el resultado debe ser negativo. Además $|m|$ nunca supera $\mu_0$, y la tangente hiperbólica nunca supera 1. El coseno hiperbólico siempre vale 1 o más, y no puede dar $0{,}2$.

**Un detalle del enunciado.** La definición impresa de $m$ no lleva $\mu_0$, pero su valor sí. Falta ese factor en la definición: $m=\mu_0\sum_i\mean{S_i}/N$. La respuesta no cambia.
