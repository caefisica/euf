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

# errores
1. Saca raíz cuadrada en vez de raíz cuarta. La condición es $kr_0=(\cdots)/r_0^3$, que da $r_0^4$.
2. Es el mínimo de $V(r)$, no el del potencial efectivo. Ahí la partícula está quieta, con $L=0$.
3. Olvida el momento angular y además saca raíz cuadrada en vez de raíz cuarta. Las unidades de $\gamma/k$ son longitud a la cuarta.
4. Olvida el término con $\gamma$. Es el radio de la órbita con el resorte $\frac12kr^2$ solo.

# solución
En un potencial central el momento angular se conserva. Eso permite tratar el movimiento de $r$ como si fuera en una sola dimensión.

**Potencial efectivo.** La energía cinética tiene una parte radial y una angular:

$$E=\frac12m\dot r^2+\frac12mr^2\dot\phi^2+V(r)$$

Con $L=mr^2\dot\phi$, la parte angular solo depende de $r$: $\frac12mr^2\dot\phi^2=\dfrac{L^2}{2mr^2}$. Tiene la misma forma que el término en $\gamma$, y los dos se juntan:

$$V_{\mathrm{ef}}(r)=\frac12kr^2+\frac1{2r^2}\left(\frac{L^2}m+\gamma\right)$$

**Órbita circular.** En ella $r$ es constante, y la fuerza radial efectiva $-V_{\mathrm{ef}}'(r_0)$ es cero. Se deriva con $(r^{-2})'=-2r^{-3}$:

$$kr_0-\frac1{r_0^3}\left(\frac{L^2}m+\gamma\right)=0$$

**Radio.** Se multiplica por $r_0^3$ y se divide entre $k$:

$$r_0^4=\frac1k\left(\frac{L^2}m+\gamma\right)$$

Se saca la raíz cuarta:

$$r_0=\left[\frac1k\left(\frac{L^2}m+\gamma\right)\right]^{1/4}$$

**Comprobación.** Con $\gamma=0$ queda $L=\sqrt{mk}r_0^2$. Es lo que da un oscilador en círculo, con $L=m\omega r_0^2$ y $\omega=\sqrt{k/m}$.

**Error común.** Dejar solo $\gamma/k$ es buscar el mínimo de $V(r)$ y no el de $V_{\mathrm{ef}}$. Ahí la partícula estaría quieta, con $L=0$.
