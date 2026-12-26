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

# solución
Con $x_i=A_i\cos\omega t$ la ecuación queda $M\mathbf A=\lambda\mathbf A$, con $\lambda=\omega^2/\omega_0^2$. De la matriz se leen

$$\operatorname{tr}M=\frac52+2=\frac92,\qquad \det M=\frac52\cdot2-\frac32\cdot2=2$$

Los autovalores cumplen $\lambda^2-\frac92\lambda+2=0$:

$$\lambda=\frac12\left(\frac92\pm\frac72\right)\quad\Rightarrow\quad\lambda=\frac12\ \text{ o }\ \lambda=4$$

Como $\omega=\sqrt\lambda\omega_0$, las frecuencias son

$$\omega_-=\frac{\omega_0}{\sqrt2},\qquad\omega_+=2\omega_0$$

**Atajo.** El producto de las dos frecuencias tiene que ser $\sqrt{\det M}\omega_0^2=\sqrt2\omega_0^2$. Solo una alternativa lo cumple.
