---
title: Frecuencias naturales de dos partículas acopladas (8/5, 4/5)
topics: [oscilaciones-acopladas]
paper: true
---
# pt
As equações de movimento de um sistema de duas partículas acopladas são escritas em forma matricial como

$$\frac{d^2}{dt^2}\begin{pmatrix}x_1\\x_2\end{pmatrix}=-\omega_0^2\begin{pmatrix}8/5&-3/5\\-4/5&4/5\end{pmatrix}\begin{pmatrix}x_1\\x_2\end{pmatrix},$$

onde $x_i(t)$ é a posição da $i$-ésima partícula e $\omega_0$ é uma constante real positiva. Quais são as frequências naturais de vibração do sistema?

- [x] $\sqrt{\dfrac25}\,\omega_0$ e $\sqrt2\omega_0$.
- [ ] $0$ e $\omega_0$.
- [ ] $\dfrac35\omega_0$ e $\dfrac45\omega_0$.
- [ ] $\sqrt{\dfrac85}\,\omega_0$ e $\sqrt{\dfrac15}\,\omega_0$.
- [ ] $\dfrac53\omega_0$ e $\dfrac54\omega_0$.

# es
Las ecuaciones de movimiento de un sistema de dos partículas acopladas se escriben en forma matricial como

$$\frac{d^2}{dt^2}\begin{pmatrix}x_1\\x_2\end{pmatrix}=-\omega_0^2\begin{pmatrix}8/5&-3/5\\-4/5&4/5\end{pmatrix}\begin{pmatrix}x_1\\x_2\end{pmatrix},$$

donde $x_i(t)$ es la posición de la $i$-ésima partícula y $\omega_0$ es una constante real positiva. ¿Cuáles son las frecuencias naturales de vibración del sistema?

- [x] $\sqrt{\dfrac25}\,\omega_0$ y $\sqrt2\omega_0$.
- [ ] $0$ y $\omega_0$.
- [ ] $\dfrac35\omega_0$ y $\dfrac45\omega_0$.
- [ ] $\sqrt{\dfrac85}\,\omega_0$ y $\sqrt{\dfrac15}\,\omega_0$.
- [ ] $\dfrac53\omega_0$ y $\dfrac54\omega_0$.

# pistas
1. En un modo normal las dos partículas oscilan con la misma frecuencia: prueba $x_i=A_i\cos\omega t$.
2. El problema se vuelve de autovalores: $\omega^2=\lambda\,\omega_0^2$, donde $\lambda$ es un autovalor de la matriz.
3. En una matriz de $2\times2$, los autovalores suman la traza y multiplicados dan el determinante.

# errores

1. Una frecuencia nula exige que el determinante de la matriz sea cero. Aquí vale $\frac{32}{25}-\frac{12}{25}=\frac45$.
2. Toma como frecuencias los elementos fuera de la diagonal, $\frac35$ y $\frac45$, sin el signo. Las frecuencias son las raíces de los autovalores.
3. Los cuadrados suman $\frac85+\frac15=\frac95$. Deben sumar la traza de la matriz, $\frac85+\frac45=\frac{12}5$.
4. Son los inversos de los elementos fuera de la diagonal. Sus cuadrados suman más de 4, y deben sumar la traza, $\frac{12}5$.

# solución
En un modo normal, las dos partículas oscilan con la misma frecuencia $\omega$. Esas son las frecuencias naturales.

**Problema de autovalores.** Se prueba $x_i=A_i\cos\omega t$. Derivar dos veces multiplica por $-\omega^2$. Con $M$ como la matriz de números,

$$-\omega^2\mathbf A=-\omega_0^2M\mathbf A\quad\Rightarrow\quad M\mathbf A=\lambda\mathbf A,\quad\lambda=\frac{\omega^2}{\omega_0^2}$$

Hay solución con $\mathbf A\ne0$ solo si $\det(M-\lambda\mathbb 1)=0$:

$$\left(\frac85-\lambda\right)\left(\frac45-\lambda\right)-\left(-\frac35\right)\left(-\frac45\right)=0$$

**Ecuación para $\lambda$.** Se desarrolla el producto, con $\frac{32}{25}-\frac{12}{25}=\frac{20}{25}=\frac45$:

$$\lambda^2-\frac{12}5\lambda+\frac45=0$$

**Solución.** El discriminante es $\frac{144}{25}-\frac{16}5=\frac{64}{25}$, y su raíz es $\frac85$:

$$\lambda=\frac12\left(\frac{12}5\pm\frac85\right)\quad\Rightarrow\quad\lambda=\frac25\ \text{ o }\ \lambda=2$$

**Frecuencias.** De $\lambda=\omega^2/\omega_0^2$ sale $\omega=\sqrt\lambda\,\omega_0$:

$$\omega_-=\sqrt{\frac25}\,\omega_0,\qquad\omega_+=\sqrt2\omega_0$$

**Atajo.** Los cuadrados de las dos frecuencias, en unidades de $\omega_0^2$, tienen que sumar $\frac{12}5$ y multiplicarse para dar $\frac45$. Solo una alternativa cumple las dos cosas.
