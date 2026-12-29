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

# errores

1. Olvida dividir entre la función de partición, $2\cosh(\beta\mu_0h)$. El cociente $\sinh/\cosh$ es la tangente hiperbólica.
2. No existe: el coseno hiperbólico nunca es menor que 1. Además, es una función par y no distinguiría el sentido del campo.
3. Con ese signo, el campo es positivo y la magnetización vale $+0{,}2\mu_0$. Los espines se alinean a favor del campo.
4. Olvida dividir entre la función de partición y, además, tiene el signo contrario.

# solución
Los iones no interactúan, así que cada uno sigue la distribución de Boltzmann por separado. Basta hallar el promedio $\mean{S_i}$ de uno.

**Pesos.** El peso de un estado es $\ee^{-\beta\epsilon}=\ee^{\beta\mu_0hS_i}$. Con la abreviatura $x=\beta\mu_0h$,

- $S_i=+1$ pesa $\ee^{x}$;
- $S_i=-1$ pesa $\ee^{-x}$.

**Promedio.** Cada valor de $S_i$ se multiplica por su peso, y se divide entre la suma de los pesos:

$$\mean{S_i}=\frac{(+1)\,\ee^{x}+(-1)\,\ee^{-x}}{\ee^{x}+\ee^{-x}}$$

Arriba queda $2\sinh x$ y abajo $2\cosh x$:

$$\mean{S_i}=\frac{2\sinh x}{2\cosh x}=\tanh x$$

**Magnetización por ion.** El momento de cada ion es $\mu_0S_i$. Los $N$ promedios son iguales, y al sumar y dividir entre $N$ queda uno solo:

$$m=\mu_0\tanh(\beta\mu_0h)$$

**Campo pedido.** Con $m=-0{,}2\mu_0$, el factor $\mu_0$ se cancela:

$$\tanh(\beta\mu_0h)=-0{,}2$$

La tangente hiperbólica es creciente, así que hay una sola solución. Es también impar, $\tanh(-y)=-\tanh y$, y por eso el signo sale fuera:

$$\beta\mu_0h=-\tanh^{-1}(0{,}2)$$

**Comprobación.** La magnetización es negativa, así que el campo también lo es y el resultado debe ser negativo. Además $|m|$ nunca supera $\mu_0$, y la tangente hiperbólica nunca supera 1. El coseno hiperbólico siempre vale 1 o más, y no puede dar $0{,}2$.

**Un detalle del enunciado.** La definición impresa de $m$ no lleva $\mu_0$, pero su valor sí. Falta ese factor en la definición: $m=\mu_0\sum_i\mean{S_i}/N$. La respuesta no cambia.
