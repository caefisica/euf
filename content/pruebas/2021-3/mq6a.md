---
title: Qué matrices pueden representar un observable
topics: [formalismo]
paper: false
---
# pt
Suponha que um operador $\hat O$ é um observável de um sistema físico e que $\hat H$ é o operador hamiltoniano desse sistema, cujos autovalores são **não-degenerados**. Sejam as seguintes matrizes escritas em uma determinada base ortonormal

$$m_1=\lambda_1\begin{pmatrix}0&1&0\\1&0&0\\0&0&-1\end{pmatrix}$$

e

$$m_2=\lambda_2\begin{pmatrix}1&3&2i\\3&0&5\\2i&5&6\end{pmatrix}$$

onde $\lambda_1$ e $\lambda_2$ são constantes reais e $i=\sqrt{-1}$. Analise as seguintes afirmações e assinale abaixo a alternativa correta.

I. $m_1$ não pode ser a representação matricial de $\hat H$.
II. $m_2$ não pode ser a representação matricial de $\hat O$.
III. $m_2$ pode ser a representação matricial de $\hat O$ dependendo dos vetores da base.

- [x] Apenas as afirmações I e II estão corretas.
- [ ] Apenas a afirmação I está correta.
- [ ] Apenas a afirmação II está correta.
- [ ] Apenas a afirmação III está correta.
- [ ] Apenas as afirmações I e III estão corretas.

# es
Supón que un operador $\hat O$ es un observable de un sistema físico y que $\hat H$ es el operador hamiltoniano de ese sistema, cuyos autovalores son **no degenerados**. Considera las siguientes matrices, escritas en cierta base ortonormal

$$m_1=\lambda_1\begin{pmatrix}0&1&0\\1&0&0\\0&0&-1\end{pmatrix}$$

y

$$m_2=\lambda_2\begin{pmatrix}1&3&2i\\3&0&5\\2i&5&6\end{pmatrix}$$

donde $\lambda_1$ y $\lambda_2$ son constantes reales e $i=\sqrt{-1}$. Analiza las siguientes afirmaciones y marca la alternativa correcta.

I. $m_1$ no puede ser la representación matricial de $\hat H$.
II. $m_2$ no puede ser la representación matricial de $\hat O$.
III. $m_2$ puede ser la representación matricial de $\hat O$ dependiendo de los vectores de la base.

- [x] Solo las afirmaciones I y II son correctas.
- [ ] Solo la afirmación I es correcta.
- [ ] Solo la afirmación II es correcta.
- [ ] Solo la afirmación III es correcta.
- [ ] Solo las afirmaciones I y III son correctas.

# pistas
1. ¿Qué propiedad debe tener la matriz de un observable en una base ortonormal?
2. Para $m_1$, halla los autovalores: el bloque de $2\times2$ y el elemento $-1$ van por separado. ¿Se repite alguno?
3. Para $m_2$, compara el elemento de la esquina superior derecha con el conjugado del de la esquina inferior izquierda.

# errores

1. Falta la II. $m_2$ no es hermítica: el elemento $2i$ aparece igual a los dos lados de la diagonal, y uno debería ser $-2i$.
2. Falta la I. Los autovalores de $m_1$ son $\lambda_1$, $-\lambda_1$ y $-\lambda_1$: hay uno repetido, y los de $\hat H$ no se repiten.
3. La III es falsa. Un observable es hermítico en cualquier base ortonormal, y $m_2$ no lo es.
4. La III es falsa. Un observable es hermítico en cualquier base ortonormal, y $m_2$ no lo es. Por eso mismo falta la II.

# solución
Un observable se representa con un operador hermítico. En cualquier base ortonormal su matriz cumple $M_{ij}=M_{ji}^*$. El hamiltoniano debe cumplir eso y, además, tener los tres autovalores distintos.

**I es verdadera.** $m_1$ es real y simétrica, así que es hermítica. Falta ver sus autovalores. El tercer vector de la base no se mezcla con los otros dos, y da el autovalor $-\lambda_1$. El bloque de los dos primeros es

$$\lambda_1\begin{pmatrix}0&1\\1&0\end{pmatrix}$$

Sus autovalores $\lambda_1\mu$ cumplen

$$(-\mu)(-\mu)-1=0\quad\Rightarrow\quad\mu=\pm1$$

Los tres autovalores de $m_1$ son

$$\lambda_1,\quad-\lambda_1,\quad-\lambda_1$$

El valor $-\lambda_1$ se repite: está degenerado. Los autovalores de $\hat H$ no lo están, y $m_1$ no puede representarlo.

**II es verdadera.** En $m_2$, el elemento de la fila 1 y la columna 3 es $2i\lambda_2$, y el de la fila 3 y la columna 1 también es $2i\lambda_2$. Para ser hermítica, uno debería ser el conjugado del otro:

$$(2i\lambda_2)^*=-2i\lambda_2\neq2i\lambda_2$$

$m_2$ no es hermítica y no puede representar un observable.

**III es falsa.** La matriz de un operador hermítico es hermítica en toda base ortonormal. Cambiar los vectores de la base no arregla el problema.

Solo I y II son correctas.

**Comprobación.** La traza de $m_1$ es $-\lambda_1$, y la suma de sus autovalores, $\lambda_1-\lambda_1-\lambda_1$, da lo mismo.

**Error común.** Confundir simétrica con hermítica. $m_2$ es simétrica, pero tiene elementos complejos fuera de la diagonal, y ahí hace falta el conjugado.
