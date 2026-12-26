---
title: Espín en x de un estado de espín en z
topics: [momento-angular]
paper: false
---
# pt
Os operadores de spin $S_{x,y,z}$ de uma partícula de spin $1/2$ admitem a seguinte representação matricial:

$$S_x=\frac\hbar2\begin{bmatrix}0&1\\1&0\end{bmatrix},\quad S_y=\frac\hbar2\begin{bmatrix}0&-i\\i&0\end{bmatrix},\quad S_z=\frac\hbar2\begin{bmatrix}1&0\\0&-1\end{bmatrix}.$$

Sejam $\ket{\mathord{+}}$ e $\ket{\mathord{-}}$ os autoestados de $S_z$ com autovalores $+\hbar/2$ e $-\hbar/2$, respectivamente.

**Complete as sentenças a seguir.** A aplicação de $S_x$ sobre $\ket{\mathord{-}}$ resulta em \_\_\_\_\_\_. Logo, o valor esperado de $S_x$ para uma partícula de spin $1/2$ que esteja no estado $\ket{\mathord{-}}$ é \_\_\_\_\_\_.

- [x] $(\hbar/2)\ket{\mathord{+}},\ 0$
- [ ] $(\hbar/2)\ket{\mathord{+}},\ \hbar/2$
- [ ] $(\hbar/2)\ket{\mathord{-}},\ 0$
- [ ] $(\hbar/2)\ket{\mathord{-}},\ \hbar/2$
- [ ] $(\hbar/2)(\ket{\mathord{+}}+\ket{\mathord{-}}),\ \hbar/2$

# es
Los operadores de espín $S_{x,y,z}$ de una partícula de espín $1/2$ admiten la siguiente representación matricial:

$$S_x=\frac\hbar2\begin{bmatrix}0&1\\1&0\end{bmatrix},\quad S_y=\frac\hbar2\begin{bmatrix}0&-i\\i&0\end{bmatrix},\quad S_z=\frac\hbar2\begin{bmatrix}1&0\\0&-1\end{bmatrix}.$$

Sean $\ket{\mathord{+}}$ y $\ket{\mathord{-}}$ los autoestados de $S_z$ con autovalores $+\hbar/2$ y $-\hbar/2$, respectivamente.

**Completa las siguientes oraciones.** Al aplicar $S_x$ sobre $\ket{\mathord{-}}$ se obtiene \_\_\_\_\_\_. Por lo tanto, el valor esperado de $S_x$ para una partícula de espín $1/2$ en el estado $\ket{\mathord{-}}$ es \_\_\_\_\_\_.

# pistas
1. En esta base, $\ket{\mathord{+}}$ es la columna $(1,0)$ y $\ket{\mathord{-}}$ es la columna $(0,1)$.
2. El valor esperado es $\bra{\mathord{-}}S_x\ket{\mathord{-}}$. Usa el resultado anterior y la ortogonalidad.

# solución
Aplicamos la matriz:

$$S_x\ket{\mathord{-}}=\frac\hbar2\begin{bmatrix}0&1\\1&0\end{bmatrix}\begin{bmatrix}0\\1\end{bmatrix}=\frac\hbar2\begin{bmatrix}1\\0\end{bmatrix}=\frac\hbar2\ket{\mathord{+}}$$

$S_x$ invierte el espín en $z$. El valor esperado es

$$\bra{\mathord{-}}S_x\ket{\mathord{-}}=\frac\hbar2\,\langle{\mathord{-}}|{\mathord{+}}\rangle=0$$

porque los dos autoestados son ortogonales.

**Comprobación.** Un espín bien definido en $z$ no prefiere ningún sentido en $x$: al medir $S_x$ sale $+\hbar/2$ o $-\hbar/2$ con probabilidad $1/2$ cada uno, y el promedio es cero.
