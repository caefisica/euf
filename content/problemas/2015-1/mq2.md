---
title: Medidas sobre un singlete
topics: [momento-angular, formalismo]
---

# pt

Seja um sistema composto por um par $\mathbf A$ e $\mathbf B$ de spins $1/2$ descrito pelo estado

$$|\psi\rangle=\alpha\big(|z_+^{\mathbf A}\rangle\otimes|z_-^{\mathbf B}\rangle-|z_-^{\mathbf A}\rangle\otimes|z_+^{\mathbf B}\rangle\big)$$

onde

$$\hat S_x|x_\pm^{\mathbf A}\rangle=\pm\frac\hbar2|x_\pm^{\mathbf A}\rangle,\quad\langle x_\pm^{\mathbf A}|x_\pm^{\mathbf A}\rangle=1,$$

$$\hat S_y|y_\pm^{\mathbf A}\rangle=\pm\frac\hbar2|y_\pm^{\mathbf A}\rangle,\quad\langle y_\pm^{\mathbf A}|y_\pm^{\mathbf A}\rangle=1,$$

$$\hat S_z|z_\pm^{\mathbf A}\rangle=\pm\frac\hbar2|z_\pm^{\mathbf A}\rangle,\quad\langle z_\pm^{\mathbf A}|z_\pm^{\mathbf A}\rangle=1,$$

(e analogamente para $\mathbf B$) e onde escrevemos os operadores de spin como

$$\hat S_x=\frac\hbar2\begin{pmatrix}0&1\\1&0\end{pmatrix},\quad\hat S_y=\frac\hbar2\begin{pmatrix}0&-i\\i&0\end{pmatrix},$$

$$\hat S_z=\frac\hbar2\begin{pmatrix}1&0\\0&-1\end{pmatrix},$$

na base de auto-estados de $\hat S_z$:

$$|z_+\rangle=\begin{pmatrix}1\\0\end{pmatrix},\quad|z_-\rangle=\begin{pmatrix}0\\1\end{pmatrix}$$

Responda:

(a) Qual é o valor de $\alpha\in\mathbb R$ para que $|\psi\rangle$ esteja normalizado?

(b) Qual é a probabilidade de se medir na direção $z$: $-\hbar/2$ para o spin $\mathbf A$ e $+\hbar/2$ para o spin $\mathbf B$?

(c) Qual é a probabilidade de se medir na direção $x$: $+\hbar/2$ para o spin $\mathbf A$ e $-\hbar/2$ para o spin $\mathbf B$?

(d) Qual é a probabilidade de se medir na direção $z$ $-\hbar/2$ para o spin $\mathbf A$ e na direção $x$ $+\hbar/2$ para o spin $\mathbf B$?

# es

Un sistema formado por un par $\mathbf A$ y $\mathbf B$ de espines $1/2$ está descrito por el estado

$$|\psi\rangle=\alpha\big(|z_+^{\mathbf A}\rangle\otimes|z_-^{\mathbf B}\rangle-|z_-^{\mathbf A}\rangle\otimes|z_+^{\mathbf B}\rangle\big)$$

donde

$$\hat S_x|x_\pm^{\mathbf A}\rangle=\pm\frac\hbar2|x_\pm^{\mathbf A}\rangle,\quad\langle x_\pm^{\mathbf A}|x_\pm^{\mathbf A}\rangle=1,$$

$$\hat S_y|y_\pm^{\mathbf A}\rangle=\pm\frac\hbar2|y_\pm^{\mathbf A}\rangle,\quad\langle y_\pm^{\mathbf A}|y_\pm^{\mathbf A}\rangle=1,$$

$$\hat S_z|z_\pm^{\mathbf A}\rangle=\pm\frac\hbar2|z_\pm^{\mathbf A}\rangle,\quad\langle z_\pm^{\mathbf A}|z_\pm^{\mathbf A}\rangle=1,$$

(y lo mismo para $\mathbf B$). Los operadores de espín se escriben como

$$\hat S_x=\frac\hbar2\begin{pmatrix}0&1\\1&0\end{pmatrix},\quad\hat S_y=\frac\hbar2\begin{pmatrix}0&-i\\i&0\end{pmatrix},$$

$$\hat S_z=\frac\hbar2\begin{pmatrix}1&0\\0&-1\end{pmatrix},$$

