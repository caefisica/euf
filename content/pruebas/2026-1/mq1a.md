---
title: Tres matrices como observables, con A₃₂ = i
topics: [formalismo]
paper: true
---
# pt
Considere as matrizes abaixo, que estão escritas em uma base ortonormal:

$$A=\begin{pmatrix}2&0&0\\0&1&i\\0&i&-1\end{pmatrix}$$

$$B=\begin{pmatrix}1&0&0\\0&-1&0\\0&0&-1\end{pmatrix}$$

$$C=\begin{pmatrix}1&0&0\\0&0&1\\0&1&0\end{pmatrix}$$

Analise as quatro afirmações abaixo, classifique-as como verdadeiras (V) ou falsas (F) e escolha a alternativa correta.

I. Todas podem representar observáveis de um sistema quântico.
II. Existe uma base comum que diagonaliza $B$ e $C$.
III. $B$ e $C$ formam um conjunto completo de observáveis compatíveis.
IV. $B^2$ e $C$ formam um conjunto completo de observáveis compatíveis.

*Observação:* observáveis cujos operadores comutam são chamados compatíveis. Um conjunto de observáveis compatíveis é completo se cada um dos autoestados da base comum a eles puder ser unicamente identificado pela coleção dos autovalores correspondentes.

- [x] F - V - V - F
- [ ] V - V - V - V
- [ ] F - V - V - V
- [ ] F - V - F - V
- [ ] V - F - V - V

# es
Considera las matrices de abajo, escritas en una base ortonormal:

$$A=\begin{pmatrix}2&0&0\\0&1&i\\0&i&-1\end{pmatrix}$$

$$B=\begin{pmatrix}1&0&0\\0&-1&0\\0&0&-1\end{pmatrix}$$

$$C=\begin{pmatrix}1&0&0\\0&0&1\\0&1&0\end{pmatrix}$$

Analiza las cuatro afirmaciones de abajo, clasifícalas como verdaderas (V) o falsas (F) y elige la alternativa correcta.

I. Todas pueden representar observables de un sistema cuántico.
II. Existe una base común que diagonaliza $B$ y $C$.
III. $B$ y $C$ forman un conjunto completo de observables compatibles.
IV. $B^2$ y $C$ forman un conjunto completo de observables compatibles.

*Observación:* los observables cuyos operadores conmutan se llaman compatibles. Un conjunto de observables compatibles es completo si cada autoestado de la base común se puede identificar de manera única por la colección de sus autovalores.

# pistas
1. Un observable se representa con una matriz hermítica: cada elemento es el conjugado de su simétrico respecto de la diagonal.
2. $B$ y $C$ son diagonales por bloques. ¿Qué es $B$ dentro del bloque de abajo?
3. Haz una lista de los autoestados comunes y anota junto a cada uno su par de autovalores. ¿Se repite algún par?

# errores
1. Falla en I y en IV. $A$ no es hermítica, porque sus elementos $i$ e $i$ no son conjugados entre sí. $B^2$ es la identidad y no ayuda a distinguir estados.
2. Falla en IV. $B^2$ es la identidad, y $C$ tiene el autovalor 1 repetido: quedan dos estados con las mismas etiquetas.
3. Intercambia III y IV. Con $B$ y $C$ las tres parejas de autovalores son distintas; con $B^2$ y $C$ hay una repetida.
4. Falla en I, II y IV. $A$ no es hermítica, $B$ y $C$ sí conmutan, y $B^2$ es la identidad, que no distingue estados.

# solución
**I es falsa.** En $A$, $A_{23}=i$ y $A_{32}=i$. Para que $A$ fuera hermítica, $A_{32}$ tendría que ser $A_{23}^*=-i$. Entonces $A$ no representa un observable.

**II es verdadera.** $B$ y $C$ son hermíticas. En el bloque de los vectores 2 y 3, $B$ es menos la identidad, y en el vector 1 las dos valen 1. Entonces $BC=CB$ y hay una base común:

$$\ket{1},\qquad\ket{\mathord{\pm}}=\frac{\ket{2}\pm\ket{3}}{\sqrt2}$$

**III es verdadera.** Los pares de autovalores son distintos:

| Estado | $B$ | $C$ | $B^2$ |
|---|---|---|---|
| $\ket{1}$ | $1$ | $1$ | $1$ |
| $\ket{\mathord{+}}$ | $-1$ | $1$ | $1$ |
| $\ket{\mathord{-}}$ | $-1$ | $-1$ | $1$ |

**IV es falsa.** $B^2$ es la identidad y no distingue nada. Los estados $\ket{1}$ y $\ket{\mathord{+}}$ tienen el mismo par $(1,1)$.

**Comprobación.** El producto directo da $BC=CB=\begin{pmatrix}1&0&0\\0&0&-1\\0&-1&0\end{pmatrix}$.

**Error común.** Creer que basta con que dos observables conmuten. $B^2$ y $C$ conmutan, pero dejan dos estados con las mismas etiquetas.
