---
title: Precesión de un espín en un campo magnético
topics: [evolucion, momento-angular]
---

# pt

Uma partícula de spin ½ tem momento de dipolo magnético $\vec\mu=\gamma\vec S$, onde $\gamma$ é uma constante real e $\vec S=\dfrac\hbar2\vec\sigma$ é o operador de spin, sendo

$$\sigma_x=\begin{pmatrix}0&1\\1&0\end{pmatrix},\quad\allowbreak\sigma_y=\begin{pmatrix}0&-i\\i&0\end{pmatrix},\quad\allowbreak\sigma_z=\begin{pmatrix}1&0\\0&-1\end{pmatrix}$$

as matrizes de Pauli. Se essa partícula está imersa num campo magnético uniforme $\vec B$, o hamiltoniano que governa a dinâmica do spin é $H=-\vec\mu\cdot\vec B$. No que segue, suponha que o campo magnético esteja na direção do eixo $Oz$.

(a) Dê a forma explícita do operador hamiltoniano como uma matriz $2\times2$, em termos de $\gamma$, $\hbar$ e $B$.

(b) Escreva as expressões para os estados estacionários como vetores-coluna normalizados e indique suas respectivas energias.

(c) No instante inicial, $t=0$, a partícula é preparada no estado de spin

$$\chi(0)=\frac1{\sqrt2}\begin{pmatrix}1\\e^{i\alpha}\end{pmatrix}\quad\text{(com }\alpha\text{ real)}.$$

Qual será o estado de spin, $\chi(t)$, num instante $t$ posterior?

(d) Nesse instante posterior é feita uma medida de $S_x$, a componente do spin segundo o eixo $Ox$. Qual a probabilidade $P_+(t)$ de se obter o valor $+\hbar/2$?

# es

Una partícula de espín ½ tiene momento dipolar magnético $\vec\mu=\gamma\vec S$, donde $\gamma$ es una constante real y $\vec S=\dfrac\hbar2\vec\sigma$ es el operador de espín, con

$$\sigma_x=\begin{pmatrix}0&1\\1&0\end{pmatrix},\quad\allowbreak\sigma_y=\begin{pmatrix}0&-i\\i&0\end{pmatrix},\quad\allowbreak\sigma_z=\begin{pmatrix}1&0\\0&-1\end{pmatrix}$$

las matrices de Pauli. Si esta partícula está en un campo magnético uniforme $\vec B$, el hamiltoniano que gobierna la dinámica del espín es $H=-\vec\mu\cdot\vec B$. En lo que sigue, supón que el campo magnético está en la dirección del eje $Oz$.

(a) Da la forma explícita del operador hamiltoniano como una matriz $2\times2$, en términos de $\gamma$, $\hbar$ y $B$.

(b) Escribe las expresiones para los estados estacionarios como vectores columna normalizados e indica sus respectivas energías.

(c) En el instante inicial, $t=0$, la partícula se prepara en el estado de espín

$$\chi(0)=\frac1{\sqrt2}\begin{pmatrix}1\\e^{i\alpha}\end{pmatrix}\quad\text{(con }\alpha\text{ real)}.$$

¿Cuál será el estado de espín, $\chi(t)$, en un instante $t$ posterior?

(d) En ese instante posterior se mide $S_x$, la componente del espín según el eje $Ox$. ¿Cuál es la probabilidad $P_+(t)$ de obtener el valor $+\hbar/2$?

# pistas

(a) Con $\vec B=B\hat z$, solo queda $S_z$.

(b) La matriz ya es diagonal.

(c) Cada componente se multiplica por $e^{-iEt/\hbar}$, con su propia energía.

(d) Proyecta sobre el autovector de $\sigma_x$ con autovalor $+1$. Usa $|1+e^{i\delta}|^2=4\cos^2(\delta/2)$.

# resultados

(a) $H=-\dfrac{\gamma\hbar B}2\begin{pmatrix}1&0\\0&-1\end{pmatrix}$

(b) Son dos:

- $\begin{pmatrix}1\\0\end{pmatrix}$, con $E_+=-\dfrac{\gamma\hbar B}2$
- $\begin{pmatrix}0\\1\end{pmatrix}$, con $E_-=+\dfrac{\gamma\hbar B}2$

(c) $\chi(t)=\dfrac1{\sqrt2}\begin{pmatrix}e^{i\gamma Bt/2}\\e^{i\alpha}e^{-i\gamma Bt/2}\end{pmatrix}$

(d) $P_+(t)=\cos^2\bigg(\dfrac{\gamma Bt-\alpha}2\bigg)$

# solución

(a) **Hamiltoniano.** Con $\vec B=B\hat z$:

$$H=-\gamma BS_z=-\frac{\gamma\hbar B}2\begin{pmatrix}1&0\\0&-1\end{pmatrix}$$

(b) **Autovectores.** La matriz es diagonal. Los estados estacionarios son los de $S_z$:

$$\chi_+=\begin{pmatrix}1\\0\end{pmatrix},\qquad E_+=-\frac{\gamma\hbar B}2$$

$$\chi_-=\begin{pmatrix}0\\1\end{pmatrix},\qquad E_-=+\frac{\gamma\hbar B}2$$

(c) **Evolución.** El estado inicial es $\big(\chi_++e^{i\alpha}\chi_-\big)/\sqrt2$. Cada parte gira con su energía:

$$\chi(t)=\frac{e^{-iE_+t/\hbar}\chi_++e^{i\alpha}e^{-iE_-t/\hbar}\chi_-}{\sqrt2}$$

$$\chi(t)=\frac1{\sqrt2}\begin{pmatrix}e^{i\gamma Bt/2}\\e^{i\alpha}e^{-i\gamma Bt/2}\end{pmatrix}$$

(d) **Estado con $S_x=+\hbar/2$.** Es el autovector de $\sigma_x$ con autovalor $+1$:

$$\chi_x=\frac1{\sqrt2}\begin{pmatrix}1\\1\end{pmatrix}$$

**Amplitud.**

$$\chi_x^\dagger\chi(t)=\frac12\big[e^{i\gamma Bt/2}+e^{i\alpha}e^{-i\gamma Bt/2}\big]$$

**Probabilidad.** Se saca $e^{i\gamma Bt/2}$, que tiene módulo 1:

$$P_+(t)=\frac14\big|1+e^{i(\alpha-\gamma Bt)}\big|^2$$

$$P_+(t)=\cos^2\bigg(\frac{\gamma Bt-\alpha}2\bigg)$$

El espín gira alrededor de $Oz$ con frecuencia angular $\gamma B$, la frecuencia de Larmor.
