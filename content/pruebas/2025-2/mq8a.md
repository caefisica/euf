---
title: Medida en un sistema de tres niveles
topics: [formalismo]
paper: false
---
# pt
Considere um sistema quântico de três níveis, cujo espaço de Hilbert pode ter como base os seguintes estados:

$$\ket1=\begin{pmatrix}1\\0\\0\end{pmatrix},\quad\ket2=\begin{pmatrix}0\\1\\0\end{pmatrix},\quad\ket3=\begin{pmatrix}0\\0\\1\end{pmatrix}.$$

Um observável físico $O$ é representado, nessa base, pela matriz

$$O=s\begin{pmatrix}0&1&0\\1&0&0\\0&0&-1\end{pmatrix},$$

em que $s$ é uma constante. Se, em um certo instante, o sistema se encontrar no estado

$$\ket\psi=\sqrt{\frac13}\,(\ket1-\ket2+\ket3),$$

possíveis resultados de uma medida do observável $O$ nesse instante são

- [x] $-s$ com probabilidade $1$.
- [ ] $-s$ com probabilidade $1/2$ e $s$ com probabilidade $1/2$.
- [ ] $-s$ com probabilidade $2/3$ e $s$ com probabilidade $1/3$.
- [ ] $s$ com probabilidade $1$.
- [ ] $-s$ com probabilidade $3/4$ e $s$ com probabilidade $1/4$.

# es
El espacio de Hilbert de un sistema cuántico de tres niveles puede tener como base los siguientes estados:

$$\ket1=\begin{pmatrix}1\\0\\0\end{pmatrix},\quad\ket2=\begin{pmatrix}0\\1\\0\end{pmatrix},\quad\ket3=\begin{pmatrix}0\\0\\1\end{pmatrix}.$$

Un observable físico $O$ se representa, en esa base, con la matriz

$$O=s\begin{pmatrix}0&1&0\\1&0&0\\0&0&-1\end{pmatrix},$$

donde $s$ es una constante. Si en cierto instante el sistema está en el estado

$$\ket\psi=\sqrt{\frac13}\,(\ket1-\ket2+\ket3),$$

los resultados posibles de una medida del observable $O$ en ese instante son

- [x] $-s$ con probabilidad $1$.
- [ ] $-s$ con probabilidad $1/2$ y $s$ con probabilidad $1/2$.
- [ ] $-s$ con probabilidad $2/3$ y $s$ con probabilidad $1/3$.
- [ ] $s$ con probabilidad $1$.
- [ ] $-s$ con probabilidad $3/4$ y $s$ con probabilidad $1/4$.

# pistas
1. Los resultados posibles son los autovalores de $O$, y las probabilidades salen de proyectar el estado sobre los autovectores.
2. Antes de buscar todos los autovectores, aplica $O$ al estado $\ket\psi$ y mira qué sale.

# errores

1. El promedio de las medidas sería cero, pero en este estado $\langle O\rangle=-s$. El estado es un autovector de $O$ y da un solo resultado.
2. Trata los pesos $\frac13$ de $\ket1$, $\ket2$ y $\ket3$ como probabilidades de $O$. Pero $\ket1$ y $\ket2$ no son autovectores de $O$.
3. Tiene el signo cambiado. $\ket1-\ket2$ y $\ket3$ son autovectores con autovalor $-s$. El de $\ket1+\ket2$ sí es $+s$.
4. El promedio de las medidas sería $-\frac s2$, pero en este estado $\langle O\rangle=-s$. Como $-s$ es el menor autovalor, solo puede salir ese.

# solución
La matriz intercambia $\ket1$ y $\ket2$, y cambia el signo de $\ket3$ (todo por $s$):

$$O\begin{pmatrix}1\\-1\\1\end{pmatrix}=s\begin{pmatrix}-1\\1\\-1\end{pmatrix}=-s\begin{pmatrix}1\\-1\\1\end{pmatrix}$$

El estado ya es un autovector de $O$, con autovalor $-s$. La medida da $-s$ con probabilidad $1$.

**Comprobación.** El único autovector con autovalor $+s$ es $(\ket1+\ket2)/\sqrt2$. Su producto con $\ket\psi$ es proporcional a $1-1=0$, así que la probabilidad de obtener $s$ es cero.

**Error común.** Los pesos $1/3$ de $\ket1$, $\ket2$ y $\ket3$ no son probabilidades de $O$, porque $\ket1$ y $\ket2$ no son autovectores suyos.
