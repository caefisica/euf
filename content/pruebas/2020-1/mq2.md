---
title: Tres matrices con unidades imaginarias
topics: [formalismo]
paper: false
---
# pt
Considere um conjunto de operadores $\hat A$, $\hat B$ e $\hat C$ com representação matricial em uma mesma base dada por

$$\hat A=\begin{pmatrix}i&0\\0&-i\end{pmatrix},\quad\hat B=\begin{pmatrix}0&i\\i&0\end{pmatrix}$$

$$\text{e}\quad\hat C=\begin{pmatrix}0&i\\-i&0\end{pmatrix},$$

onde $i=\sqrt{-1}$. Indique a afirmação correta:

- [x] O operador $\hat C$ pode representar um observável físico.
- [ ] Esses operadores comutam entre si.
- [ ] O operador $\hat A$ é hermitiano.
- [ ] O operador $\hat B$ tem autovalores degenerados.
- [ ] Os operadores $\hat B$ e $\hat C$ têm os mesmos autovetores.

# es
Considera un conjunto de operadores $\hat A$, $\hat B$ y $\hat C$ cuya representación matricial en una misma base es

$$\hat A=\begin{pmatrix}i&0\\0&-i\end{pmatrix},\quad\hat B=\begin{pmatrix}0&i\\i&0\end{pmatrix}$$

$$\text{y}\quad\hat C=\begin{pmatrix}0&i\\-i&0\end{pmatrix},$$

donde $i=\sqrt{-1}$. Indica la afirmación correcta:

- [x] El operador $\hat C$ puede representar un observable físico.
- [ ] Estos operadores conmutan entre sí.
- [ ] El operador $\hat A$ es hermítico.
- [ ] El operador $\hat B$ tiene autovalores degenerados.
- [ ] Los operadores $\hat B$ y $\hat C$ tienen los mismos autovectores.

# pistas
1. ¿Qué propiedad debe tener la matriz de una cantidad que se puede medir?
2. Una matriz es hermítica si no cambia al transponerla y conjugarla. Entonces la diagonal es real, y los elementos simétricos respecto a ella son conjugados.
3. Compara las matrices con las de Pauli.

# errores

1. No conmutan. Por ejemplo, $\hat B\hat C$ y $\hat C\hat B$ tienen signos opuestos.
2. Sus autovalores son $i$ y $-i$, y los de un operador hermítico son reales. Al conjugar y transponer sale $-\hat A$.
3. Sus autovalores son $i$ y $-i$, que son distintos. No hay degeneración.
4. Si compartieran los autovectores, conmutarían, y $\hat B\hat C\ne\hat C\hat B$.

# solución
**Paso 1: qué matriz puede ser un observable.** Los resultados de una medida son números reales. Por eso un observable se representa con un operador hermítico, que cumple $\hat O^\dagger=\hat O$. La matriz $\hat O^\dagger$ se obtiene al transponer $\hat O$ y conjugar cada elemento.

**Paso 2: probar las tres.** Al conjugar, $i$ pasa a $-i$.

$\hat A$ es diagonal y no cambia al transponerla. Al conjugar cambian los dos signos:

$$\hat A^\dagger=\begin{pmatrix}-i&0\\0&i\end{pmatrix}=-\hat A$$

$\hat B$ es simétrica y tampoco cambia al transponerla:

$$\hat B^\dagger=\begin{pmatrix}0&-i\\-i&0\end{pmatrix}=-\hat B$$

En $\hat C$ la transposición intercambia $i$ y $-i$, y la conjugación los devuelve a su lugar:

$$\hat C^\dagger=\begin{pmatrix}0&i\\-i&0\end{pmatrix}=\hat C$$

Solo $\hat C$ es hermítico, así que puede representar un observable.

**Paso 3: por qué fallan las otras afirmaciones.**

*Conmutan entre sí.* Basta una pareja que no conmute. Multiplicamos:

$$\hat A\hat B=\begin{pmatrix}0&-1\\1&0\end{pmatrix},\qquad\hat B\hat A=\begin{pmatrix}0&1\\-1&0\end{pmatrix}$$

Son distintas.

*$\hat A$ es hermítico.* Ya vimos que $\hat A^\dagger=-\hat A$. Además sus autovalores son $\pm i$, que no son reales.

*$\hat B$ tiene autovalores degenerados.* Cumplen

$$\det(\hat B-\lambda I)=\lambda^2-i^2=\lambda^2+1=0$$

y son $\lambda=\pm i$, dos valores distintos.

*$\hat B$ y $\hat C$ tienen los mismos autovectores.* Si dos matrices comparten una base de autovectores, las dos son diagonales en ella y conmutan. Pero

$$\hat B\hat C=\begin{pmatrix}1&0\\0&-1\end{pmatrix},\qquad\hat C\hat B=\begin{pmatrix}-1&0\\0&1\end{pmatrix}$$

no son iguales.

**Comprobación.** Los autovalores de $\hat C$ cumplen $\lambda^2-(i)(-i)=\lambda^2-1=0$. Son $\lambda=\pm1$, reales, como los resultados de una medida.

**Atajo.** Las tres se escriben con matrices de Pauli: $\hat A=i\sigma_z$, $\hat B=i\sigma_x$ y $\hat C=-\sigma_y$. Las de Pauli son hermíticas y no conmutan entre sí. Al multiplicar por $i$ se pierde la hermiticidad, y al multiplicar por $-1$ no.

**Error común.** Dar $\hat B$ por hermítica porque es simétrica. Falta conjugar.
