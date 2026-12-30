---
title: Primer instante en que el estado es ortogonal al inicial
topics: [evolucion]
paper: true
---
# pt
Considere um sistema de três níveis cujo hamiltoniano tenha a seguinte representação matricial diagonal em uma base ortonormal

$$\hat H=\frac{\hbar\Delta}{2}\begin{pmatrix}3&0&0\\0&-3&0\\0&0&9\end{pmatrix},$$

onde $\Delta$ é uma constante real positiva. No instante inicial, $t=0$, o vetor de estado do sistema é dado por

$$\ket{\psi(t=0)}=\frac{1}{\sqrt2}\Big(\ket{e_1}+\ket{e_3}\Big),$$

onde os vetores $\ket{e_j}$ $(j=1,2,3)$ são autovetores de $\hat H$, i.e., $\hat H\ket{e_j}=e_j\ket{e_j}$, sendo os seus autovalores $e_j$ tais que $e_1<e_2<e_3$. Qual é o menor instante $t'>0$ no qual o vetor de estado do sistema, $\ket{\psi(t')}$, é ortogonal a $\ket{\psi(t=0)}$?

- [x] $\dfrac{\pi}{6\Delta}$.
- [ ] $\dfrac{2\pi}{9\Delta}$.
- [ ] $\dfrac{2\pi}{\Delta}$.
- [ ] $\dfrac{\pi}{9\Delta}$.
- [ ] $\dfrac{\pi}{3\Delta}$.

# es
Considera un sistema de tres niveles cuyo hamiltoniano tiene la siguiente representación matricial diagonal en una base ortonormal

$$\hat H=\frac{\hbar\Delta}{2}\begin{pmatrix}3&0&0\\0&-3&0\\0&0&9\end{pmatrix},$$

donde $\Delta$ es una constante real positiva. En el instante inicial, $t=0$, el vector de estado del sistema es

$$\ket{\psi(t=0)}=\frac{1}{\sqrt2}\Big(\ket{e_1}+\ket{e_3}\Big),$$

donde los vectores $\ket{e_j}$ $(j=1,2,3)$ son autovectores de $\hat H$, es decir, $\hat H\ket{e_j}=e_j\ket{e_j}$, con autovalores $e_j$ tales que $e_1<e_2<e_3$. ¿Cuál es el menor instante $t'>0$ en el que el vector de estado del sistema, $\ket{\psi(t')}$, es ortogonal a $\ket{\psi(t=0)}$?

# pistas
1. Ordena los autovalores de menor a mayor. $e_1$ no es el primero de la diagonal.
2. Cada autovector evoluciona con su fase, $e^{-ie_jt/\hbar}$.
3. El producto con el estado inicial es la suma de dos fases. ¿Cuándo se cancelan?

# errores

1. Usa solo $e_3=\frac92\hbar\Delta$. Lo que cuenta es la diferencia $e_3-e_1$, y $e_1$ es negativo.
2. En ese instante la fase relativa es $12\pi$, así que el estado ha vuelto al inicial. No es ortogonal.
3. Toma $9\hbar\Delta$ como diferencia de energía: olvida el $\frac12$ del hamiltoniano y también $e_1$. La diferencia es $6\hbar\Delta$.
4. Toma $e_1$ como el primer elemento de la diagonal, $\frac32\hbar\Delta$. El enunciado ordena $e_1<e_2<e_3$, así que $e_1=-\frac32\hbar\Delta$.

# solución
Se escribe el estado en el tiempo $t$ y se pide que su producto con el estado inicial sea cero.

**Los autovalores.** La matriz es diagonal, así que sus autovalores están en la diagonal: $\frac32\hbar\Delta$, $-\frac32\hbar\Delta$ y $\frac92\hbar\Delta$. El enunciado los numera de menor a mayor:

$$e_1=-\frac32\hbar\Delta,\quad e_2=\frac32\hbar\Delta,\quad e_3=\frac92\hbar\Delta$$

El estado inicial combina el menor y el mayor.

**La evolución.** Cada autovector de $\hat H$ se multiplica por la fase de su energía:

$$\ket{\psi(t)}=\frac{1}{\sqrt2}\left(e^{-ie_1t/\hbar}\ket{e_1}+e^{-ie_3t/\hbar}\ket{e_3}\right)$$

**El producto con el estado inicial.** Los vectores $\ket{e_1}$ y $\ket{e_3}$ son ortonormales, y solo quedan los productos de cada uno consigo mismo:

$$\langle\psi(0)|\psi(t)\rangle=\frac12\left(e^{-ie_1t/\hbar}+e^{-ie_3t/\hbar}\right)$$

Se saca la primera fase como factor:

$$=\frac12\,e^{-ie_1t/\hbar}\left(1+e^{-i(e_3-e_1)t/\hbar}\right)$$

**La condición.** El factor de afuera nunca es cero. El paréntesis se anula si

$$e^{-i(e_3-e_1)t/\hbar}=-1$$

Eso ocurre cuando la fase es un múltiplo impar de $\pi$. El menor instante positivo es

$$\frac{(e_3-e_1)\,t'}{\hbar}=\pi\quad\Rightarrow\quad t'=\frac{\pi\hbar}{e_3-e_1}$$

**El valor.** La diferencia de energías es

$$e_3-e_1=\frac92\hbar\Delta+\frac32\hbar\Delta=6\hbar\Delta$$

$$t'=\frac{\pi}{6\Delta}$$

**Comprobación.** En $t'$, las fases son $e^{i\pi/4}$ para $\ket{e_1}$ y $e^{-i3\pi/4}$ para $\ket{e_3}$. Difieren en $\pi$, así que una es la otra con el signo cambiado, y su suma es cero.

**Error común.** Tomar $e_1$ como el primer elemento de la diagonal, $\frac32\hbar\Delta$. La diferencia sería $3\hbar\Delta$ y saldría $\pi/3\Delta$, que está entre las opciones.
