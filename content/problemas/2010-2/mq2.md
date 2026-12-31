---
title: Medir Lx y después Lz con l = 1
topics: [momento-angular]
---

# pt

Seja uma partícula com momento angular $l=1$.

(a) Na representação onde as matrizes de $\mathbf L^2$ e $\mathbf L_z$ são diagonais, obtenha a matriz da componente $\mathbf L_x$. Lembre que a matriz de $\mathbf L_x$ deve representar um operador hermitiano. Sugerimos usar os operadores escada $\mathbf L_\pm$.

(b) Calcule os autovalores de $\mathbf L_x$.

(c) Encontre o autovetor de $\mathbf L_x$ com o maior autovalor.

(d) Suponha agora que você encontrou o maior autovalor numa medição de $\mathbf L_x$. Calcule as probabilidades de medir respectivamente $+\hbar$, $0$ e $-\hbar$ numa medição posterior de $\mathbf L_z$.

# es

Sea una partícula con momento angular $l=1$.

(a) En la representación en que las matrices de $\mathbf L^2$ y $\mathbf L_z$ son diagonales, obtén la matriz de la componente $\mathbf L_x$. Recuerda que la matriz de $\mathbf L_x$ debe representar un operador hermítico. Sugerimos usar los operadores escalera $\mathbf L_\pm$.

(b) Calcula los autovalores de $\mathbf L_x$.

(c) Halla el autovector de $\mathbf L_x$ con el mayor autovalor.

(d) Supón ahora que encontraste el mayor autovalor en una medición de $\mathbf L_x$. Calcula las probabilidades de medir $+\hbar$, $0$ y $-\hbar$, respectivamente, en una medición posterior de $\mathbf L_z$.

# pistas

(a) $L_x=\frac12(L_++L_-)$ y $L_\pm|m\rangle=\hbar\sqrt{l(l+1)-m(m\pm1)}\,|m\pm1\rangle$.

(b) Resuelve $\det(L_x-\lambda)=0$.

(c) Resuelve $L_xv=\hbar v$ y normaliza.

(d) Las probabilidades son los cuadrados de las componentes del autovector.

# resultados

(a) En el orden $m=1,0,-1$:

$$L_x=\frac\hbar{\sqrt2}\begin{pmatrix}0&1&0\\1&0&1\\0&1&0\end{pmatrix}$$

(b) $\hbar$, $0$ y $-\hbar$

(c) $\dfrac12\begin{pmatrix}1\\\sqrt2\\1\end{pmatrix}$, salvo una fase

(d) $\dfrac14$, $\dfrac12$ y $\dfrac14$

# solución

(a) **Operadores escalera.** Con $l=1$ la raíz vale $\sqrt2$ en todos los casos no nulos:

$$L_+|0\rangle=\sqrt2\hbar\,|1\rangle,\qquad L_+|{-1}\rangle=\sqrt2\hbar\,|0\rangle$$

$$L_-|1\rangle=\sqrt2\hbar\,|0\rangle,\qquad L_-|0\rangle=\sqrt2\hbar\,|{-1}\rangle$$

Además $L_+|1\rangle=0$ y $L_-|{-1}\rangle=0$.

**Matriz.** $L_x=\frac12(L_++L_-)$ une solo estados vecinos, con elemento $\sqrt2\hbar/2=\hbar/\sqrt2$:

$$L_x=\frac\hbar{\sqrt2}\begin{pmatrix}0&1&0\\1&0&1\\0&1&0\end{pmatrix}$$

Es real y simétrica, por lo tanto hermítica.

(b) **Ecuación característica.** Con $\lambda=\dfrac\hbar{\sqrt2}\,\mu$:

$$\begin{vmatrix}-\mu&1&0\\1&-\mu&1\\0&1&-\mu\end{vmatrix}=-\mu^3+2\mu=0$$

$$\mu=0,\ \pm\sqrt2\;\Rightarrow\;\lambda=0,\ \pm\hbar$$

Son los mismos valores que para $L_z$: ninguna dirección es especial.

(c) **Autovector con $\lambda=\hbar$.** Aquí $\mu=\sqrt2$:

$$\begin{pmatrix}0&1&0\\1&0&1\\0&1&0\end{pmatrix}\begin{pmatrix}a\\b\\c\end{pmatrix}=\sqrt2\begin{pmatrix}a\\b\\c\end{pmatrix}$$

La primera fila da $b=\sqrt2a$ y la tercera $b=\sqrt2c$, así que $c=a$.

**Normalización.** $a^2+2a^2+a^2=1$ da $a=\frac12$:

$$v=\frac12\begin{pmatrix}1\\\sqrt2\\1\end{pmatrix}$$

(d) **Después de medir $L_x$.** El estado queda en $v$. Las probabilidades para $L_z$ son los cuadrados de sus componentes:

$$P(+\hbar)=\frac14,\qquad P(0)=\frac12$$

$$P(-\hbar)=\frac14$$

Suman 1.
