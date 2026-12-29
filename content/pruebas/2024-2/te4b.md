---
title: Temperatura en una expansión adiabática cuasiestática
topics: [potenciales, entropia]
paper: false
---
# pt
Considere um certo gás realizando um processo de expansão adiabática quase-estática (em que não há trocas de calor) indo de um volume inicial $V_0$ a um volume final $V_f>V_0$. Se $N,P$ são o número de mols e pressão, respectivamente, e $S$, $U$, $F$ e $H$ os potenciais termodinâmicos entropia, energia interna, energia livre de Helmholtz e entalpia, a quantidade física que caracteriza a variação de temperatura ao longo deste processo é dada por:

- [x] $\left(\dfrac{\partial T}{\partial V}\right)_{S,N}$.
- [ ] $\left(\dfrac{\partial T}{\partial V}\right)_{P,N}$.
- [ ] $\left(\dfrac{\partial T}{\partial V}\right)_{U,N}$.
- [ ] $\left(\dfrac{\partial T}{\partial V}\right)_{F,N}$.
- [ ] $\left(\dfrac{\partial T}{\partial V}\right)_{H,N}$.

# es
Considera cierto gas que realiza un proceso de expansión adiabática cuasiestática (sin intercambio de calor) desde un volumen inicial $V_0$ hasta un volumen final $V_f>V_0$. Si $N,P$ son el número de moles y la presión, respectivamente, y $S$, $U$, $F$ y $H$ los potenciales termodinámicos entropía, energía interna, energía libre de Helmholtz y entalpía, la cantidad física que caracteriza la variación de temperatura a lo largo de este proceso es:

# pistas
1. Las cinco alternativas derivan la temperatura respecto de la misma variable. Solo cambia lo que se mantiene constante.
2. Escribe el calor de un proceso cuasiestático en función de la temperatura y de otra variable de estado.
3. Si $\delta Q=0$ en cada paso, ¿qué cantidad no cambia?

# errores

1. Mantiene fija la presión, pero en una expansión adiabática la presión disminuye.
2. Describe la expansión libre, que es irreversible y sin trabajo. Aquí el gas hace trabajo y $U$ disminuye.
3. Mantiene fija la energía libre $F$. Lo que no cambia en un proceso cuasiestático sin calor es la entropía.
4. Mantiene fija la entalpía, como en el paso irreversible por una válvula. En una expansión cuasiestática sin calor lo que se conserva es $S$.

# solución
La variación de temperatura en un proceso se describe con una derivada parcial de $T$. Hay que ver qué variable cambia, que va en el denominador, y cuáles quedan fijas, que van como subíndices.

**Qué queda fijo: la entropía.** En un proceso cuasiestático, sin rozamiento, el gas pasa por estados de equilibrio y el calor es $\delta Q=T\dd S$. Es adiabático, $\delta Q=0$, y $T$ no es cero:

$$T\dd S=0\quad\Rightarrow\quad\dd S=0\quad\Rightarrow\quad S=\text{constante}$$

**Qué queda fijo: la materia.** El gas está encerrado, así que $N$ es constante.

**Qué cambia.** El enunciado describe la expansión por su volumen, que va de $V_0$ a $V_f$.

**Derivada.** El estado de un gas simple queda definido por tres variables. Con $S$, $V$ y $N$, la temperatura es $T(S,V,N)$, y su diferencial es

$$\begin{aligned}\dd T={}&\left(\frac{\partial T}{\partial S}\right)_{V,N}\dd S+\left(\frac{\partial T}{\partial V}\right)_{S,N}\dd V\\&+\left(\frac{\partial T}{\partial N}\right)_{S,V}\dd N\end{aligned}$$

Con $\dd S=0$ y $\dd N=0$ solo queda el término de $\dd V$. La cantidad que dice cuánto varía $T$ en este camino es

$$\left(\frac{\partial T}{\partial V}\right)_{S,N}$$

**Comprobación.** En un gas ideal, $TV^{\gamma-1}$ es constante sobre la adiabática, y la derivada queda

$$\left(\frac{\partial T}{\partial V}\right)_{S,N}=-(\gamma-1)\frac TV<0$$

El gas se enfría al expandirse, porque hace trabajo a costa de su energía interna.

**Error común.** La derivada a $U$ constante describe la expansión libre. También ocurre sin calor, pero es irreversible y el gas no hace trabajo. Aquí el proceso es cuasiestático, el gas hace trabajo y $U$ disminuye.
