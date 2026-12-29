---
title: Dos espines de Ising
topics: [ensembles]
paper: false
---
# pt
O modelo de Ising é um modelo fundamental em física estatística, estudado inicialmente por E. Ising, sob a supervisão de W. Lenz, na década de 1920. Em sua versão ferromagnética, os íons magnéticos vizinhos, de spin $1/2$, interagem entre si de acordo com um acoplamento $J$ constante e positivo, e o estado do $i$-ésimo spin é representado pela variável adimensional $s_i=\pm1$. Considere aqui a situação em que há apenas dois spins interagindo segundo o hamiltoniano

$$\mathcal H=-Js_1s_2,$$

em equilíbrio térmico com um reservatório à temperatura $T$. Nesta situação, sendo $\beta=1/(\kB T)$ e $\kB$ a constante de Boltzmann, qual é a probabilidade de observarmos o par de spins no estado $(s_1,s_2)=(+1,+1)$?

- [x] $\dfrac{\ee^{\beta J}}{2(\ee^{\beta J}+\ee^{-\beta J})}$
- [ ] $\dfrac{\ee^{-\beta J}}{\ee^{\beta J}+\ee^{-\beta J}}$
- [ ] $\ee^{\beta J}$
- [ ] $\dfrac{2\ee^{-\beta J}}{\ee^{\beta J}+\ee^{-\beta J}}$
- [ ] $\dfrac{\ee^{-\beta J}}{2(\ee^{\beta J}+\ee^{-\beta J})}$

# es
El modelo de Ising es un modelo fundamental de la física estadística, estudiado inicialmente por E. Ising, bajo la supervisión de W. Lenz, en la década de 1920. En su versión ferromagnética, los iones magnéticos vecinos, de espín $1/2$, interactúan entre sí con un acoplamiento $J$ constante y positivo, y el estado del $i$-ésimo espín se representa con la variable adimensional $s_i=\pm1$. Considera aquí la situación en que solo hay dos espines que interactúan según el hamiltoniano

$$\mathcal H=-Js_1s_2,$$

en equilibrio térmico con un reservorio a la temperatura $T$. En esta situación, si $\beta=1/(\kB T)$ y $\kB$ es la constante de Boltzmann, ¿cuál es la probabilidad de observar el par de espines en el estado $(s_1,s_2)=(+1,+1)$?

# pistas
1. El par tiene cuatro estados. Escribe la energía de cada uno.
2. La probabilidad de un estado es $\ee^{-\beta\mathcal H}/Z$, donde $Z$ suma los cuatro factores.

# errores

1. Es la probabilidad de que los espines sean opuestos, en cualquiera de los dos estados. Con espines iguales la energía es $-J$ y el peso es $\ee^{\beta J}$.
2. Es el peso de Boltzmann sin dividir entre $Z$. Es mayor que 1, así que no puede ser una probabilidad.
3. Cuando $T\to\infty$ da 1. En ese límite los cuatro estados son igual de probables y cada uno debe tener $\frac14$.
4. Es la probabilidad de $(+1,-1)$. Con espines iguales $s_1s_2=1$, la energía es $-J$ y el exponente es positivo.

# solución
El par está en equilibrio con un reservorio, así que vale la distribución canónica: un estado de energía $\mathcal H$ tiene probabilidad $\ee^{-\beta\mathcal H}/Z$.

**Estados y energías.** Cada espín vale $+1$ o $-1$, lo que da $2\cdot2=4$ estados. La energía depende del producto $s_1s_2$:

- espines iguales, $(+1,+1)$ y $(-1,-1)$: $s_1s_2=+1$ y $\mathcal H=-J$;
- espines opuestos, $(+1,-1)$ y $(-1,+1)$: $s_1s_2=-1$ y $\mathcal H=+J$.

**Pesos.** Los estados de energía $-J$ pesan $\ee^{\beta J}$, y los de energía $+J$ pesan $\ee^{-\beta J}$.

**Función de partición.** Se suman los cuatro pesos, dos de cada tipo:

$$Z=2\ee^{\beta J}+2\ee^{-\beta J}=2\left(\ee^{\beta J}+\ee^{-\beta J}\right)$$

**Probabilidad.** El estado $(+1,+1)$ es uno solo, de energía $-J$. Su peso se divide entre $Z$:

$$P=\frac{\ee^{\beta J}}{2(\ee^{\beta J}+\ee^{-\beta J})}$$

**Comprobación.** Si $T\to\infty$, $\beta\to0$ y $P=1/4$: los cuatro estados son igual de probables. Si $T\to0$, $P\to1/2$, porque los espines se alinean y quedan dos estados con la misma energía.

**Error común.** Sin el factor 2 se obtiene la probabilidad de que los espines sean iguales, en cualquiera de los dos estados.
