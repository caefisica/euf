---
title: Oscilador clásico con un escalón en el origen, de 0 a ε
topics: [ensembles]
paper: false
---
# pt
Considere um oscilador harmônico unidimensional em contato com um reservatório térmico à temperatura $T$ $[\beta=(k_BT)^{-1}]$ descrito pela Hamiltoniana

$$\mathcal H=\frac{p^2}{2M}+V(q),$$

onde $V(q)=\frac{M\omega^2q^2}2$, se $q>0$, e $V(q)=\epsilon+\frac{M\omega^2q^2}2$, se $q<0$. A expressão para a função de partição canônica é dada por:

- [x] $Z=\dfrac{\pi}{\beta h\omega}(1+e^{-\beta\epsilon})$
- [ ] $Z=\dfrac{\pi}{\beta h\omega}$
- [ ] $Z=\dfrac{\pi}{\beta h\omega}(1-e^{-\beta\epsilon})$
- [ ] $Z=\dfrac{\pi}{\beta h\omega}(1+e^{\beta\epsilon})$
- [ ] $Z=\dfrac{\pi}{\beta h\omega}(1-e^{\beta\epsilon})$

# es
Considera un oscilador armónico unidimensional en contacto con un reservorio térmico a temperatura $T$ $[\beta=(k_BT)^{-1}]$, descrito por el hamiltoniano

$$\mathcal H=\frac{p^2}{2M}+V(q),$$

donde $V(q)=\frac{M\omega^2q^2}2$, si $q>0$, y $V(q)=\epsilon+\frac{M\omega^2q^2}2$, si $q<0$. La expresión de la función de partición canónica es:

# pistas
1. La función de partición clásica es $Z=\dfrac1h\displaystyle\int\dd p\int\dd q\,e^{-\beta\mathcal H}$.
2. Separa la integral en $q$ en dos partes, $q>0$ y $q<0$. La constante de cada lado sale como factor.
3. Media gaussiana: $\displaystyle\int_0^\infty e^{-\alpha q^2}\dd q=\frac12\sqrt{\frac\pi\alpha}$.

# errores

1. Cuenta solo la mitad $q>0$. La región $q<0$ también es accesible y aporta su propio término.
2. Resta el peso de la región $q<0$. Los pesos se suman, y con esta resta $Z$ se anularía en $\epsilon=0$.
3. Tiene el signo del exponente cambiado. Una región con energía $\epsilon$ más alta pesa menos: $e^{-\beta\epsilon}$.
4. Resta los pesos y cambia el signo del exponente. Con $\epsilon>0$, $Z$ sería negativa, y una suma de exponenciales nunca lo es.

# solución
La función de partición clásica es

$$Z=\frac1h\int_{-\infty}^\infty e^{-\frac{\beta p^2}{2M}}\dd p\int_{-\infty}^\infty e^{-\beta V(q)}\dd q$$

Las dos integrales se separan porque $\mathcal H$ es una función de $p$ más una función de $q$. Se usa la gaussiana $\int_{-\infty}^\infty e^{-ax^2}\dd x=\sqrt{\pi/a}$.

**Integral en $p$.** Aquí $a=\beta/2M$:

$$\int_{-\infty}^\infty e^{-\frac{\beta p^2}{2M}}\dd p=\sqrt{\frac{2\pi M}{\beta}}$$

**Integral en $q$.** El potencial cambia de expresión en el origen, así que se parte en dos:

$$\int_0^\infty e^{-\frac{\beta M\omega^2q^2}2}\dd q+\int_{-\infty}^0e^{-\beta\epsilon-\frac{\beta M\omega^2q^2}2}\dd q$$

En la segunda, $e^{-\beta\epsilon}$ es constante y sale de la integral. Lo que queda en cada lado es media gaussiana con $a=\beta M\omega^2/2$. Como la función es par, cada mitad vale lo mismo:

$$\int_0^\infty e^{-\frac{\beta M\omega^2q^2}2}\dd q=\frac12\sqrt{\frac{2\pi}{\beta M\omega^2}}$$

La integral en $q$ es entonces

$$\frac12\sqrt{\frac{2\pi}{\beta M\omega^2}}\left(1+e^{-\beta\epsilon}\right)$$

**Producto.**

$$Z=\frac1h\sqrt{\frac{2\pi M}\beta}\cdot\frac12\sqrt{\frac{2\pi}{\beta M\omega^2}}\left(1+e^{-\beta\epsilon}\right)$$

Las raíces se juntan. La masa se cancela:

$$\sqrt{\frac{2\pi M}\beta\cdot\frac{2\pi}{\beta M\omega^2}}=\frac{2\pi}{\beta\omega}$$

Con el factor $\frac12$ queda

$$Z=\frac{\pi}{\beta h\omega}\left(1+e^{-\beta\epsilon}\right)$$

**Comprobación.** Si $\epsilon=0$, queda $Z=\frac{2\pi}{\beta h\omega}=\frac{\kB T}{\hbar\omega}$, el oscilador clásico de siempre. Si $\epsilon\to\infty$, el lado izquierdo queda prohibido y $Z$ baja a la mitad.

**Error común.** Escribir $e^{+\beta\epsilon}$. Una región de mayor energía tiene que pesar menos, no más. Con un signo menos entre los términos, $Z$ se anularía en $\epsilon=0$, y una suma de exponenciales nunca se anula.