en la base de autoestados de $\hat S_z$:

$$|z_+\rangle=\begin{pmatrix}1\\0\end{pmatrix},\quad|z_-\rangle=\begin{pmatrix}0\\1\end{pmatrix}$$

Responde:

(a) ¿Cuál es el valor de $\alpha\in\mathbb R$ para que $|\psi\rangle$ esté normalizado?

(b) ¿Cuál es la probabilidad de medir, en la dirección $z$, $-\hbar/2$ para el espín $\mathbf A$ y $+\hbar/2$ para el espín $\mathbf B$?

(c) ¿Cuál es la probabilidad de medir, en la dirección $x$, $+\hbar/2$ para el espín $\mathbf A$ y $-\hbar/2$ para el espín $\mathbf B$?

(d) ¿Cuál es la probabilidad de medir $-\hbar/2$ en la dirección $z$ para el espín $\mathbf A$ y $+\hbar/2$ en la dirección $x$ para el espín $\mathbf B$?

# pistas

(a) Los dos términos son ortogonales y cada uno tiene norma 1.

(b) La probabilidad es el módulo al cuadrado del coeficiente de ese estado.

(c) Encuentra $|x_\pm\rangle$ en la base de $\hat S_z$. Después proyecta $|\psi\rangle$ sobre $|x_+^{\mathbf A}\rangle\otimes|x_-^{\mathbf B}\rangle$.

(d) Proyecta sobre $|z_-^{\mathbf A}\rangle\otimes|x_+^{\mathbf B}\rangle$. Solo uno de los dos términos contribuye.

# resultados

(a) $\alpha=\dfrac1{\sqrt2}$ (también vale $-\dfrac1{\sqrt2}$)

(b) $\dfrac12$

(c) $\dfrac12$

(d) $\dfrac14$

# solución

(a) Los dos términos son ortogonales y cada uno tiene norma 1:

$$\langle\psi|\psi\rangle=\alpha^2(1+1)=1$$

$$\alpha=\pm\frac1{\sqrt2}$$

Se toma el valor positivo; el signo es una fase global.

(b) El coeficiente de $|z_-^{\mathbf A}\rangle\otimes|z_+^{\mathbf B}\rangle$ es $-\alpha$:

$$P=|-\alpha|^2=\frac12$$

(c) **Autoestados de $\hat S_x$.** En la base de $\hat S_z$:

$$|x_\pm\rangle=\frac1{\sqrt2}\big(|z_+\rangle\pm|z_-\rangle\big)$$

Sus productos con esa base son:

$$\langle x_\pm|z_+\rangle=\frac1{\sqrt2},\qquad\langle x_\pm|z_-\rangle=\pm\frac1{\sqrt2}$$

**Amplitud.** Se proyecta cada término sobre $|x_+^{\mathbf A}\rangle\otimes|x_-^{\mathbf B}\rangle$. El primero aporta:

$$\langle x_+|z_+\rangle\langle x_-|z_-\rangle=\frac1{\sqrt2}\cdot\bigg(-\frac1{\sqrt2}\bigg)=-\frac12$$

El segundo aporta:

$$\langle x_+|z_-\rangle\langle x_-|z_+\rangle=\frac1{\sqrt2}\cdot\frac1{\sqrt2}=\frac12$$

La amplitud es $\alpha\big(-\frac12-\frac12\big)=-\alpha$.

**Probabilidad.**

$$P=|-\alpha|^2=\frac12$$

Es igual que en (b): el estado es el singlete, de espín total cero, y tiene la misma forma en cualquier dirección. Los dos espines siempre salen opuestos.

(d) Al proyectar $\mathbf A$ sobre $|z_-\rangle$ solo queda el segundo término, con $\mathbf B$ en $|z_+\rangle$:

$$-\alpha\,\langle x_+|z_+\rangle=-\frac\alpha{\sqrt2}$$

$$P=\frac{\alpha^2}2=\frac14$$

**Comprobación.** $\mathbf A$ da $-\hbar/2$ con probabilidad $\frac12$. Eso deja a $\mathbf B$ en $|z_+\rangle$, donde los dos resultados en $x$ son igual de probables: $\frac12\cdot\frac12=\frac14$.
