---
title: Menor valor medible en un sistema de dos estados
topics: [formalismo]
paper: true
---
# pt
Considere um sistema quântico cujo espaço de Hilbert é bidimensional e que os vetores denotados como $\ket{\alpha_1}$ e $\ket{\alpha_2}$ constituem uma base ortonormal para esse espaço. Em termos dessa base, o observável $\hat A$ é dado por

$$\hat A=\mathcal A\,\big(\ket{\alpha_1}\bra{\alpha_1}+2i\ket{\alpha_1}\bra{\alpha_2}\allowbreak-2i\ket{\alpha_2}\bra{\alpha_1}+\ket{\alpha_2}\bra{\alpha_2}\big),$$

onde $\mathcal A$ é uma constante real e positiva e $i=\sqrt{-1}$. Determine o menor valor que pode ser encontrado, $a_{min}$, caso uma medida do observável $\hat A$ seja realizada.

- [x] $a_{min}=-\mathcal A$
- [ ] $a_{min}=\mathcal A$
- [ ] $a_{min}=-2\mathcal A$
- [ ] $a_{min}=-3\mathcal A$
- [ ] $a_{min}=-4\mathcal A$

# es
Considera un sistema cuántico cuyo espacio de Hilbert es bidimensional, y que los vectores $\ket{\alpha_1}$ y $\ket{\alpha_2}$ forman una base ortonormal de ese espacio. En términos de esa base, el observable $\hat A$ es

$$\hat A=\mathcal A\,\big(\ket{\alpha_1}\bra{\alpha_1}+2i\ket{\alpha_1}\bra{\alpha_2}\allowbreak-2i\ket{\alpha_2}\bra{\alpha_1}+\ket{\alpha_2}\bra{\alpha_2}\big),$$

donde $\mathcal A$ es una constante real y positiva e $i=\sqrt{-1}$. Determina el menor valor que se puede encontrar, $a_{min}$, si se mide el observable $\hat A$.

# pistas
1. Los valores que puede dar una medida son los autovalores del observable.
2. Escribe la matriz: el coeficiente de $\ket{\alpha_i}\bra{\alpha_j}$ va en la fila $i$, columna $j$.
3. Resuelve $\det(\hat A-a)=0$ y toma la raíz menor.

# errores

1. Es el valor de la diagonal. Los términos fuera de ella separan los autovalores: $1-2$ y $1+2$.
2. Solo cuenta los términos fuera de la diagonal, que dan $\pm2\mathcal A$. Falta sumar el $\mathcal A$ de la diagonal.
3. Tiene el signo cambiado. Los autovalores son $-\mathcal A$ y $3\mathcal A$, no $\mathcal A$ y $-3\mathcal A$.
4. Los autovalores deben sumar $2\mathcal A$ y tener producto $-3\mathcal A^2$. Con $-4\mathcal A$ el otro sería $6\mathcal A$, y el producto no coincide.

# solución
Al medir un observable solo se pueden encontrar sus autovalores. Se escribe la matriz de $\hat A$ y se halla el menor.

**La matriz.** El elemento de la fila $i$ y la columna $j$ es $\bra{\alpha_i}\hat A\ket{\alpha_j}$, el coeficiente de $\ket{\alpha_i}\bra{\alpha_j}$:

$$\hat A=\mathcal A\begin{pmatrix}1&2i\\-2i&1\end{pmatrix}$$

Es hermítica, porque $2i$ y $-2i$ son conjugados. Sus autovalores son reales.

**La ecuación de autovalores.** Se escribe $a=\mathcal A\lambda$, y $\lambda$ cumple

$$\det\begin{pmatrix}1-\lambda&2i\\-2i&1-\lambda\end{pmatrix}=0$$

$$(1-\lambda)^2-(2i)(-2i)=0$$

El producto es $(2i)(-2i)=-4i^2=4$:

$$(1-\lambda)^2=4\quad\Rightarrow\quad 1-\lambda=\pm2$$

Las raíces son $\lambda=-1$ y $\lambda=3$.

**El menor valor.** Como $\mathcal A>0$, los autovalores son $-\mathcal A$ y $3\mathcal A$, y

$$a_{min}=-\mathcal A$$

**Comprobación.** La suma de los autovalores debe ser la traza de la matriz: $-\mathcal A+3\mathcal A=2\mathcal A$. El producto debe ser el determinante: $\mathcal A^2(1-4)=-3\mathcal A^2$. Las dos se cumplen.

**Error común.** Equivocarse en el signo de $(2i)(-2i)$. Con $-4$ en lugar de $4$ quedaría $(1-\lambda)^2=-4$, y saldrían autovalores complejos, imposibles para un observable.
