---
notes:
  Operadores de posición y de momento: cuántica/1-operadores-de-posición-y-momento
proofs:
  Medir un espín 1/2 en cualquier eje: QuantumMechanics/SpinHalf
---
## Ideas

- Las tres componentes del momento angular no conmutan entre sí. Se pueden conocer a la vez $J^2$ y una sola componente.
- El espín es un momento angular propio de la partícula. Sigue la misma álgebra, y puede ser semientero.
- Al sumar dos momentos angulares se elige entre dos bases: la de cada uno por separado o la del total.

## Fórmulas

$$[J_x,J_y]=i\hbar J_z,\qquad[J^2,J_z]=0$$

$$J^2\ket{j,m}=\hbar^2j(j+1)\ket{j,m}$$

$$J_z\ket{j,m}=\hbar m\ket{j,m}$$

con $m=-j,\dots,j$, en pasos de uno. Hay $2j+1$ estados.

$$J_\pm=J_x\pm iJ_y$$

$$J_\pm\ket{j,m}=\hbar\sqrt{j(j+1)-m(m\pm1)}\,\ket{j,m\pm1}$$

Espín $\frac12$, con $\vec S=\frac\hbar2\vec\sigma$:

$$\sigma_x=\begin{pmatrix}0&1\\1&0\end{pmatrix}$$

$$\sigma_y=\begin{pmatrix}0&-i\\i&0\end{pmatrix}$$

$$\sigma_z=\begin{pmatrix}1&0\\0&-1\end{pmatrix}$$

$$\sigma_i\sigma_j=\delta_{ij}+i\,\varepsilon_{ijk}\sigma_k$$

Autoestados de $S_x$ y $S_y$ con valor $\pm\hbar/2$:

$$\frac{\ket\uparrow\pm\ket\downarrow}{\sqrt2},\qquad\frac{\ket\uparrow\pm i\ket\downarrow}{\sqrt2}$$

Espín hacia arriba en la dirección $(\theta,\phi)$:

$$\cos\frac\theta2\,\ket\uparrow+\ee^{i\phi}\sen\frac\theta2\,\ket\downarrow$$

Si se mide un espín preparado a lo largo de un eje sobre otro a un ángulo $\theta$, sale hacia arriba con probabilidad $\cos^2(\theta/2)$.

Suma de momentos angulares: $j$ va de $|j_1-j_2|$ a $j_1+j_2$, en pasos de uno, y $m=m_1+m_2$.

Dos espines $\frac12$ dan un triplete ($s=1$) y un singlete ($s=0$):

$$\ket{1,0}=\frac{\ket{\uparrow\downarrow}+\ket{\downarrow\uparrow}}{\sqrt2}$$

$$\ket{0,0}=\frac{\ket{\uparrow\downarrow}-\ket{\downarrow\uparrow}}{\sqrt2}$$

$$\vec S_1\cdot\vec S_2=\frac12\left(S^2-S_1^2-S_2^2\right)$$

vale $\hbar^2/4$ en el triplete y $-3\hbar^2/4$ en el singlete.

Armónicos esféricos bajos: $Y_{00}=1/\sqrt{4\pi}$, $Y_{10}\propto\cos\theta$, $Y_{1,\pm1}\propto\sen\theta\,\ee^{\pm i\phi}$. La paridad es $(-1)^\ell$.

## Cómo atacar un problema

1. Escribe $J_x=(J_++J_-)/2$. En un estado $\ket{j,m}$, $\mean{J_x}=0$ y $\mean{J_x^2}=\frac{\hbar^2}2[j(j+1)-m^2]$.
2. Un término $\vec L\cdot\vec S$ o $\vec S_1\cdot\vec S_2$ pide la base del momento total.
3. Si la función depende de $x$, $y$, $z$, escríbela con armónicos esféricos y lee los coeficientes.
4. Para Stern-Gerlach en cadena, proyecta en la base de cada aparato, uno por uno.

## Cuidado

- El módulo de $\vec J$ es $\hbar\sqrt{j(j+1)}$, mayor que $\hbar j$. Nunca queda alineado del todo con un eje.
- Al girar un espín $\frac12$ en $360°$, el estado cambia de signo.
- El momento angular orbital solo toma valores enteros.
