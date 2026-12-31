---
title: Espín en una dirección a 45°
topics: [momento-angular, formalismo]
---

# pt

Seja o estado do spin de um elétron dado por

$$|\psi\rangle=\alpha\bigg(|z_+\rangle-\frac{\sqrt2}2|z_-\rangle\bigg)$$

$$|z_+\rangle=\begin{pmatrix}1\\0\end{pmatrix},\qquad|z_-\rangle=\begin{pmatrix}0\\1\end{pmatrix}.$$

Lembrando que os operadores de spin $\hat S_x$, $\hat S_y$, $\hat S_z$ podem ser escritos em termos das matrizes de Pauli como $\hat{\mathbf S}=\hbar\,\vec\sigma/2$ (veja formulário), onde

$$\hat S_x|x_+\rangle=+\frac\hbar2|x_+\rangle,\quad\hat S_x|x_-\rangle=-\frac\hbar2|x_-\rangle,$$

$$\hat S_y|y_+\rangle=+\frac\hbar2|y_+\rangle,\quad\hat S_y|y_-\rangle=-\frac\hbar2|y_-\rangle,$$

$$\hat S_z|z_+\rangle=+\frac\hbar2|z_+\rangle,\quad\hat S_z|z_-\rangle=-\frac\hbar2|z_-\rangle,$$

(a) Qual é o valor de $\alpha\in\mathbb R$ para que $|\psi\rangle$ fique normalizado?

(b) Qual é a probabilidade de se medir $-\hbar/2$ para o spin na direção $z$?

(c) Qual é a probabilidade de se medir $+\hbar/2$ para o spin na direção $x$?

(d) Qual é o valor esperado do spin no plano $y=0$ em uma direção de $45^\circ$ entre os eixos $x$ e $z$?

# es

El estado de espín de un electrón es

$$|\psi\rangle=\alpha\bigg(|z_+\rangle-\frac{\sqrt2}2|z_-\rangle\bigg)$$

$$|z_+\rangle=\begin{pmatrix}1\\0\end{pmatrix},\qquad|z_-\rangle=\begin{pmatrix}0\\1\end{pmatrix}.$$

Recuerda que los operadores de espín $\hat S_x$, $\hat S_y$, $\hat S_z$ se pueden escribir en términos de las matrices de Pauli como $\hat{\mathbf S}=\hbar\,\vec\sigma/2$ (mira el formulario), donde

$$\hat S_x|x_+\rangle=+\frac\hbar2|x_+\rangle,\quad\hat S_x|x_-\rangle=-\frac\hbar2|x_-\rangle,$$

$$\hat S_y|y_+\rangle=+\frac\hbar2|y_+\rangle,\quad\hat S_y|y_-\rangle=-\frac\hbar2|y_-\rangle,$$

$$\hat S_z|z_+\rangle=+\frac\hbar2|z_+\rangle,\quad\hat S_z|z_-\rangle=-\frac\hbar2|z_-\rangle,$$

(a) ¿Cuál es el valor de $\alpha\in\mathbb R$ para que $|\psi\rangle$ esté normalizado?

(b) ¿Cuál es la probabilidad de medir $-\hbar/2$ para el espín en la dirección $z$?

(c) ¿Cuál es la probabilidad de medir $+\hbar/2$ para el espín en la dirección $x$?

(d) ¿Cuál es el valor esperado del espín en el plano $y=0$ en una dirección a $45^\circ$ entre los ejes $x$ y $z$?

# pistas

(a) Los estados $|z_\pm\rangle$ son ortonormales.

(b) Es el módulo al cuadrado del coeficiente de $|z_-\rangle$.

(c) Proyecta $|\psi\rangle$ sobre $|x_+\rangle=\frac1{\sqrt2}\big(|z_+\rangle+|z_-\rangle\big)$.

(d) El operador es $\hat{\mathbf S}\cdot\hat n$ con $\hat n=(\hat x+\hat z)/\sqrt2$.

# resultados

(a) $\alpha=\sqrt{\dfrac23}$ (también vale $-\sqrt{\dfrac23}$)

(b) $\dfrac13$

(c) $\dfrac12-\dfrac{\sqrt2}3\approx0{,}029$

(d) $\dfrac{\hbar(\sqrt2-4)}{12}\approx-0{,}22\,\hbar$

# solución

(a) Los estados $|z_\pm\rangle$ son ortonormales:

$$\langle\psi|\psi\rangle=\alpha^2\bigg(1+\frac24\bigg)=\frac32\alpha^2=1$$

$$\alpha=\pm\sqrt{\frac23}$$

Se toma el valor positivo; el signo es una fase global.

(b) El coeficiente de $|z_-\rangle$ es $-\alpha\sqrt2/2$:

$$P=\alpha^2\cdot\frac12=\frac23\cdot\frac12=\frac13$$

(c) El autoestado de $\hat S_x$ con valor $+\hbar/2$ es $|x_+\rangle=\frac1{\sqrt2}\big(|z_+\rangle+|z_-\rangle\big)$:

$$\langle x_+|\psi\rangle=\frac\alpha{\sqrt2}\bigg(1-\frac{\sqrt2}2\bigg)$$

$$P=\frac{\alpha^2}2\bigg(1-\frac{\sqrt2}2\bigg)^2=\frac13\bigg(\frac32-\sqrt2\bigg)$$

$$P=\frac12-\frac{\sqrt2}3\approx0{,}029$$

Es muy probable medir $-\hbar/2$: el estado está casi alineado con $-x$.

(d) **Operador.** La dirección a $45^\circ$ entre $x$ y $z$ es $\hat n=(\hat x+\hat z)/\sqrt2$:

$$\hat S_n=\frac{\hat S_x+\hat S_z}{\sqrt2}$$

**Valor esperado en $z$.** Con las probabilidades de (b), $\frac23$ y $\frac13$:

$$\langle\hat S_z\rangle=\frac\hbar2\bigg(\frac23-\frac13\bigg)=\frac\hbar6$$

**Valor esperado en $x$.** Con $P$ de (c):

$$\langle\hat S_x\rangle=\frac\hbar2(2P-1)=-\frac{\sqrt2\,\hbar}3$$

**Resultado.**

$$\langle\hat S_n\rangle=\frac1{\sqrt2}\bigg(\frac\hbar6-\frac{\sqrt2\,\hbar}3\bigg)$$

$$\langle\hat S_n\rangle=\frac{\hbar(\sqrt2-4)}{12}\approx-0{,}22\,\hbar$$
