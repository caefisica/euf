---
title: Iones con campo cristalino y espines ±1 y ±3, magnetización
topics: [ensembles]
paper: false
---
# pt
Um sistema é formado por $N$ íons magnéticos localizados e independentes, em contato com um reservatório à temperatura $T$ $[\beta=(k_BT)^{-1}]$. Cada íon tem energia dada por $\epsilon=-\mu_0hS_i+DS_i^2$, onde $\mu_0,h,D$ e $S_i$ denotam, respectivamente, o magneton de Bohr, a intensidade do campo magnético externo, o campo cristalino e a variável de spin, respectivamente, esta última podendo assumir os valores $S_i=-3,-1,1,3$. A expressão para a magnetização média por íon $m=\sum_{i=1}^N\langle S_i\rangle/N$ é dada por

- [x] $m=\frac{3\mu_0e^{-9\beta D}\sinh(3\beta\mu_0h)+\mu_0e^{-\beta D}\sinh(\beta\mu_0h)}{e^{-9\beta D}\cosh(3\beta\mu_0h)+e^{-\beta D}\cosh(\beta\mu_0h)}$
- [ ] $m=\frac{3\mu_0e^{9\beta D}\sinh(3\beta\mu_0h)+\mu_0e^{\beta D}\sinh(\beta\mu_0h)}{e^{9\beta D}\cosh(3\beta\mu_0h)+e^{\beta D}\cosh(\beta\mu_0h)}$
- [ ] $m=2\mu_0\tanh(\beta\mu_0h)$ $\bigl(e^{-9\beta D}\cosh(3\beta\mu_0h)$ $+\,e^{-\beta D}\cosh(\beta\mu_0h)\bigr)$
- [ ] $m=2\mu_0\tanh(\beta\mu_0h)$
- [ ] $m=\frac{\mu_0e^{\beta D}}{e^{-9\beta D}\cosh(3\beta\mu_0h)+e^{-\beta D}\cosh(\beta\mu_0h)}$

# es
Un sistema está formado por $N$ iones magnéticos localizados e independientes, en contacto con un reservorio a temperatura $T$ $[\beta=(k_BT)^{-1}]$. Cada ion tiene energía $\epsilon=-\mu_0hS_i+DS_i^2$, donde $\mu_0$, $h$, $D$ y $S_i$ son, respectivamente, el magnetón de Bohr, la intensidad del campo magnético externo, el campo cristalino y la variable de espín, que puede tomar los valores $S_i=-3,-1,1,3$. La expresión de la magnetización media por ion, $m=\sum_{i=1}^N\langle S_i\rangle/N$, es

# pistas
1. Los iones son independientes: basta con estudiar uno solo, que tiene cuatro estados.
2. Escribe los cuatro pesos $e^{-\beta\epsilon}$. El término $DS^2$ es igual para $S$ y $-S$.
3. Para promediar $S$, junta los estados $S$ y $-S$: aportan con signos opuestos. El momento magnético de un ion es $\mu_0S$.

# errores

1. Tiene cambiado el signo de los exponentes con $D$. La energía es $+DS_i^2$, así que el peso de Boltzmann lleva $e^{-\beta DS_i^2}$.
2. Crece sin límite al aumentar el campo. La magnetización por ion nunca puede pasar de $3\mu_0$, su valor con todos los espines en $S_i=3$.
3. Con un campo muy intenso tiende a $2\mu_0$. Todos los espines quedarían en $S_i=3$, así que el límite tiene que ser $3\mu_0$.
4. No se anula sin campo. Con $h=0$, los valores $S_i$ y $-S_i$ son igual de probables y la magnetización es nula.

# solución
Los iones son independientes, así que cada uno sigue la distribución de Boltzmann por separado. Todos son iguales, y el promedio por ion es el de uno solo.

**Pesos.** El peso de un estado es $e^{-\beta\epsilon}$. Con la abreviatura $x=\beta\mu_0h$,

$$e^{-\beta\epsilon}=e^{\beta\mu_0hS-\beta DS^2}=e^{xS}\,e^{-\beta DS^2}$$

Los estados $S=\pm3$ tienen $S^2=9$, y los estados $S=\pm1$ tienen $S^2=1$.

**Función de partición de un ion.** Se suman los cuatro pesos, juntando $S$ con $-S$:

$$z=e^{-9\beta D}\left(e^{3x}+e^{-3x}\right)+e^{-\beta D}\left(e^{x}+e^{-x}\right)$$

Como $e^y+e^{-y}=2\cosh y$,

$$z=2e^{-9\beta D}\cosh(3x)+2e^{-\beta D}\cosh(x)$$

**Promedio de $S$.** Cada peso se multiplica por su $S$. Los estados $S$ y $-S$ entran con signos opuestos:

$$z\,\mean S=3e^{-9\beta D}\left(e^{3x}-e^{-3x}\right)+e^{-\beta D}\left(e^{x}-e^{-x}\right)$$

Como $e^y-e^{-y}=2\sinh y$,

$$z\,\mean S=6e^{-9\beta D}\sinh(3x)+2e^{-\beta D}\sinh(x)$$

Se divide entre $z$, y el factor 2 común se cancela:

$$\mean S=\frac{3e^{-9\beta D}\sinh(3x)+e^{-\beta D}\sinh(x)}{e^{-9\beta D}\cosh(3x)+e^{-\beta D}\cosh(x)}$$

**Magnetización.** La energía de un momento magnético $\mu$ en el campo es $-\mu h$. Al comparar con $-\mu_0hS_i$, el momento de cada ion es $\mu_0S_i$, y la magnetización por ion es $m=\mu_0\mean S$:

$$m=\frac{3\mu_0e^{-9\beta D}\sinh(3x)+\mu_0e^{-\beta D}\sinh(x)}{e^{-9\beta D}\cosh(3x)+e^{-\beta D}\cosh(x)}$$

**Comprobación.** Sin campo, $x=0$ y $m=0$. Con un campo muy fuerte, todos los iones quedan en $S=3$ y $m\to3\mu_0$.

**Error común.** Escribir $e^{+9\beta D}$ y $e^{+\beta D}$. La energía del campo cristalino es $+DS^2$, y el peso de Boltzmann lleva el signo opuesto.

**Un detalle del enunciado.** La definición impresa, $m=\sum\mean{S_i}/N$, no incluye $\mu_0$, y daría $\mean S$ sin ese factor. La respuesta oficial usa la magnetización $\mu_0\mean S$. Ninguna opción corresponde a $\mean S$ sin $\mu_0$.
