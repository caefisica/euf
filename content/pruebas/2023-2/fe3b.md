---
title: Oscilador clásico con un escalón en el origen, de −ε/2 a ε/2
topics: [ensembles]
paper: false
---
# pt
Considere um oscilador harmônico unidimensional em contato com um reservatório térmico à temperatura $T$ $[\beta=(k_BT)^{-1}]$ descrito pela Hamiltoniana

$$\mathcal H=\frac{p^2}{2M}+V(q),$$

onde $V(q)=-\frac\epsilon2+\frac{M\omega^2q^2}2$, se $q>0$, e $V(q)=\frac\epsilon2+\frac{M\omega^2q^2}2$, se $q<0$. A expressão para a função de partição canônica é dada por:

- [x] $Z=\dfrac{2\pi}{\beta h\omega}\cosh\left(\dfrac{\beta\epsilon}2\right)$
- [ ] $Z=\dfrac{2\pi}{\beta h\omega}\sinh\left(\dfrac{\beta\epsilon}2\right)$
- [ ] $Z=\dfrac{2\pi}{\beta h\omega}(1+e^{-\frac{\beta\epsilon}2})$
- [ ] $Z=\dfrac{\pi}{\beta h\omega}$
- [ ] $Z=\dfrac{\pi}{\beta h\omega}(1-e^{\frac{\beta\epsilon}2})$

# es
Considera un oscilador armónico unidimensional en contacto con un reservorio térmico a temperatura $T$ $[\beta=(k_BT)^{-1}]$, descrito por el hamiltoniano

$$\mathcal H=\frac{p^2}{2M}+V(q),$$

donde $V(q)=-\frac\epsilon2+\frac{M\omega^2q^2}2$, si $q>0$, y $V(q)=\frac\epsilon2+\frac{M\omega^2q^2}2$, si $q<0$. La expresión de la función de partición canónica es:

# pistas
1. La función de partición clásica es $Z=\dfrac1h\displaystyle\int\dd p\int\dd q\,e^{-\beta\mathcal H}$.
2. Separa la integral en $q$ en dos partes, $q>0$ y $q<0$. La constante de cada lado sale como factor.
3. Media gaussiana: $\displaystyle\int_0^\infty e^{-\alpha q^2}\dd q=\frac12\sqrt{\frac\pi\alpha}$.

# errores

1. Resta los pesos de los dos lados en vez de sumarlos. Con $\sinh$, $Z$ se anularía en $\epsilon=0$.
2. Con $\epsilon=0$ da el doble de $2\pi/(\beta h\omega)$, la función de partición del oscilador completo. Tampoco incluye el peso $e^{+\beta\epsilon/2}$ del lado $q>0$.
3. Es la mitad del oscilador completo y no depende de $\epsilon$. Faltan los pesos de los dos lados.
4. Se anula en $\epsilon=0$ y es negativa con $\epsilon>0$. Una suma de exponenciales siempre es positiva.

# solución
La función de partición clásica es

$$Z=\frac1h\int_{-\infty}^\infty e^{-\frac{\beta p^2}{2M}}\dd p\int_{-\infty}^\infty e^{-\beta V(q)}\dd q$$

Las dos integrales se separan porque $\mathcal H$ es una función de $p$ más una función de $q$. Se usa la gaussiana $\int_{-\infty}^\infty e^{-ax^2}\dd x=\sqrt{\pi/a}$.

**Integral en $p$.** Aquí $a=\beta/2M$:

$$\int_{-\infty}^\infty e^{-\frac{\beta p^2}{2M}}\dd p=\sqrt{\frac{2\pi M}{\beta}}$$

**Integral en $q$.** El potencial cambia de expresión en el origen, así que se parte en dos. En cada lado, el término constante de $V$ sale de la integral:

- En $q>0$ la constante es $-\epsilon/2$ y sale el factor $e^{+\beta\epsilon/2}$.
- En $q<0$ la constante es $+\epsilon/2$ y sale el factor $e^{-\beta\epsilon/2}$.

Lo que queda en cada lado es media gaussiana con $a=\beta M\omega^2/2$. Como la función es par, cada mitad vale lo mismo:

$$\int_0^\infty e^{-\frac{\beta M\omega^2q^2}2}\dd q=\frac12\sqrt{\frac{2\pi}{\beta M\omega^2}}$$

La integral en $q$ es entonces

$$\frac12\sqrt{\frac{2\pi}{\beta M\omega^2}}\left(e^{\frac{\beta\epsilon}2}+e^{-\frac{\beta\epsilon}2}\right)$$

Como $e^y+e^{-y}=2\cosh y$, el 2 cancela el $\frac12$:

$$\sqrt{\frac{2\pi}{\beta M\omega^2}}\cosh\left(\frac{\beta\epsilon}2\right)$$

**Producto.**

$$Z=\frac1h\sqrt{\frac{2\pi M}\beta}\sqrt{\frac{2\pi}{\beta M\omega^2}}\cosh\left(\frac{\beta\epsilon}2\right)$$

Las raíces se juntan, la masa se cancela y queda $2\pi/(\beta\omega)$:

$$Z=\frac{2\pi}{\beta h\omega}\cosh\left(\frac{\beta\epsilon}2\right)$$

**Comprobación.** Si $\epsilon=0$, queda $Z=\frac{2\pi}{\beta h\omega}=\frac{\kB T}{\hbar\omega}$, el oscilador clásico de siempre. Además, cambiar $\epsilon$ por $-\epsilon$ solo intercambia los dos lados, y $Z$ no cambia: el coseno hiperbólico es par.

**Error común.** Poner $\sinh$ en lugar de $\cosh$. Los dos lados suman sus pesos, no los restan. Con $\sinh$, $Z$ se anularía en $\epsilon=0$.
