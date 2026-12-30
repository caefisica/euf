---
title: Precesión de un espín en un campo según y
topics: [momento-angular, evolucion]
---

# pt

Considere uma partícula de spin 1/2, cujo momento magnético é $\vec M=\gamma\vec S$, onde $\gamma$ é uma constante. Podemos descrever o estado quântico dessa partícula utilizando o espaço gerado pelos autovetores $|{+}\rangle$ e $|{-}\rangle$ do operador $\hat S_z$, que mede a projeção do spin na direção $z$,

$$\hat S_z|{+}\rangle=\frac\hbar2|{+}\rangle,\qquad\hat S_z|{-}\rangle=-\frac\hbar2|{-}\rangle.$$

A partícula encontra-se sujeita a um campo magnético uniforme $\vec B=B\hat y$, orientado ao longo do eixo $y$, de forma que o hamiltoniano é dado por

$$\hat{\mathcal H}=-\vec M\cdot\vec B=-\gamma B\hat S_y.$$

Inicialmente, no instante $t=0$, ela está no estado $|\psi(0)\rangle=|{+}\rangle$.

(a) Quais são os possíveis valores da projeção do spin no eixo-$y$?

(b) Encontre os autovetores de $\hat S_y$.

(c) Obtenha $|\psi(t)\rangle$ para $t>0$ em termos de $|{+}\rangle$ e $|{-}\rangle$ definidos acima.

(d) Obtenha os valores médios dos observáveis $S_x$, $S_y$ e $S_z$ em função do tempo.

# es

Considera una partícula de espín 1/2, cuyo momento magnético es $\vec M=\gamma\vec S$, donde $\gamma$ es una constante. Podemos describir el estado cuántico de esa partícula con el espacio generado por los vectores propios $|{+}\rangle$ y $|{-}\rangle$ del operador $\hat S_z$, que mide la proyección del espín en la dirección $z$,

$$\hat S_z|{+}\rangle=\frac\hbar2|{+}\rangle,\qquad\hat S_z|{-}\rangle=-\frac\hbar2|{-}\rangle.$$

La partícula está sometida a un campo magnético uniforme $\vec B=B\hat y$, orientado a lo largo del eje $y$, de modo que el hamiltoniano es

$$\hat{\mathcal H}=-\vec M\cdot\vec B=-\gamma B\hat S_y.$$

Inicialmente, en el instante $t=0$, está en el estado $|\psi(0)\rangle=|{+}\rangle$.

(a) ¿Cuáles son los valores posibles de la proyección del espín en el eje $y$?

(b) Encuentra los vectores propios de $\hat S_y$.

(c) Obtén $|\psi(t)\rangle$ para $t>0$ en términos de $|{+}\rangle$ y $|{-}\rangle$ definidos arriba.

(d) Obtén los valores medios de los observables $S_x$, $S_y$ y $S_z$ en función del tiempo.

# pistas

(a) Los valores propios de una componente del espín no dependen del eje elegido.

(b) Escribe $\hat S_y$ con la matriz de Pauli $\sigma_y$ y resuelve su problema de valores propios.

(c) Escribe $|{+}\rangle$ en la base de $\hat S_y$. Cada término gana una fase $e^{-iEt/\hbar}$.

(d) Con $|\psi\rangle=\alpha|{+}\rangle+\beta|{-}\rangle$ y coeficientes reales, $\langle S_x\rangle=\hbar\,\alpha\beta$.

# resultados

(a) $+\dfrac\hbar2$ y $-\dfrac\hbar2$

(b) $|{\pm}\rangle_y=\dfrac1{\sqrt2}\big(|{+}\rangle\pm i|{-}\rangle\big)$, salvo una fase global

(c) $|\psi(t)\rangle=\cos\dfrac{\gamma Bt}2\,|{+}\rangle\allowbreak-\sin\dfrac{\gamma Bt}2\,|{-}\rangle$

(d) Los valores medios son:

- $\langle S_x\rangle=-\dfrac\hbar2\sin\gamma Bt$
- $\langle S_y\rangle=0$
- $\langle S_z\rangle=\dfrac\hbar2\cos\gamma Bt$

# solución

(a) **Matriz.** En la base $|{+}\rangle,|{-}\rangle$:

$$\hat S_y=\frac\hbar2\begin{pmatrix}0&-i\\i&0\end{pmatrix}$$

**Valores propios.** Con $\hat S_y=\dfrac\hbar2\sigma_y$ y $\lambda$ el valor propio de $\sigma_y$:

$$\lambda^2-(-i)(i)=\lambda^2-1=0\;\Rightarrow\;\lambda=\pm1$$

Los valores posibles son $\pm\hbar/2$.

(b) Con $|{\pm}\rangle_y=\alpha|{+}\rangle+\beta|{-}\rangle$, la primera fila de $\sigma_y$ da:

$$-i\beta=\pm\alpha\;\Rightarrow\;\beta=\pm i\alpha$$

Normalizados:

$$|{\pm}\rangle_y=\frac1{\sqrt2}\big(|{+}\rangle\pm i|{-}\rangle\big)$$

(c) **Energías.** $\hat{\mathcal H}=-\gamma B\hat S_y$ tiene los mismos vectores propios:

$$E_\pm=\mp\frac{\hbar\gamma B}2$$

**Estado inicial.** Al sumar los dos vectores de (b):

$$|{+}\rangle=\frac1{\sqrt2}\big(|{+}\rangle_y+|{-}\rangle_y\big)$$

**Evolución.** Con $\varphi=\gamma Bt/2$, las fases $e^{-iE_\pm t/\hbar}$ son $e^{\pm i\varphi}$:

$$|\psi(t)\rangle=\frac1{\sqrt2}\big(e^{i\varphi}|{+}\rangle_y+e^{-i\varphi}|{-}\rangle_y\big)$$

**Vuelta a la base de $\hat S_z$.** El coeficiente de cada estado es:

$$|{+}\rangle:\ \frac{e^{i\varphi}+e^{-i\varphi}}2=\cos\varphi$$

$$|{-}\rangle:\ \frac{i(e^{i\varphi}-e^{-i\varphi})}2=-\sin\varphi$$

$$|\psi(t)\rangle=\cos\frac{\gamma Bt}2\,|{+}\rangle-\sin\frac{\gamma Bt}2\,|{-}\rangle$$

(d) Los coeficientes son $\alpha=\cos\varphi$ y $\beta=-\sin\varphi$, los dos reales.

**Componente $x$.**

$$\langle S_x\rangle=\frac\hbar2(\alpha^*\beta+\beta^*\alpha)=-\hbar\cos\varphi\sin\varphi$$

$$\langle S_x\rangle=-\frac\hbar2\sin\gamma Bt$$

**Componente $y$.**

$$\langle S_y\rangle=\frac\hbar2(-i\alpha^*\beta+i\beta^*\alpha)=0$$

**Componente $z$.**

$$\langle S_z\rangle=\frac\hbar2(|\alpha|^2-|\beta|^2)=\frac\hbar2\cos\gamma Bt$$

El espín gira en el plano $xz$ con frecuencia angular $\gamma B$, alrededor del campo. $\langle S_y\rangle$ no cambia porque $\hat S_y$ conmuta con el hamiltoniano.

**Comprobación.** En $t=0$, la ecuación clásica $\dfrac{d\vec S}{dt}=\gamma\vec S\times\vec B$ da $\hat z\times\hat y=-\hat x$: el espín empieza a girar hacia $-x$, como $\langle S_x\rangle$.
