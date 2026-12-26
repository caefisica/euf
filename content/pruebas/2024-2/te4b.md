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

# solución
En un proceso cuasiestático y reversible el calor es $\delta Q=T\dd S$. Si no hay intercambio de calor,

$$T\dd S=0\quad\Rightarrow\quad S=\text{constante}$$

El gas tampoco intercambia materia, así que $N$ es constante. La variable que cambia de forma controlada es $V$. La cantidad que dice cuánto varía $T$ en este camino es

$$\left(\frac{\partial T}{\partial V}\right)_{S,N}$$

**Comprobación.** En un gas ideal, $TV^{\gamma-1}$ es constante sobre la adiabática, y la derivada queda

$$\left(\frac{\partial T}{\partial V}\right)_{S,N}=-(\gamma-1)\frac TV<0$$

El gas se enfría al expandirse, porque hace trabajo a costa de su energía interna.

**Error común.** La derivada a $U$ constante describe la expansión libre. También ocurre sin calor, pero es irreversible y el gas no hace trabajo. Aquí el proceso es cuasiestático, el gas hace trabajo y $U$ disminuye.
