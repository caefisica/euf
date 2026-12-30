---
title: Osciladores clásicos en tres dimensiones
topics: [ensembles]
---

# pt

Considere $N$ osciladores harmônicos tridimensionais clássicos não-interagentes, de massa $m$ e frequência angular $\omega$, em contato com um reservatório térmico à temperatura $T$.

(a) Escreva a hamiltoniana do sistema e obtenha a função de partição canônica.

(b) Obtenha o valor médio da energia por oscilador. Qual a capacidade térmica do sistema?

# es

Considera $N$ osciladores armónicos tridimensionales clásicos que no interactúan, de masa $m$ y frecuencia angular $\omega$, en contacto con un reservorio térmico a temperatura $T$.

(a) Escribe el hamiltoniano del sistema y obtén la función de partición canónica.

(b) Obtén el valor medio de la energía por oscilador. ¿Cuál es la capacidad térmica del sistema?

# pistas

(a) La función de partición se separa en $3N$ factores iguales. Cada uno es un producto de dos integrales gaussianas.

(b) Usa $\langle E\rangle=-\partial\ln Z/\partial\beta$, o cuenta términos cuadráticos.

# resultados

(a) $H=\displaystyle\sum_{i=1}^N\bigg(\frac{\vec p_i^{\,2}}{2m}+\frac{m\omega^2\vec r_i^{\,2}}2\bigg)$ y $Z=\bigg(\dfrac{k_BT}{\hbar\omega}\bigg)^{3N}$

(b) $\dfrac{\langle E\rangle}N=3k_BT$ y $C=3Nk_B$

# solución

(a) **Hamiltoniano.** Los osciladores no interactúan:

$$H=\sum_{i=1}^N\bigg(\frac{\vec p_i^{\,2}}{2m}+\frac{m\omega^2\vec r_i^{\,2}}2\bigg)$$

**Un grado de libertad.** Con $\beta=1/k_BT$ y una celda de tamaño $h$ en el espacio de fases:

$$z=\frac1h\int e^{-\beta p^2/2m}\,dp\int e^{-\beta m\omega^2x^2/2}\,dx$$

Cada integral es gaussiana, $\int_{-\infty}^\infty e^{-au^2}du=\sqrt{\pi/a}$:

$$z=\frac1h\sqrt{\frac{2\pi m}\beta}\,\sqrt{\frac{2\pi}{\beta m\omega^2}}$$

$$z=\frac{2\pi}{h\beta\omega}=\frac{k_BT}{\hbar\omega}$$

**Sistema completo.** Hay $3N$ grados de libertad iguales e independientes:

$$Z=z^{3N}=\bigg(\frac{k_BT}{\hbar\omega}\bigg)^{3N}$$

Los osciladores se consideran distinguibles, porque cada uno está fijo en su sitio. Si fueran indistinguibles, $Z$ se dividiría entre $N!$, y (b) no cambiaría.

(b) **Energía.** Con $\ln Z=-3N\ln(\beta\hbar\omega)$:

$$\langle E\rangle=-\frac{\partial\ln Z}{\partial\beta}=\frac{3N}\beta=3Nk_BT$$

$$\frac{\langle E\rangle}N=3k_BT$$

**Capacidad térmica.**

$$C=\frac{\partial\langle E\rangle}{\partial T}=3Nk_B$$

**Comprobación.** Cada oscilador tiene seis términos cuadráticos en su energía, tres de momento y tres de posición. La equipartición da $6\cdot\frac12k_BT=3k_BT$.
