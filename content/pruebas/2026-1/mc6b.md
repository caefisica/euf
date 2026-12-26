---
title: Órbita circular con potencial ½kr² + ½γ/r²
topics: [gravitacion]
paper: true
---
# pt
Considere uma partícula de massa $m$ movendo-se sob ação de um potencial central

$$V(r)=\frac12kr^2+\frac12\gamma r^{-2},$$

onde $k$ e $\gamma$ são constantes positivas e $r=|\mathbf r|$. Suponha que o movimento da partícula seja tal que seu momento angular tenha módulo $L$. Nessas condições, determine o raio $r_0$ de uma órbita circular da partícula.

- [x] $r_0=\left[\dfrac1k\left(\dfrac{L^2}m+\gamma\right)\right]^{1/4}$
- [ ] $r_0=\left[\dfrac1k\left(\dfrac{L^2}m+\gamma\right)\right]^{1/2}$
- [ ] $r_0=\left(\dfrac\gamma k\right)^{1/4}$
- [ ] $r_0=\left(\dfrac\gamma k\right)^{1/2}$
- [ ] $r_0=\left(\dfrac{L^2}{mk}\right)^{1/4}$

# es
Considera una partícula de masa $m$ que se mueve bajo la acción de un potencial central

$$V(r)=\frac12kr^2+\frac12\gamma r^{-2},$$

donde $k$ y $\gamma$ son constantes positivas y $r=|\mathbf r|$. Supón que el movimiento de la partícula es tal que su momento angular tiene módulo $L$. En esas condiciones, halla el radio $r_0$ de una órbita circular de la partícula.

# pistas
1. En una órbita circular, la fuerza central es justo la que hace falta para mantener el radio constante. El potencial efectivo resume esa condición.
2. El término $\frac12\gamma r^{-2}$ tiene la misma forma que la barrera centrífuga $\dfrac{L^2}{2mr^2}$. Júntalos.

# solución
El término en $\gamma$ y la barrera centrífuga tienen la misma forma, así que se suman en el potencial efectivo:

$$V_{\mathrm{ef}}(r)=\frac12kr^2+\frac1{2r^2}\left(\frac{L^2}m+\gamma\right)$$

En una órbita circular $V_{\mathrm{ef}}'(r_0)=0$:

$$kr_0-\frac1{r_0^3}\left(\frac{L^2}m+\gamma\right)=0$$

Entonces

$$r_0=\left[\frac1k\left(\frac{L^2}m+\gamma\right)\right]^{1/4}$$

**Comprobación.** Con $\gamma=0$ queda $L=\sqrt{mk}r_0^2$. Es lo que da un oscilador en círculo, con $L=m\omega r_0^2$ y $\omega=\sqrt{k/m}$.

**Error común.** Dejar solo $\gamma/k$ es buscar el mínimo de $V(r)$ y no el de $V_{\mathrm{ef}}$. Ahí la partícula estaría quieta, con $L=0$.
