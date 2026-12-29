---
title: Frecuencias naturales de dos partículas acopladas (5/2, 2)
topics: [oscilaciones-acopladas]
paper: true
---
# pt
As equações de movimento de um sistema de duas partículas acopladas são escritas em forma matricial como

$$\frac{d^2}{dt^2}\begin{pmatrix}x_1\\x_2\end{pmatrix}=-\omega_0^2\begin{pmatrix}5/2&-3/2\\-2&2\end{pmatrix}\begin{pmatrix}x_1\\x_2\end{pmatrix},$$

onde $x_i(t)$ é a posição da $i$-ésima partícula e $\omega_0$ é uma constante real positiva. Quais são as frequências naturais de vibração do sistema?

- [x] $\dfrac{1}{\sqrt2}\omega_0$ e $2\omega_0$.
- [ ] $0$ e $\omega_0$.
- [ ] $\dfrac32\omega_0$ e $2\omega_0$.
- [ ] $\dfrac{1}{\sqrt3}\omega_0$ e $\sqrt{\dfrac23}\,\omega_0$.
- [ ] $\dfrac23\omega_0$ e $\dfrac12\omega_0$.

# es
Las ecuaciones de movimiento de un sistema de dos partículas acopladas se escriben en forma matricial como

$$\frac{d^2}{dt^2}\begin{pmatrix}x_1\\x_2\end{pmatrix}=-\omega_0^2\begin{pmatrix}5/2&-3/2\\-2&2\end{pmatrix}\begin{pmatrix}x_1\\x_2\end{pmatrix},$$

donde $x_i(t)$ es la posición de la $i$-ésima partícula y $\omega_0$ es una constante real positiva. ¿Cuáles son las frecuencias naturales de vibración del sistema?

- [x] $\dfrac{1}{\sqrt2}\omega_0$ y $2\omega_0$.
- [ ] $0$ y $\omega_0$.
- [ ] $\dfrac32\omega_0$ y $2\omega_0$.
- [ ] $\dfrac{1}{\sqrt3}\omega_0$ y $\sqrt{\dfrac23}\,\omega_0$.
- [ ] $\dfrac23\omega_0$ y $\dfrac12\omega_0$.

# pistas
1. En un modo normal las dos partículas oscilan con la misma frecuencia: prueba $x_i=A_i\cos\omega t$.
2. El problema se vuelve de autovalores: $\omega^2=\lambda\,\omega_0^2$, donde $\lambda$ es un autovalor de la matriz.
3. En una matriz de $2\times2$, los autovalores suman la traza y multiplicados dan el determinante.

# errores

1. Una frecuencia nula exige que el determinante de la matriz sea cero. Aquí vale $5-3=2$.
2. Toma como frecuencias los elementos fuera de la diagonal, $\frac32$ y $2$, sin el signo. Las frecuencias son las raíces de los autovalores.
3. Los cuadrados suman $\frac13+\frac23=1$. Deben sumar la traza de la matriz, $\frac52+2=\frac92$.
4. Son los inversos de los elementos fuera de la diagonal. Sus cuadrados suman menos de 1, y deben sumar la traza, $\frac92$.

# solución
En un modo normal, las dos partículas oscilan con la misma frecuencia $\omega$. Esas son las frecuencias naturales.

**Problema de autovalores.** Se prueba $x_i=A_i\cos\omega t$. Derivar dos veces multiplica por $-\omega^2$. Con $M$ como la matriz de números,

$$-\omega^2\mathbf A=-\omega_0^2M\mathbf A\quad\Rightarrow\quad M\mathbf A=\lambda\mathbf A,\quad\lambda=\frac{\omega^2}{\omega_0^2}$$

Hay solución con $\mathbf A\ne0$ solo si $\det(M-\lambda\mathbb 1)=0$:

$$\left(\frac52-\lambda\right)(2-\lambda)-\left(-\frac32\right)(-2)=0$$

**Ecuación para $\lambda$.** Se desarrolla el producto:

$$5-\frac92\lambda+\lambda^2-3=0$$

$$\lambda^2-\frac92\lambda+2=0$$

**Solución.** El discriminante es $\frac{81}4-8=\frac{49}4$, y su raíz es $\frac72$:

$$\lambda=\frac12\left(\frac92\pm\frac72\right)\quad\Rightarrow\quad\lambda=\frac12\ \text{ o }\ \lambda=4$$

**Frecuencias.** De $\lambda=\omega^2/\omega_0^2$ sale $\omega=\sqrt\lambda\,\omega_0$:

$$\omega_-=\frac{\omega_0}{\sqrt2},\qquad\omega_+=2\omega_0$$

**Atajo.** El producto de los autovalores es $\det M=2$, así que el producto de las dos frecuencias tiene que ser $\sqrt{\det M}\omega_0^2=\sqrt2\omega_0^2$. Solo una alternativa lo cumple.
