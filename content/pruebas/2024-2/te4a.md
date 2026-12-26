---
title: Temperatura en una compresión adiabática cuasiestática
topics: [potenciales, entropia]
paper: false
---
# pt
Considere um certo gás realizando um processo de compressão adiabática quase-estática (em que não há trocas de calor) indo de uma pressão inicial $P_0$ a uma pressão final $P_f>P_0$. Se $N,V$ são o número de mols e volume, respectivamente, e $S$, $U$, $F$ e $H$ os potenciais termodinâmicos entropia, energia interna, energia livre de Helmholtz e entalpia, respectivamente, a quantidade física que caracteriza a variação de temperatura ao longo deste processo é dada por:

- [x] $\left(\dfrac{\partial T}{\partial P}\right)_{S,N}$.
- [ ] $\left(\dfrac{\partial T}{\partial P}\right)_{V,N}$.
- [ ] $\left(\dfrac{\partial T}{\partial P}\right)_{U,N}$.
- [ ] $\left(\dfrac{\partial T}{\partial P}\right)_{F,N}$.
- [ ] $\left(\dfrac{\partial T}{\partial P}\right)_{H,N}$.

# es
Considera cierto gas que realiza un proceso de compresión adiabática cuasiestática (sin intercambio de calor) desde una presión inicial $P_0$ hasta una presión final $P_f>P_0$. Si $N,V$ son el número de moles y el volumen, y $S$, $U$, $F$ y $H$ los potenciales termodinámicos entropía, energía interna, energía libre de Helmholtz y entalpía, respectivamente, la cantidad física que caracteriza la variación de temperatura a lo largo de este proceso es:

# pistas
1. Las cinco alternativas derivan la temperatura respecto de la misma variable. Solo cambia lo que se mantiene constante.
2. Escribe el calor de un proceso cuasiestático en función de la temperatura y de otra variable de estado.
3. Si $\delta Q=0$ en cada paso, ¿qué cantidad no cambia?

# solución
En un proceso cuasiestático y reversible el calor es $\delta Q=T\dd S$. Si no hay intercambio de calor,

$$T\dd S=0\quad\Rightarrow\quad S=\text{constante}$$

El gas tampoco intercambia materia, así que $N$ es constante. La variable que cambia de forma controlada es $P$. La cantidad que dice cuánto varía $T$ en este camino es

$$\left(\frac{\partial T}{\partial P}\right)_{S,N}$$

**Comprobación.** En un gas ideal, $TP^{(1-\gamma)/\gamma}$ es constante sobre la adiabática, y la derivada queda

$$\left(\frac{\partial T}{\partial P}\right)_{S,N}=\frac{\gamma-1}{\gamma}\,\frac TP>0$$

El gas se calienta al comprimirlo, como el aire en un inflador de bicicleta.

**Error común.** La derivada a $H$ constante es el coeficiente de Joule-Thomson. También describe un proceso sin calor, pero es el paso irreversible por una válvula, no una compresión cuasiestática.
