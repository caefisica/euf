---
title: Energías de un sistema de dos niveles acoplados
topics: [formalismo]
paper: false
---
# pt
Seja o hamiltoniano de um sistema quântico de dois níveis dado por:

$$\hat H=\begin{pmatrix}\omega_1&\omega_2\\\omega_2&\omega_1\end{pmatrix},$$

$$\text{na base}\quad\ket0=\begin{pmatrix}1\\0\end{pmatrix},\ \ket1=\begin{pmatrix}0\\1\end{pmatrix}.$$

As auto-energias $\epsilon_1$ e $\epsilon_2$ deste sistema são:

- [x] $\epsilon_1=\omega_1+\omega_2$, $\ \epsilon_2=\omega_1-\omega_2$
- [ ] $\epsilon_1=\omega_1$, $\ \epsilon_2=\omega_2$
- [ ] $\epsilon_1=\omega_1+\omega_2$, $\ \epsilon_2=\omega_2-\omega_1$
- [ ] $\epsilon_1=(\omega_1+\omega_2)/2$, $\ \epsilon_2=2(\omega_1-\omega_2)$
- [ ] $\epsilon_1=2(\omega_1+\omega_2)$, $\ \epsilon_2=(\omega_2-\omega_1)/2$

# es
El hamiltoniano de un sistema cuántico de dos niveles es:

$$\hat H=\begin{pmatrix}\omega_1&\omega_2\\\omega_2&\omega_1\end{pmatrix},$$

$$\text{en la base}\quad\ket0=\begin{pmatrix}1\\0\end{pmatrix},\ \ket1=\begin{pmatrix}0\\1\end{pmatrix}.$$

Las autoenergías $\epsilon_1$ y $\epsilon_2$ de este sistema son:

# pistas
1. Las autoenergías son las raíces de $\det(\hat H-\epsilon I)=0$.
2. Un atajo: la suma de los autovalores es la traza y su producto es el determinante.

# errores

1. Toma los elementos de la matriz como autoenergías. Eso solo vale si la matriz es diagonal, y suman $\omega_1+\omega_2$ en lugar de la traza, $2\omega_1$.
2. El signo de $\epsilon_2$ es incorrecto. Las dos suman $2\omega_2$, y deben sumar la traza, $2\omega_1$.
3. El producto es correcto, pero la suma no: las autoenergías deben sumar la traza, $2\omega_1$.
4. No suman la traza, $2\omega_1$. Además, el producto sale con el signo cambiado respecto del determinante, $\omega_1^2-\omega_2^2$.

# solución
**Paso 1: la ecuación característica.** Las autoenergías $\epsilon$ son los números para los que $\hat H\ket v=\epsilon\ket v$ tiene solución con $\ket v\neq0$. Eso exige

$$\det(\hat H-\epsilon I)=0$$

$$\det\begin{pmatrix}\omega_1-\epsilon&\omega_2\\\omega_2&\omega_1-\epsilon\end{pmatrix}=(\omega_1-\epsilon)^2-\omega_2^2=0$$

**Paso 2: despejar $\epsilon$.** Pasamos $\omega_2^2$ al otro lado y sacamos la raíz, con sus dos signos:

$$\omega_1-\epsilon=\pm\omega_2$$

$$\epsilon=\omega_1\mp\omega_2$$

Las dos energías son

$$\epsilon_1=\omega_1+\omega_2,\qquad\epsilon_2=\omega_1-\omega_2$$

**Comprobación.** Probamos con los vectores $\begin{pmatrix}1\\1\end{pmatrix}$ y $\begin{pmatrix}1\\-1\end{pmatrix}$:

$$\hat H\begin{pmatrix}1\\1\end{pmatrix}=(\omega_1+\omega_2)\begin{pmatrix}1\\1\end{pmatrix}$$

$$\hat H\begin{pmatrix}1\\-1\end{pmatrix}=(\omega_1-\omega_2)\begin{pmatrix}1\\-1\end{pmatrix}$$

Si se apaga el acoplamiento, $\omega_2=0$, los dos niveles tienen la misma energía $\omega_1$.

**Atajo.** La suma de los autovalores es la traza, $2\omega_1$, y su producto es el determinante, $\omega_1^2-\omega_2^2$. Solo una pareja cumple las dos condiciones.

**Error común.** Escribir $\epsilon_2=\omega_2-\omega_1$. Con $\omega_1+\omega_2$, esa pareja suma $2\omega_2$, que no es la traza.
