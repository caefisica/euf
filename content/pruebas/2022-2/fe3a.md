---
title: Magnetización de iones de espín 1
topics: [ensembles]
paper: true
---
# pt
Um sistema formado por $N$ íons magnéticos localizados está em contato com um banho térmico à temperatura $T$ ($\beta=1/k_BT$). Cada íon tem energia dada por $\epsilon=-\mu_0hS_i$, onde $\mu_0$, $h$ e $S_i$ denotam, respectivamente, o magneton de Bohr, a intensidade do campo magnético e a variável de spin, esta última assumindo os valores $S_i=-1,0,1$. Supondo $h$ constante, a magnetização por íon, $m=\sum_{i=1}^N\mean{S_i}/N$, é dada por

- [x] $m=\dfrac{2\mu_0\sinh(\beta\mu_0h)}{1+2\cosh(\beta\mu_0h)}$
- [ ] $m=\dfrac{\mu_0\sinh(\beta\mu_0h)}{1+\cosh(\beta\mu_0h)}$
- [ ] $m=\mu_0\tanh(\beta\mu_0h)$
- [ ] $m=(2\beta\mu_0h)\sinh(\beta\mu_0h)$
- [ ] $m=0$

# es
Un sistema formado por $N$ iones magnéticos localizados está en contacto con un baño térmico a temperatura $T$ ($\beta=1/k_BT$). La energía de cada ion es $\epsilon=-\mu_0hS_i$, donde $\mu_0$, $h$ y $S_i$ son, respectivamente, el magnetón de Bohr, la intensidad del campo magnético y la variable de espín, que toma los valores $S_i=-1,0,1$. Si $h$ es constante, la magnetización por ion, $m=\sum_{i=1}^N\mean{S_i}/N$, es

# pistas
1. Los iones son independientes. Basta con estudiar uno.
2. Escribe la función de partición de un ion: una suma de tres exponenciales.
3. El promedio es la suma de cada valor de $S$ por su probabilidad. Junta las exponenciales en funciones hiperbólicas.

# solución
Con $x=\beta\mu_0h$, los tres valores $S=1,0,-1$ pesan $\ee^{x}$, $1$ y $\ee^{-x}$:

$$Z_1=\ee^x+1+\ee^{-x}=1+2\cosh x$$

El valor medio del espín es

$$\mean{S}=\frac{\ee^x-\ee^{-x}}{Z_1}=\frac{2\sinh x}{1+2\cosh x}$$

Cada ion aporta un momento magnético $\mu_0S$, y la magnetización por ion es

$$m=\mu_0\mean{S}=\frac{2\mu_0\sinh(\beta\mu_0h)}{1+2\cosh(\beta\mu_0h)}$$

**Comprobación.** Sin campo, $m=0$. Con un campo muy intenso, $\sinh x$ y $\cosh x$ se igualan y $m\to\mu_0$: todos los iones tienen $S=1$.

**Error común.** Olvidar el estado $S=0$. Con solo $S=\pm1$ saldría $\mu_0\tanh(\beta\mu_0h)$, el resultado de dos niveles.

**Un detalle del enunciado.** La definición impresa, $m=\sum_i\mean{S_i}/N$, no lleva el factor $\mu_0$, pero la respuesta oficial sí. La respuesta corresponde a $m=\mu_0\sum_i\mean{S_i}/N$, que es la magnetización con sus unidades.
