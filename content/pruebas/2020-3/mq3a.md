---
title: Valor esperado de Sz en una suma de estados de Sy
topics: [momento-angular, formalismo]
paper: false
---
# en
In a spin 1/2 system the operators associated with spin angular momentum can be represented by

$$\hat S_x=\frac\hbar2\begin{pmatrix}0&1\\1&0\end{pmatrix},\quad\hat S_y=\frac\hbar2\begin{pmatrix}0&-i\\i&0\end{pmatrix}$$

$$\hat S_z=\frac\hbar2\begin{pmatrix}1&0\\0&-1\end{pmatrix}.$$

In this representation, the normalized eigenstates of $\hat S_y$ are

$$y_1=\frac{1}{\sqrt2}\begin{pmatrix}i\\1\end{pmatrix},\quad y_2=\frac{1}{\sqrt2}\begin{pmatrix}i\\-1\end{pmatrix},$$

where $i=\sqrt{-1}$. At a given moment the state of the system is $\psi=\frac{1}{\sqrt2}(y_1+y_2)$.

What is the expectation value of $\hat S_z$ in this state?

- [x] $\hbar/2$
- [ ] $-\hbar/2$
- [ ] $\hbar$
- [ ] $-\hbar$
- [ ] $2\hbar$

# es
En un sistema de espín 1/2, los operadores del momento angular de espín se pueden representar con

$$\hat S_x=\frac\hbar2\begin{pmatrix}0&1\\1&0\end{pmatrix},\quad\hat S_y=\frac\hbar2\begin{pmatrix}0&-i\\i&0\end{pmatrix}$$

$$\hat S_z=\frac\hbar2\begin{pmatrix}1&0\\0&-1\end{pmatrix}.$$

En esta representación, los autoestados normalizados de $\hat S_y$ son

$$y_1=\frac{1}{\sqrt2}\begin{pmatrix}i\\1\end{pmatrix},\quad y_2=\frac{1}{\sqrt2}\begin{pmatrix}i\\-1\end{pmatrix},$$

donde $i=\sqrt{-1}$. En cierto momento, el estado del sistema es $\psi=\frac{1}{\sqrt2}(y_1+y_2)$.

¿Cuál es el valor esperado de $\hat S_z$ en este estado?

# pistas
1. Suma los dos vectores columna antes de calcular nada más.
2. ¿Es $\psi$ un autoestado de $\hat S_z$? ¿Con qué autovalor?

# errores
1. Es el valor para la resta, $(y_1-y_2)/\sqrt2$, que da el estado con espín abajo.
2. Le falta el factor $\frac12$. En un espín 1/2, $\langle\hat S_z\rangle$ no puede pasar de $\hbar/2$.
3. Le falta el factor $\frac12$ y tiene el signo contrario. El mínimo posible es $-\hbar/2$.
4. Está fuera de rango: los valores posibles de $\hat S_z$ son $\pm\hbar/2$.

# solución
Sumamos los dos estados y vemos qué vector queda.

**Estado.**

$$\psi=\frac{1}{\sqrt2}\cdot\frac{1}{\sqrt2}\left[\begin{pmatrix}i\\1\end{pmatrix}+\begin{pmatrix}i\\-1\end{pmatrix}\right]=\begin{pmatrix}i\\0\end{pmatrix}$$

Es el estado con espín arriba, multiplicado por la fase global $i$.

**Valor esperado.** $\psi$ es autoestado de $\hat S_z$:

$$\hat S_z\psi=\frac\hbar2\begin{pmatrix}i\\0\end{pmatrix}=\frac\hbar2\psi\quad\Rightarrow\quad\langle\hat S_z\rangle=\frac\hbar2$$

**Comprobación.** La norma es $|i|^2=1$. Y $\langle\hat S_y\rangle=0$, como debe ser con probabilidades iguales para $y_1$ e $y_2$.
