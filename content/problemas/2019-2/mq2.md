---
title: Sistema de tres niveles
topics: [formalismo, evolucion]
---

# pt

Considere um sistema quântico cujo espaço de Hilbert é tridimensional com uma base ortonormal dada pelos vetores $|\alpha_1\rangle$, $|\alpha_2\rangle$ e $|\alpha_3\rangle$. Nessa base (e nessa ordem), o hamiltoniano $H$ do sistema é representado por

$$H=\hbar\omega\begin{pmatrix}0&1&0\\1&0&0\\0&0&2\end{pmatrix},\qquad(1)$$

onde $\omega$ é uma constante positiva.

(a) Determine os autovalores de energia do sistema, $\epsilon_1<\epsilon_2<\epsilon_3$, e os seus respectivos autovetores $|\varphi_1\rangle$, $|\varphi_2\rangle$ e $|\varphi_3\rangle$.

(b) Considere que no instante inicial, $t=0$, o estado do sistema é dado pelo vetor

$$|\psi(0)\rangle=\frac12|\alpha_1\rangle+\frac12|\alpha_2\rangle+\frac1{\sqrt2}|\alpha_3\rangle.$$

Determine os valores que poderiam ser obtidos em uma medida da energia do sistema no instante inicial e suas respectivas probabilidades.

(c) Determine o estado do sistema $|\psi(t)\rangle$ no instante $t>0$ na base $|\alpha_1\rangle$, $|\alpha_2\rangle$ e $|\alpha_3\rangle$.

(d) Considere um observável $A$ cuja representação matricial é dada, na mesma base em que $H$ foi escrito na Eq. (1), por

$$A=a\begin{pmatrix}0&1&0\\1&0&1\\0&1&0\end{pmatrix},$$

onde $a$ é uma constante. Determine o valor esperado do observável $A$ no **estado fundamental** do sistema.

# es

Considera un sistema cuántico cuyo espacio de Hilbert es tridimensional, con una base ortonormal formada por $|\alpha_1\rangle$, $|\alpha_2\rangle$ y $|\alpha_3\rangle$. En esa base (y en ese orden), el hamiltoniano $H$ del sistema es

$$H=\hbar\omega\begin{pmatrix}0&1&0\\1&0&0\\0&0&2\end{pmatrix},\qquad(1)$$

donde $\omega$ es una constante positiva.

(a) Determina los autovalores de energía del sistema, $\epsilon_1<\epsilon_2<\epsilon_3$, y sus autovectores $|\varphi_1\rangle$, $|\varphi_2\rangle$ y $|\varphi_3\rangle$.

(b) En el instante inicial, $t=0$, el estado del sistema es

$$|\psi(0)\rangle=\frac12|\alpha_1\rangle+\frac12|\alpha_2\rangle+\frac1{\sqrt2}|\alpha_3\rangle.$$

Determina los valores que podrían salir al medir la energía del sistema en ese instante, y sus probabilidades.

(c) Determina el estado del sistema $|\psi(t)\rangle$ en el instante $t>0$ en la base $|\alpha_1\rangle$, $|\alpha_2\rangle$ y $|\alpha_3\rangle$.

(d) Considera un observable $A$ representado, en la misma base en que se escribió $H$ en la ecuación (1), por

$$A=a\begin{pmatrix}0&1&0\\1&0&1\\0&1&0\end{pmatrix},$$

donde $a$ es una constante. Determina el valor esperado de $A$ en el **estado fundamental** del sistema.

# pistas

(a) La matriz está formada por bloques. $|\alpha_3\rangle$ ya es un autovector, y solo queda diagonalizar una matriz de $2\times2$.

(b) Escribe $|\psi(0)\rangle$ con los autovectores de (a). Los dos primeros términos forman uno de ellos.

(c) Cada autovector de energía $\epsilon$ se multiplica por $e^{-i\epsilon t/\hbar}$.

(d) El estado fundamental es el de menor energía. Aplica $A$ a su columna.

# resultados

(a) Las energías son $\epsilon_1=-\hbar\omega$, $\epsilon_2=\hbar\omega$ y $\epsilon_3=2\hbar\omega$. Sus autovectores, salvo una fase, son:

