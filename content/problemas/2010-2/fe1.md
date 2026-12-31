---
title: Paredes de dominio en una cadena de espines
topics: [ensembles, entropia]
---

# pt

Imagine que um material magnético unidimensional possa ser modelado como uma cadeia linear de $N+1$ spins. Cada spin interage com os seus primeiros vizinhos de tal maneira que a energia do sistema seja $E=n\epsilon$, onde $n$ é o número de paredes de domínio separando regiões de spin ↑ das regiões de spin ↓, como representado na figura abaixo, sendo as paredes de domínio indicadas por linhas tracejadas. A energia por parede de domínio é $\epsilon$. Considere $N\gg1$ e $n\gg1$.

![Cadeia de spins em grupos alternados para cima e para baixo. Uma linha tracejada separa cada grupo do seguinte](fe1-cadena.svg)

(a) Determine de quantas maneiras as $n$ paredes de domínio podem ser arranjadas.

(b) Determine a entropia $S(E)$ do sistema contendo $n$ paredes de domínio.

(c) Determine a energia interna $E$ como função da temperatura, $E(T)$. Expresse seu resultado em termos de $N$, $\epsilon$, $T$ e constantes físicas apenas.

(d) Esboce a função $E(T)$, indicando os valores de $E$ para $T=0$ e $T\to\infty$.

# es

Imagina que un material magnético unidimensional se puede modelar como una cadena lineal de $N+1$ espines. Cada espín interactúa con sus primeros vecinos de tal manera que la energía del sistema es $E=n\epsilon$, donde $n$ es el número de paredes de dominio que separan regiones de espín ↑ de regiones de espín ↓, como se representa en la figura, con las paredes de dominio indicadas por líneas discontinuas. La energía por pared de dominio es $\epsilon$. Considera $N\gg1$ y $n\gg1$.

![Cadena de espines en grupos alternados hacia arriba y hacia abajo. Una línea discontinua separa cada grupo del siguiente](fe1-cadena.svg)

(a) Determina de cuántas maneras se pueden colocar las $n$ paredes de dominio.

(b) Determina la entropía $S(E)$ del sistema con $n$ paredes de dominio.

(c) Determina la energía interna $E$ como función de la temperatura, $E(T)$. Expresa el resultado solo en términos de $N$, $\epsilon$, $T$ y constantes físicas.

(d) Esboza la función $E(T)$ e indica los valores de $E$ para $T=0$ y $T\to\infty$.

# pistas

(a) Entre $N+1$ espines hay $N$ lugares para una pared.

(b) $S=k_B\ln\Omega$ y $\ln x!\approx x\ln x-x$.

(c) $\dfrac1T=\dfrac{\partial S}{\partial E}$, con $n=E/\epsilon$.

(d) ¿A qué tiende $e^{\epsilon/k_BT}$ en cada límite?

# resultados

(a) $\Omega=\dfrac{N!}{n!\,(N-n)!}$

(b) Con $n=E/\epsilon$:

$$S=k_B\big[N\ln N-n\ln n\allowbreak-(N-n)\ln(N-n)\big]$$

(c) $E=\dfrac{N\epsilon}{e^{\epsilon/k_BT}+1}$

(d) Tu esquema debe mostrar una curva que:

- sale de $E=0$ en $T=0$, casi plana al principio
- crece siempre
- tiende a $\dfrac{N\epsilon}2$ cuando $T\to\infty$

# solución

(a) **Lugares.** Una pared está entre dos espines vecinos. Con $N+1$ espines hay $N$ lugares, y en cada uno cabe una pared o ninguna. Se eligen $n$:

$$\Omega=\frac{N!}{n!\,(N-n)!}$$

Dar la vuelta a todos los espines deja las paredes en su lugar. Eso duplica los estados y suma $k_B\ln2$ a la entropía, despreciable si $N\gg1$.

(b) **Entropía.** $S=k_B\ln\Omega$, con la aproximación de Stirling $\ln x!\approx x\ln x-x$. Los términos lineales se cancelan:

$$-N+n+(N-n)=0$$

$$S=k_B\big[N\ln N-n\ln n\allowbreak-(N-n)\ln(N-n)\big]$$

donde $n=E/\epsilon$.

(c) **Temperatura.**

$$\frac1T=\frac{\partial S}{\partial E}=\frac1\epsilon\frac{\partial S}{\partial n}=\frac{k_B}\epsilon\ln\frac{N-n}n$$

**Se despeja $n$.**

$$\frac{N-n}n=e^{\epsilon/k_BT}\;\Rightarrow\;n=\frac N{e^{\epsilon/k_BT}+1}$$

**Energía.**

$$E(T)=n\epsilon=\frac{N\epsilon}{e^{\epsilon/k_BT}+1}$$

(d) **Límites.**

- $T\to0$: $e^{\epsilon/k_BT}\to\infty$ y $E\to0$. Todos los espines están alineados.
- $T\to\infty$: $e^{\epsilon/k_BT}\to1$ y $E\to N\epsilon/2$. Cada lugar tiene pared con probabilidad $1/2$.

![E sale de cero casi plana, crece y se acerca por debajo a la recta Nε/2](fe1-energia.svg)

La curva sale plana porque a baja temperatura $E\approx N\epsilon\,e^{-\epsilon/k_BT}$.
