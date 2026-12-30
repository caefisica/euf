---
title: Sistema de tres estados
topics: [formalismo, evolucion]
---

# pt

Considere um sistema quântico cujo espaço de Hilbert é gerado por uma **base ortonormal** de 3 estados $|1\rangle$, $|2\rangle$ e $|3\rangle$. Um estado genérico do sistema pode ser representado nessa base através de um vetor coluna $\begin{pmatrix}x\\y\\z\end{pmatrix}$, onde $x$, $y$ e $z$ são coeficientes complexos. A Hamiltoniana do sistema, por sua vez, pode ser representada nessa mesma base através de uma matriz quadrada complexa

$$H=\begin{pmatrix}E_1&0&0\\0&E_2&M_{23}\\0&-&E_3\end{pmatrix}.$$

(a) Qual é o valor do único elemento da matriz $H$ que está faltando? Qual é o valor da parte imaginária de $E_3$?

(b) Um certo observável $A$ atua sobre os estados da base da seguinte forma

$$\begin{aligned}A|1\rangle&=2|1\rangle,\\A|2\rangle&=2|2\rangle,\\A|3\rangle&=|3\rangle.\end{aligned}$$

Escreva a matriz que representa $A$ nessa base. Este observável pode ser medido simultaneamente com a energia? Justifique.

(c) Quais são os autovalores de energia do sistema?

(d) Suponha que $E_1=1$, $E_2=E_3=3$ e $M_{23}=1$ e que o sistema seja preparado no instante $t=0$ no estado $\begin{pmatrix}0\\1\\0\end{pmatrix}$. Encontre o estado para $t>0$.

# es

Considera un sistema cuántico cuyo espacio de Hilbert está generado por una **base ortonormal** de 3 estados $|1\rangle$, $|2\rangle$ y $|3\rangle$. Un estado genérico del sistema se representa en esa base con un vector columna $\begin{pmatrix}x\\y\\z\end{pmatrix}$, donde $x$, $y$ y $z$ son coeficientes complejos. La hamiltoniana del sistema se representa en la misma base con una matriz cuadrada compleja

$$H=\begin{pmatrix}E_1&0&0\\0&E_2&M_{23}\\0&-&E_3\end{pmatrix}.$$

(a) ¿Cuánto vale el único elemento de la matriz $H$ que falta? ¿Cuánto vale la parte imaginaria de $E_3$?

(b) Cierto observable $A$ actúa sobre los estados de la base de esta forma:

$$\begin{aligned}A|1\rangle&=2|1\rangle,\\A|2\rangle&=2|2\rangle,\\A|3\rangle&=|3\rangle.\end{aligned}$$

Escribe la matriz que representa $A$ en esa base. ¿Se puede medir este observable simultáneamente con la energía? Justifica.

(c) ¿Cuáles son los autovalores de energía del sistema?

(d) Supón que $E_1=1$, $E_2=E_3=3$ y $M_{23}=1$, y que el sistema se prepara en el instante $t=0$ en el estado $\begin{pmatrix}0\\1\\0\end{pmatrix}$. Encuentra el estado para $t>0$.

# pistas

(a) La hamiltoniana es hermítica: $H_{ij}=H_{ji}^*$.

(b) Dos observables se pueden medir simultáneamente si conmutan. Calcula $[H,A]$.

(c) $|1\rangle$ ya es autoestado. Queda un bloque de $2\times2$.

(d) Escribe el estado inicial como suma de los dos autoestados del bloque y dale a cada uno su fase $e^{-iEt/\hbar}$.

# resultados

(a) El elemento que falta es $M_{23}^*$, y la parte imaginaria de $E_3$ es cero.

(b) $A=\begin{pmatrix}2&0&0\\0&2&0\\0&0&1\end{pmatrix}$

No, si $M_{23}\neq0$. Tu respuesta debe decir que $[H,A]\neq0$. Solo se podría con $M_{23}=0$.

(c) $E_1$ y

$E_\pm=\dfrac{E_2+E_3}2\allowbreak\pm\sqrt{\left(\dfrac{E_2-E_3}2\right)^2+|M_{23}|^2}$

(d) $|\psi(t)\rangle=e^{-3it/\hbar}\begin{pmatrix}0\\\cos(t/\hbar)\\-i\sin(t/\hbar)\end{pmatrix}$

# solución

(a) La energía es un observable, así que $H$ es hermítica: $H_{ij}=H_{ji}^*$.

**Elemento que falta.**

$$H_{32}=H_{23}^*=M_{23}^*$$

**Diagonal.** $E_3=E_3^*$, es decir, $E_3$ es real:

$$\operatorname{Im}E_3=0$$

(b) **Matriz.** Los estados de la base son autoestados de $A$, así que la matriz es diagonal:

$$A=\begin{pmatrix}2&0&0\\0&2&0\\0&0&1\end{pmatrix}$$

**Conmutador.** Como $A$ es diagonal, $[H,A]_{ij}=H_{ij}(A_{jj}-A_{ii})$. Solo quedan los elementos que unen $|2\rangle$ y $|3\rangle$:

$$[H,A]=\begin{pmatrix}0&0&0\\0&0&-M_{23}\\0&M_{23}^*&0\end{pmatrix}$$

Si $M_{23}\neq0$, el conmutador no es cero: no hay una base común de autoestados, y $A$ y la energía no se pueden medir simultáneamente.

(c) **Primer autovalor.** $H|1\rangle=E_1|1\rangle$, así que $E_1$ es un autovalor.

**Bloque de $|2\rangle$ y $|3\rangle$.**

$$\begin{vmatrix}E_2-E&M_{23}\\M_{23}^*&E_3-E\end{vmatrix}=0$$

$$E^2-(E_2+E_3)E+E_2E_3-|M_{23}|^2=0$$

**Soluciones.** Con $(E_2+E_3)^2-4E_2E_3=(E_2-E_3)^2$:

$$E_\pm=\frac{E_2+E_3}2\pm\Delta$$

$$\Delta=\sqrt{\left(\frac{E_2-E_3}2\right)^2+|M_{23}|^2}$$

(d) **Energías.** Con los valores dados:

$$E_\pm=3\pm1\;\Rightarrow\;E_+=4,\quad E_-=2$$

**Autoestados del bloque.** En $(H-E)v=0$, la segunda fila da $(3-E)y+z=0$, es decir, $z=\pm y$:

$$|\pm\rangle=\frac1{\sqrt2}\begin{pmatrix}0\\1\\\pm1\end{pmatrix}$$

**Estado inicial.**

$$\begin{pmatrix}0\\1\\0\end{pmatrix}=\frac1{\sqrt2}\left(|+\rangle+|-\rangle\right)$$

**Evolución.** Cada autoestado gana su fase:

$$|\psi(t)\rangle=\frac{e^{-4it/\hbar}|+\rangle+e^{-2it/\hbar}|-\rangle}{\sqrt2}$$

**Componentes.** Sacamos el factor común $e^{-3it/\hbar}$:

$$|\psi(t)\rangle=\frac{e^{-3it/\hbar}}2\begin{pmatrix}0\\e^{-it/\hbar}+e^{it/\hbar}\\e^{-it/\hbar}-e^{it/\hbar}\end{pmatrix}$$

$$|\psi(t)\rangle=e^{-3it/\hbar}\begin{pmatrix}0\\\cos(t/\hbar)\\-i\sin(t/\hbar)\end{pmatrix}$$

**Comprobación.** La norma es 1 en todo momento, y el sistema oscila entre $|2\rangle$ y $|3\rangle$. Nunca llega a $|1\rangle$, porque $H$ no lo une con los otros dos.
