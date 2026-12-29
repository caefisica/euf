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

# errores

1. Equivale a contar dos veces el estado $S_i=0$: la función de partición sería $2+2\cosh(\beta\mu_0h)$ en lugar de $1+2\cosh(\beta\mu_0h)$.
2. Olvida el estado $S_i=0$. Es el resultado de un ion con solo dos estados, $S_i=\pm1$.
3. Crece sin límite con el campo, y la magnetización por ion no puede pasar de $\mu_0$. Falta dividir entre la función de partición.
4. Solo vale sin campo. Con $h\neq0$, el estado alineado con el campo tiene menos energía y es más probable que el opuesto.

# solución
Los iones están localizados y no interactúan: la energía total es la suma de las de cada uno. Por eso cada ion se trata por separado con la distribución de Boltzmann, y todos tienen el mismo $\mean S$.

**Peso de cada estado.** El peso de un estado es $\ee^{-\beta\epsilon}=\ee^{\beta\mu_0hS}$. Con la abreviatura $x=\beta\mu_0h$, los tres valores del espín pesan

$$S=1:\ \ee^{x},\qquad S=0:\ 1,\qquad S=-1:\ \ee^{-x}$$

**Función de partición de un ion.** Es la suma de los pesos. Como $\ee^x+\ee^{-x}=2\cosh x$,

$$Z_1=\ee^x+1+\ee^{-x}=1+2\cosh x$$

**Espín medio.** Cada valor de $S$ se multiplica por su probabilidad, que es su peso entre $Z_1$:

$$\mean{S}=\frac{(1)\,\ee^x+(0)\,1+(-1)\,\ee^{-x}}{Z_1}=\frac{\ee^x-\ee^{-x}}{Z_1}$$

Como $\ee^x-\ee^{-x}=2\sinh x$,

$$\mean{S}=\frac{2\sinh x}{1+2\cosh x}$$

**Magnetización.** La energía de un momento $\mu$ en el campo es $-\mu h$. Al comparar con $\epsilon=-\mu_0hS$, cada ion aporta un momento magnético $\mu_0S$, y la magnetización por ion es

$$m=\mu_0\mean{S}=\frac{2\mu_0\sinh(\beta\mu_0h)}{1+2\cosh(\beta\mu_0h)}$$

**Comprobación.** Sin campo, $m=0$. Con un campo muy intenso, $\sinh x$ y $\cosh x$ se igualan y $m\to\mu_0$: todos los iones tienen $S=1$.

**Error común.** Olvidar el estado $S=0$. Con solo $S=\pm1$ saldría $\mu_0\tanh(\beta\mu_0h)$, el resultado de dos niveles.

**Un detalle del enunciado.** La definición impresa, $m=\sum_i\mean{S_i}/N$, no lleva el factor $\mu_0$, pero la respuesta oficial sí. La respuesta corresponde a $m=\mu_0\sum_i\mean{S_i}/N$, que es la magnetización con sus unidades.
