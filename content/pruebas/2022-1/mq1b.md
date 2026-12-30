---
title: Energía mínima de un hamiltoniano con 3σₓ y σ_z
topics: [formalismo]
paper: false
---
# pt
Considere um sistema quântico cujo espaço de Hilbert é bidimensional e cujo hamiltoniano é dado por

$$H=a(3\sigma_x+\sigma_z),$$

onde $a$ é uma constante real e positiva, com dimensão de energia, e $\sigma_x$ e $\sigma_z$ são matrizes de Pauli. A energia $E_0$ do estado fundamental do sistema é dada por:

- [x] $E_0=-\sqrt{10}\,a$
- [ ] $E_0=-\sqrt8\,a$
- [ ] $E_0=-3\,a$
- [ ] $E_0=-\sqrt{11}\,a$
- [ ] $E_0=-\sqrt{12}\,a$

# es
Considera un sistema cuántico cuyo espacio de Hilbert es bidimensional y cuyo hamiltoniano es

$$H=a(3\sigma_x+\sigma_z),$$

donde $a$ es una constante real y positiva, con dimensión de energía, y $\sigma_x$ y $\sigma_z$ son matrices de Pauli. La energía $E_0$ del estado fundamental del sistema es:

# pistas
1. La energía del estado fundamental es el menor autovalor de $H$. Escribe $H$ como una matriz de $2\times2$.
2. La traza de $H$ es cero. ¿Qué dice eso de los dos autovalores?
3. El producto de los autovalores es el determinante.

# errores

1. Resta los cuadrados de los coeficientes: $3^2-1^2=8$. Hay que sumarlos, y dan 10.
2. Solo cuenta el término de $\sigma_x$. El de $\sigma_z$ también baja la energía.
3. Los cuadrados de los coeficientes suman $3^2+1^2=10$, no 11.
4. Los cuadrados de los coeficientes suman $3^2+1^2=10$, no 12.

# solución
Las energías posibles son los autovalores de $H$, y la del estado fundamental es la menor.

**La matriz de $H$.** Se escriben las matrices de Pauli y se suman:

$$H=a\left[3\begin{pmatrix}0&1\\1&0\end{pmatrix}+\begin{pmatrix}1&0\\0&-1\end{pmatrix}\right]$$

$$H=a\begin{pmatrix}1&3\\3&-1\end{pmatrix}$$

**Autovalores.** Son los valores de $E$ que anulan el determinante de $H-E$:

$$\begin{vmatrix}a-E&3a\\3a&-a-E\end{vmatrix}=0$$

El producto de la diagonal es $(a-E)(-a-E)=E^2-a^2$, y el de los otros dos elementos es $9a^2$:

$$E^2-a^2-9a^2=0\quad\Rightarrow\quad E^2=10a^2$$

Las soluciones son $E=+\sqrt{10}\,a$ y $E=-\sqrt{10}\,a$. Como $a>0$, la menor es la negativa:

$$E_0=-\sqrt{10}\,a$$

**Comprobación.** La traza de $H$ es cero, y los dos autovalores suman cero. Además, $\sigma_x$ y $\sigma_z$ anticonmutan y sus cuadrados son la identidad, así que $H^2=a^2(3^2+1^2)=10a^2$. Es el mismo resultado, por otro camino.

**Error común.** $-3a$ sale de mirar solo el término de $\sigma_x$. Los dos términos se combinan como las componentes de un vector: $\sqrt{3^2+1^2}$.
