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

# solución
La función de partición clásica es

$$Z=\frac1h\int_{-\infty}^\infty e^{-\frac{\beta p^2}{2M}}\dd p\int_{-\infty}^\infty e^{-\beta V(q)}\dd q$$

**Integral en $p$.** Es una gaussiana completa y da $\sqrt{2\pi M/\beta}$.

**Integral en $q$.** Cada lado es media gaussiana:

$$\int_0^\infty e^{-\frac{\beta M\omega^2q^2}2}\dd q=\frac12\sqrt{\frac{2\pi}{\beta M\omega^2}}$$

El lado $q>0$ aporta un factor $e^{\beta\epsilon/2}$ y el lado $q<0$ aporta $e^{-\beta\epsilon/2}$:

$$Z=\frac1h\sqrt{\frac{2\pi M}\beta}\cdot\frac12\sqrt{\frac{2\pi}{\beta M\omega^2}}\left(e^{\frac{\beta\epsilon}2}+e^{-\frac{\beta\epsilon}2}\right)$$

$$Z=\frac{2\pi}{\beta h\omega}\cosh\left(\frac{\beta\epsilon}2\right)$$

**Comprobación.** Si $\epsilon=0$, queda $Z=\frac{2\pi}{\beta h\omega}=\frac{\kB T}{\hbar\omega}$, el oscilador clásico de siempre. Además, cambiar $\epsilon$ por $-\epsilon$ solo intercambia los dos lados, y $Z$ no cambia: el coseno hiperbólico es par.

**Error común.** Poner $\sinh$ en lugar de $\cosh$. Los dos lados suman sus pesos, no los restan. Con $\sinh$, $Z$ se anularía en $\epsilon=0$.
