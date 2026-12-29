---
title: Autovalores y un autovector de un observable de tres niveles
topics: [formalismo]
paper: true
---
# pt
Considere um sistema quântico cujo espaço de Hilbert é tridimensional e que os vetores denotados como $\ket{\alpha_1}$, $\ket{\alpha_2}$ e $\ket{\alpha_3}$ constituem uma base ortonormal para esse espaço. Um observável $A$ e um estado $\ket\psi$ são representados nessa base (na ordem acima), respectivamente, pelas matrizes

$$a\begin{pmatrix}1&0&0\\0&1&\sqrt3\\0&\sqrt3&-1\end{pmatrix}\quad\text{e}\quad\frac12\begin{pmatrix}0\\-1\\\sqrt3\end{pmatrix},$$

onde $a$ é uma constante positiva. Analise as três afirmações abaixo sobre esse sistema e escolha a alternativa correta.

I. O observável $A$ possui um autovalor degenerado de valor $a$.
II. É possível obter o valor $2a$ como resultado de uma medida da quantidade física representada pelo observável $A$.
III. O estado $\ket\psi$ é um autovetor do observável $A$ correspondente ao autovalor $2a$.

- [x] Apenas a afirmação II está correta.
- [ ] Apenas a afirmação I está correta.
- [ ] Apenas as afirmações I e II estão corretas.
- [ ] Apenas as afirmações II e III estão corretas.
- [ ] Apenas as afirmações I e III estão corretas.

# es
Considera un sistema cuántico cuyo espacio de Hilbert es tridimensional. Los vectores $\ket{\alpha_1}$, $\ket{\alpha_2}$ y $\ket{\alpha_3}$ forman una base ortonormal de ese espacio. Un observable $A$ y un estado $\ket\psi$ se representan en esa base (en el orden anterior), respectivamente, con las matrices

$$a\begin{pmatrix}1&0&0\\0&1&\sqrt3\\0&\sqrt3&-1\end{pmatrix}\quad\text{y}\quad\frac12\begin{pmatrix}0\\-1\\\sqrt3\end{pmatrix},$$

donde $a$ es una constante positiva. Analiza las tres afirmaciones siguientes sobre ese sistema y elige la alternativa correcta.

I. El observable $A$ tiene un autovalor degenerado de valor $a$.
II. Es posible obtener el valor $2a$ como resultado de una medida de la magnitud física representada por el observable $A$.
III. El estado $\ket\psi$ es un autovector del observable $A$ correspondiente al autovalor $2a$.

- [x] Solo la afirmación II es correcta.
- [ ] Solo la afirmación I es correcta.
- [ ] Solo las afirmaciones I y II son correctas.
- [ ] Solo las afirmaciones II y III son correctas.
- [ ] Solo las afirmaciones I y III son correctas.

# pistas
1. La matriz tiene un elemento suelto y un bloque $2\times2$. Trata cada parte por separado.
2. ¿Qué valores puede dar una medida de un observable?
3. Para saber si $\ket\psi$ es un autovector, multiplica la matriz por él y compara.

# errores

1. La I es falsa: los autovalores son $a$, $2a$ y $-2a$, todos distintos. Leerlos en la diagonal solo vale si la matriz es diagonal. Además, falta la II.
2. La I es falsa. El segundo $a$ de la diagonal no es un autovalor, porque esa fila tiene también $\sqrt3$. Los autovalores son $a$, $2a$ y $-2a$.
3. La III es falsa por el signo: $\ket\psi$ es un autovector, pero su autovalor es $-2a$.
4. La I y la III son falsas. El autovalor $a$ no se repite, y el de $\ket\psi$ es $-2a$. Además, falta la II.

# solución
La matriz tiene un elemento suelto, que da el autovalor $a$, y un bloque $2\times2$. En el bloque, sin el factor $a$, los autovalores $\lambda$ anulan el determinante:

$$(1-\lambda)(-1-\lambda)-\sqrt3\cdot\sqrt3=0$$

$$\lambda^2-1-3=0\;\Rightarrow\;\lambda=\pm2$$

Los autovalores de $A$ son $a$, $2a$ y $-2a$.

**I es falsa.** Los tres son distintos, así que ninguno es degenerado.

**II es verdadera.** Los resultados posibles de una medida de $A$ son sus autovalores, y $2a$ es uno de ellos.

**III es falsa.** Se aplica la matriz al estado:

$$a\begin{pmatrix}1&0&0\\0&1&\sqrt3\\0&\sqrt3&-1\end{pmatrix}\frac12\begin{pmatrix}0\\-1\\\sqrt3\end{pmatrix}=\frac a2\begin{pmatrix}0\\2\\-2\sqrt3\end{pmatrix}$$

La segunda fila es $1\cdot(-1)+\sqrt3\cdot\sqrt3=2$, y la tercera, $\sqrt3\cdot(-1)-1\cdot\sqrt3=-2\sqrt3$. Sacamos el factor $-2$ del vector:

$$\frac a2\begin{pmatrix}0\\2\\-2\sqrt3\end{pmatrix}=-2a\cdot\frac12\begin{pmatrix}0\\-1\\\sqrt3\end{pmatrix}$$

El resultado es $-2a\ket\psi$. Es un autovector, pero de otro autovalor.

Solo II es correcta.

**Comprobación.** La traza de la matriz es $a+a-a=a$, igual a la suma $a+2a-2a$.

**Error común.** Ver que $\ket\psi$ es un autovector y no mirar el signo del autovalor.

**Un detalle del enunciado.** II habla de los valores posibles de $A$ en general. Si el sistema está justo en el estado $\ket\psi$, la medida solo puede dar $-2a$.
