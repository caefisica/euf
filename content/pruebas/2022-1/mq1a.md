---
title: Energía mínima de un hamiltoniano con 2σₓ y σ_z
topics: [formalismo]
paper: false
---
# pt
Considere um sistema quântico cujo espaço de Hilbert é bidimensional e cujo hamiltoniano é dado por

$$H=a(2\sigma_x+\sigma_z),$$

onde $a$ é uma constante real e positiva, com dimensão de energia, e $\sigma_x$ e $\sigma_z$ são matrizes de Pauli. A energia $E_0$ do estado fundamental do sistema é dada por:

- [x] $E_0=-\sqrt5\,a$
- [ ] $E_0=-\sqrt2\,a$
- [ ] $E_0=-\sqrt6\,a$
- [ ] $E_0=-\sqrt3\,a$
- [ ] $E_0=-2\,a$

# es
Considera un sistema cuántico cuyo espacio de Hilbert es bidimensional y cuyo hamiltoniano es

$$H=a(2\sigma_x+\sigma_z),$$

donde $a$ es una constante real y positiva, con dimensión de energía, y $\sigma_x$ y $\sigma_z$ son matrices de Pauli. La energía $E_0$ del estado fundamental del sistema es:

# pistas
1. La energía del estado fundamental es el menor autovalor de $H$. Escribe $H$ como una matriz de $2\times2$.
2. La traza de $H$ es cero. ¿Qué dice eso de los dos autovalores?
3. El producto de los autovalores es el determinante.

# errores

1. Toma los dos coeficientes iguales a 1. El de $\sigma_x$ es 2, y su cuadrado aporta 4.
2. Los cuadrados de los coeficientes suman $2^2+1^2=5$, no 6.
3. Suma los coeficientes sin elevarlos al cuadrado: $2+1=3$. Los cuadrados suman 5.
4. Solo cuenta el término de $\sigma_x$. El de $\sigma_z$ también baja la energía.

# solución
Las energías posibles son los autovalores de $H$, y la del estado fundamental es la menor.

**La matriz de $H$.** Se escriben las matrices de Pauli y se suman:

$$H=a\left[2\begin{pmatrix}0&1\\1&0\end{pmatrix}+\begin{pmatrix}1&0\\0&-1\end{pmatrix}\right]$$

$$H=a\begin{pmatrix}1&2\\2&-1\end{pmatrix}$$

**Autovalores.** Son los valores de $E$ que anulan el determinante de $H-E$:

$$\begin{vmatrix}a-E&2a\\2a&-a-E\end{vmatrix}=0$$

El producto de la diagonal es $(a-E)(-a-E)=E^2-a^2$, y el de los otros dos elementos es $4a^2$:

$$E^2-a^2-4a^2=0\quad\Rightarrow\quad E^2=5a^2$$

Las soluciones son $E=+\sqrt{5}\,a$ y $E=-\sqrt{5}\,a$. Como $a>0$, la menor es la negativa:

$$E_0=-\sqrt{5}\,a$$

**Comprobación.** La traza de $H$ es cero, y los dos autovalores suman cero. Además, $\sigma_x$ y $\sigma_z$ anticonmutan y sus cuadrados son la identidad, así que $H^2=a^2(2^2+1^2)=5a^2$. Es el mismo resultado, por otro camino.

**Error común.** $-2a$ sale de mirar solo el término de $\sigma_x$. Los dos términos se combinan como las componentes de un vector: $\sqrt{2^2+1^2}$.
