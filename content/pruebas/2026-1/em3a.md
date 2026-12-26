---
title: Flujo por un casquete esférico de 45 grados
topics: [electrostatica]
paper: true
---
# pt
Uma carga puntiforme $Q$ está fixa na origem de um sistema de coordenadas. Considere uma superfície esférica de raio $R$, também centrada na origem. Qual é o fluxo de campo elétrico, $\Phi_E$, que atravessa a porção da superfície esférica que corresponde, em coordenadas esféricas $(r,\theta,\varphi)$, à região angular definida por $\alpha\le\theta\le\beta$ e $0\le\varphi\le2\pi$, onde $\alpha=0$ e $\beta=\pi/4$?

- [x] $\Phi_E=\dfrac Q{2\varepsilon_0}\left(1-\dfrac{\sqrt2}2\right)$
- [ ] $\Phi_E=\dfrac Q{2\varepsilon_0}$
- [ ] $\Phi_E=\dfrac Q{4\varepsilon_0}(1-\sqrt2)$
- [ ] $\Phi_E=\dfrac Q{4\pi\varepsilon_0}$
- [ ] $\Phi_E=\dfrac Q{4\pi\varepsilon_0}\left(1-\dfrac{\sqrt3}2\right)$

# es
Una carga puntual $Q$ está fija en el origen de un sistema de coordenadas. Considera una superficie esférica de radio $R$, también centrada en el origen. ¿Cuál es el flujo de campo eléctrico, $\Phi_E$, que atraviesa la porción de la superficie esférica que corresponde, en coordenadas esféricas $(r,\theta,\varphi)$, a la región angular definida por $\alpha\le\theta\le\beta$ y $0\le\varphi\le2\pi$, donde $\alpha=0$ y $\beta=\pi/4$?

# pistas
1. El campo es radial y tiene el mismo módulo en toda la esfera. ¿Qué queda por calcular?
2. El elemento de área sobre la esfera es $R^2\sen\theta\,\dd\theta\,\dd\varphi$.
3. Con $E=\dfrac Q{4\pi\varepsilon_0R^2}$, el radio se cancela. Falta integrar $\sen\theta$ entre los dos ángulos.

# solución
El campo es perpendicular a la esfera y tiene módulo constante sobre ella, así que el flujo es

$$\Phi_E=\frac Q{4\pi\varepsilon_0R^2}\int_0^{2\pi}\dd\varphi\int_0^{\beta}R^2\sen\theta\,\dd\theta$$

El radio se cancela. La integral en $\varphi$ da $2\pi$ y la integral en $\theta$ da $1-\cos\beta$:

$$\Phi_E=\frac Q{2\varepsilon_0}(1-\cos\beta)$$

Con $\beta=\pi/4$, $\cos\beta=\dfrac{\sqrt2}2$:

$$\Phi_E=\frac Q{2\varepsilon_0}\left(1-\frac{\sqrt2}2\right)$$

**Comprobación.** Con $\beta=\pi$ la fórmula da $Q/\varepsilon_0$, el flujo total que exige la ley de Gauss. Para el casquete pedido sale cerca del $15\%$ de ese total.

**Error común.** Responder $\dfrac Q{2\varepsilon_0}$. Ese es el flujo por media esfera, con $\beta=\pi/2$.
