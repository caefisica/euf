---
title: Iones con campo cristalino y espines ±1 y ±3, momento cuadrupolar
topics: [ensembles]
paper: false
---
# pt
Um sistema é formado por $N$ íons magnéticos localizados e independentes, em contato com um reservatório à temperatura $T$ $[\beta=(k_BT)^{-1}]$. Cada íon tem energia dada por $\epsilon=-\mu_0hS_i+DS_i^2$, onde $\mu_0,h,D$ e $S_i$ denotam, respectivamente, o magneton de Bohr, a intensidade do campo magnético externo, o campo cristalino e a variável de spin, respectivamente, esta última podendo assumir os valores $S_i=-3,-1,1,3$. A expressão para o momento de quadrupolo médio por íon $q=\sum_{i=1}^N\langle S_i^2\rangle/N$ é dada por

- [x] $q=\frac{9e^{-9\beta D}\cosh(3\beta\mu_0h)+e^{-\beta D}\cosh(\beta\mu_0h)}{e^{-9\beta D}\cosh(3\beta\mu_0h)+e^{-\beta D}\cosh(\beta\mu_0h)}$
- [ ] $q=\frac{9e^{-9\beta D}\sinh(3\beta\mu_0h)+e^{-\beta D}\sinh(\beta\mu_0h)}{e^{-9\beta D}\cosh(3\beta\mu_0h)+e^{-\beta D}\cosh(\beta\mu_0h)}$
- [ ] $q=-\frac{9e^{9\beta D}\sinh(3\beta\mu_0h)+e^{\beta D}\sinh(\beta\mu_0h)}{e^{9\beta D}\cosh(3\beta\mu_0h)+e^{\beta D}\cosh(\beta\mu_0h)}$
- [ ] $q=-\frac{9e^{9\beta D}\cosh(3\beta\mu_0h)+e^{\beta D}\cosh(\beta\mu_0h)}{e^{9\beta D}\cosh(3\beta\mu_0h)+e^{\beta D}\cosh(\beta\mu_0h)}$
- [ ] $q=\frac{2\cosh(\beta\mu_0h)}{e^{\beta D}+2\cosh(\beta\mu_0h)}$

# es
Un sistema está formado por $N$ iones magnéticos localizados e independientes, en contacto con un reservorio a temperatura $T$ $[\beta=(k_BT)^{-1}]$. Cada ion tiene energía $\epsilon=-\mu_0hS_i+DS_i^2$, donde $\mu_0$, $h$, $D$ y $S_i$ son, respectivamente, el magnetón de Bohr, la intensidad del campo magnético externo, el campo cristalino y la variable de espín, que puede tomar los valores $S_i=-3,-1,1,3$. La expresión del momento cuadrupolar medio por ion, $q=\sum_{i=1}^N\langle S_i^2\rangle/N$, es

# pistas
1. Los iones son independientes: basta con estudiar uno solo, que tiene cuatro estados.
2. Escribe los cuatro pesos $e^{-\beta\epsilon}$. El término $DS^2$ es igual para $S$ y $-S$.
3. Para promediar $S^2$, junta los estados $S$ y $-S$: los dos aportan con el mismo signo.

# errores

1. Pone $\sinh$ en el numerador, como si promediara $S_i$. $S_i^2$ no cambia de signo y da $\cosh$. Sin campo daría $q=0$, pero $S_i^2$ vale al menos 1.
2. Es el promedio de una magnitud positiva, así que no puede ser negativo. Además, usa $\sinh$ y tiene cambiado el signo de los exponentes con $D$.
3. Es el promedio de una magnitud positiva, así que no puede ser negativo. Además, tiene cambiado el signo de los exponentes con $D$.
4. Es la respuesta para un espín que toma los valores $-1$, $0$ y $1$. Aquí los valores son $\pm1$ y $\pm3$.

# solución
Los iones son independientes, así que cada uno sigue la distribución de Boltzmann por separado. Todos son iguales, y el promedio por ion es el de uno solo: $q=\mean{S^2}$.

**Pesos.** El peso de un estado es $e^{-\beta\epsilon}$. Con la abreviatura $x=\beta\mu_0h$,

$$e^{-\beta\epsilon}=e^{\beta\mu_0hS-\beta DS^2}=e^{xS}\,e^{-\beta DS^2}$$

Los estados $S=\pm3$ tienen $S^2=9$, y los estados $S=\pm1$ tienen $S^2=1$.

**Función de partición de un ion.** Se suman los cuatro pesos, juntando $S$ con $-S$:

$$z=e^{-9\beta D}\left(e^{3x}+e^{-3x}\right)+e^{-\beta D}\left(e^{x}+e^{-x}\right)$$

Como $e^y+e^{-y}=2\cosh y$,

$$z=2e^{-9\beta D}\cosh(3x)+2e^{-\beta D}\cosh(x)$$

**Promedio de $S^2$.** Cada peso se multiplica por su $S^2$, que es 9 para $\pm3$ y 1 para $\pm1$, y la suma se divide entre $z$:

$$\mean{S^2}=\frac{9\cdot2e^{-9\beta D}\cosh(3x)+1\cdot2e^{-\beta D}\cosh(x)}{z}$$

El factor 2 está en todos los términos de arriba y de abajo, y se cancela:

$$q=\frac{9e^{-9\beta D}\cosh(3x)+e^{-\beta D}\cosh(x)}{e^{-9\beta D}\cosh(3x)+e^{-\beta D}\cosh(x)}$$

**Comprobación.** Con $D=0$ y $h=0$, los cuatro estados son igual de probables y $q=\frac{9+1}2=5$. Si $D$ es grande y positivo, solo quedan los estados $\pm1$ y $q\to1$.

**Error común.** Poner $\sinh$ en el numerador. El seno hiperbólico aparece al promediar $S$, que cambia de signo. $S^2$ es par y da $\cosh$. Además, $q$ nunca puede ser negativo.