$$|\varphi_1\rangle=\frac1{\sqrt2}(|\alpha_1\rangle-|\alpha_2\rangle)$$

$$|\varphi_2\rangle=\frac1{\sqrt2}(|\alpha_1\rangle+|\alpha_2\rangle)$$

$$|\varphi_3\rangle=|\alpha_3\rangle$$

(b) $\hbar\omega$ con probabilidad $\frac12$ y $2\hbar\omega$ con probabilidad $\frac12$. El valor $-\hbar\omega$ no puede salir.

(c) $|\psi(t)\rangle=\dfrac{e^{-i\omega t}}2(|\alpha_1\rangle+|\alpha_2\rangle)\allowbreak+\dfrac{e^{-2i\omega t}}{\sqrt2}|\alpha_3\rangle$

(d) $\langle A\rangle=-a$

# solución

(a) **Bloques.** $H$ no mezcla $|\alpha_3\rangle$ con los otros dos vectores. Por eso $|\alpha_3\rangle$ es un autovector, con energía $2\hbar\omega$.

**Bloque de $2\times2$.** Para los otros dos, con $\epsilon=\lambda\hbar\omega$:

$$\begin{vmatrix}-\lambda&1\\1&-\lambda\end{vmatrix}=\lambda^2-1=0\Rightarrow\lambda=\pm1$$

**Autovectores.** Un vector $(u,v)$ del bloque cumple $v=\lambda u$. Con $\lambda=-1$ queda $(1,-1)$ y con $\lambda=1$ queda $(1,1)$. Los normalizamos con $1/\sqrt2$ y ordenamos por energía:

$$\epsilon_1=-\hbar\omega,\quad|\varphi_1\rangle=\frac1{\sqrt2}(|\alpha_1\rangle-|\alpha_2\rangle)$$

$$\epsilon_2=\hbar\omega,\quad|\varphi_2\rangle=\frac1{\sqrt2}(|\alpha_1\rangle+|\alpha_2\rangle)$$

$$\epsilon_3=2\hbar\omega,\quad|\varphi_3\rangle=|\alpha_3\rangle$$

(b) **Estado en la base de energía.** Los dos primeros términos forman $|\varphi_2\rangle$:

$$\frac12(|\alpha_1\rangle+|\alpha_2\rangle)=\frac1{\sqrt2}|\varphi_2\rangle$$

$$|\psi(0)\rangle=\frac1{\sqrt2}|\varphi_2\rangle+\frac1{\sqrt2}|\varphi_3\rangle$$

**Probabilidades.** Son los cuadrados de los coeficientes:

$$P(\hbar\omega)=\frac12,\quad P(2\hbar\omega)=\frac12$$

El coeficiente de $|\varphi_1\rangle$ es cero, así que $P(-\hbar\omega)=0$.

(c) Cada autovector evoluciona con su propia fase $e^{-i\epsilon t/\hbar}$:

$$|\psi(t)\rangle=\frac{e^{-i\omega t}}{\sqrt2}|\varphi_2\rangle+\frac{e^{-2i\omega t}}{\sqrt2}|\varphi_3\rangle$$

Volvemos a la base original:

$$|\psi(t)\rangle=\frac{e^{-i\omega t}}2(|\alpha_1\rangle+|\alpha_2\rangle)\allowbreak+\frac{e^{-2i\omega t}}{\sqrt2}|\alpha_3\rangle$$

(d) El estado fundamental es $|\varphi_1\rangle$, el de energía $-\hbar\omega$. Le aplicamos $A$:

$$A|\varphi_1\rangle=\frac a{\sqrt2}\begin{pmatrix}0&1&0\\1&0&1\\0&1&0\end{pmatrix}\begin{pmatrix}1\\-1\\0\end{pmatrix}\allowbreak=\frac a{\sqrt2}\begin{pmatrix}-1\\1\\-1\end{pmatrix}$$

Multiplicamos por la fila de $\langle\varphi_1|$:

$$\langle A\rangle=\frac a2\begin{pmatrix}1&-1&0\end{pmatrix}\begin{pmatrix}-1\\1\\-1\end{pmatrix}\allowbreak=\frac a2(-1-1)=-a$$
