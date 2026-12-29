---
title: Órbita circular con potencial −V₀/r + V₁/r²
topics: [gravitacion]
paper: true
---
# pt
Considere uma partícula de massa $m$ movendo-se sob ação de um potencial central

$$V(r)=-\frac{V_0}{r}+\frac{V_1}{r^2},$$

onde $V_0$ e $V_1$ são constantes positivas e $r=|\mathbf r|$. Suponha que o movimento da partícula seja tal que seu momento angular tenha módulo $L$. Nessas condições, determine o raio $r_0$ de uma órbita circular da partícula.

- [x] $r_0=\dfrac1{V_0}\left(\dfrac{L^2}m+2V_1\right)$
- [ ] $r_0=\dfrac{2V_1}{V_0}$
- [ ] $r_0=\dfrac1{V_0}\left(\dfrac{2L^2}m+V_1\right)$
- [ ] $r_0=\dfrac1{V_0}\dfrac{L^2}m$
- [ ] $r_0=\dfrac1{V_0}\left(\dfrac{L^2}m+V_1\right)$

# es
Considera una partícula de masa $m$ que se mueve bajo la acción de un potencial central

$$V(r)=-\frac{V_0}{r}+\frac{V_1}{r^2},$$

donde $V_0$ y $V_1$ son constantes positivas y $r=|\mathbf r|$. Supón que el movimiento de la partícula es tal que su momento angular tiene módulo $L$. En esas condiciones, halla el radio $r_0$ de una órbita circular de la partícula.

# pistas
1. Reduce el problema a una dimensión con el potencial efectivo, que suma a $V(r)$ la energía del movimiento angular.
2. $V_{\mathrm{ef}}(r)=V(r)+\dfrac{L^2}{2mr^2}$. En una órbita circular, $r$ no cambia: ¿qué condición cumple $V_{\mathrm{ef}}$?

# errores
1. Es el mínimo de $V(r)$, no el del potencial efectivo. Ahí la partícula está quieta, con $L=0$.
2. Pone el 2 en el término equivocado. Al derivar, $V_1/r^2$ da $2V_1/r^3$, mientras que en $L^2/(2mr^2)$ el 2 se cancela.
3. Olvida el término $V_1/r^2$. Es el radio de la órbita con el potencial $-V_0/r$ solo.
4. Pierde el 2 que sale de derivar $V_1/r^2$. En el término de $L^2$ ese 2 se cancela con el $\frac12$, pero aquí no.

# solución
En un potencial central el momento angular se conserva. Eso permite tratar el movimiento de $r$ como si fuera en una sola dimensión.

**Potencial efectivo.** La energía cinética tiene una parte radial y una angular:

$$E=\frac12m\dot r^2+\frac12mr^2\dot\phi^2+V(r)$$

Con $L=mr^2\dot\phi$, la parte angular solo depende de $r$: $\frac12mr^2\dot\phi^2=\dfrac{L^2}{2mr^2}$. Se junta con $V(r)$:

$$V_{\mathrm{ef}}(r)=-\frac{V_0}r+\frac{V_1}{r^2}+\frac{L^2}{2mr^2}$$

**Órbita circular.** En ella $r$ es constante, y la fuerza radial efectiva $-V_{\mathrm{ef}}'(r_0)$ es cero. Se deriva con $(r^{-1})'=-r^{-2}$ y $(r^{-2})'=-2r^{-3}$:

$$\frac{V_0}{r_0^2}-\frac{2V_1}{r_0^3}-\frac{L^2}{mr_0^3}=0$$

**Radio.** Se multiplica por $r_0^3$:

$$V_0r_0-2V_1-\frac{L^2}m=0$$

$$r_0=\frac1{V_0}\left(\frac{L^2}m+2V_1\right)$$

**Comprobación.** Con $V_1=0$ queda $r_0=\dfrac{L^2}{mV_0}$, el radio de la órbita circular en el problema de Kepler, con $V_0=GMm$.

**Error común.** Perder el factor 2 que sale de derivar $V_1/r^2$. El término de $L^2$ también lo tiene, pero ahí se cancela con el $\frac12$.
