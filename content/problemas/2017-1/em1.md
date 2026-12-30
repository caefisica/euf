---
title: Dos aros con carga opuesta
topics: [electrostatica]
---

# pt

Dois aros circulares finos encontram-se no plano $xy$ de um sistema de coordenadas, ambos com centro na origem. Um aro tem raio $b$ e uma densidade linear de carga elétrica $-\lambda<0$ e o outro tem raio $2b$ e uma densidade linear de carga elétrica $2\lambda>0$.

(a) Calcule o potencial eletrostático $V(z)$ no ponto $P=(0,0,z)$.

(b) Calcule o vetor campo elétrico $\mathbf E(z)$ no ponto $P=(0,0,z)$.

(c) Escreva a equação da segunda lei de Newton para uma partícula de carga $q>0$ e massa $m$, restrita a se mover ao longo do eixo $z$ e sujeita ao campo elétrico do item (b). Além da força elétrica, nenhuma outra força atua sobre a partícula.

(d) Calcule a frequência de pequenas oscilações para a partícula do item (c) na vizinhança de $z=0$. Dica: linearize a força em torno de $z=0$.

# es

Dos aros circulares finos están en el plano $xy$ de un sistema de coordenadas, ambos con centro en el origen. Un aro tiene radio $b$ y densidad lineal de carga eléctrica $-\lambda<0$, y el otro tiene radio $2b$ y densidad lineal de carga eléctrica $2\lambda>0$.

(a) Calcula el potencial electrostático $V(z)$ en el punto $P=(0,0,z)$.

(b) Calcula el vector campo eléctrico $\mathbf E(z)$ en el punto $P=(0,0,z)$.

(c) Escribe la segunda ley de Newton para una partícula de carga $q>0$ y masa $m$, obligada a moverse a lo largo del eje $z$ y sometida al campo eléctrico de (b). Aparte de la fuerza eléctrica, ninguna otra fuerza actúa sobre la partícula.

(d) Calcula la frecuencia de las oscilaciones pequeñas de la partícula de (c) cerca de $z=0$. Pista: linealiza la fuerza alrededor de $z=0$.

# pistas

(a) Todos los puntos de un aro están a la misma distancia de $P$. Calcula la carga de cada aro y suma los dos potenciales.

(b) Por simetría, el campo en el eje solo tiene componente $z$: $E_z=-dV/dz$.

(c) $m\ddot z=qE_z$.

(d) Para $z\ll b$, ignora $z^2$ frente a $b^2$ dentro de los paréntesis.

# resultados

(a) $V=\dfrac{\lambda b}{2\varepsilon_0}\,\allowbreak\bigg(\dfrac4{\sqrt{z^2+4b^2}}\allowbreak-\dfrac1{\sqrt{z^2+b^2}}\bigg)$

(b) $\mathbf E=\dfrac{\lambda b}{2\varepsilon_0}\,z\,G(z)\,\hat{\mathbf z}$, con

$G(z)=\dfrac4{(z^2+4b^2)^{3/2}}\allowbreak-\dfrac1{(z^2+b^2)^{3/2}}$

(c) $m\ddot z=\dfrac{q\lambda b}{2\varepsilon_0}\,z\,G(z)$, con la $G(z)$ de (b)

(d) $\omega=\dfrac1{2b}\sqrt{\dfrac{q\lambda}{\varepsilon_0m}}$, es decir, $f=\dfrac\omega{2\pi}$

# solución

(a) **Un aro.** Un aro de radio $R$ y carga $Q$ tiene todos sus puntos a la distancia $\sqrt{z^2+R^2}$ de $P$:

$$V=\frac1{4\pi\varepsilon_0}\frac Q{\sqrt{z^2+R^2}}$$

**Cargas.** En cada aro, densidad por longitud:

$$Q_1=-\lambda(2\pi b)=-2\pi\lambda b$$

$$Q_2=2\lambda(2\pi\cdot2b)=8\pi\lambda b$$

**Suma.**

$$V(z)=\frac{\lambda b}{2\varepsilon_0}\left(\frac4{\sqrt{z^2+4b^2}}-\frac1{\sqrt{z^2+b^2}}\right)$$

(b) Por simetría, las componentes perpendiculares al eje se cancelan y $E_z=-dV/dz$. Cada término se deriva con

$$\frac d{dz}\frac1{\sqrt{z^2+R^2}}=-\frac z{(z^2+R^2)^{3/2}}$$

El resultado es

$$\mathbf E=\frac{\lambda b}{2\varepsilon_0}\,z\,G(z)\,\hat{\mathbf z}$$

donde

$$G(z)=\frac4{(z^2+4b^2)^{3/2}}-\frac1{(z^2+b^2)^{3/2}}$$

(c) La única fuerza es $qE_z$:

$$m\ddot z=\frac{q\lambda b}{2\varepsilon_0}\,z\,G(z)$$

(d) **Fuerza cerca del origen.** Con $z\ll b$, basta con $G(0)$:

$$G(0)=\frac4{8b^3}-\frac1{b^3}=-\frac1{2b^3}$$

**Ecuación linealizada.**

$$m\ddot z=-\frac{q\lambda}{4\varepsilon_0b^2}z$$

La fuerza apunta hacia el origen: es un oscilador armónico con $m\omega^2=q\lambda/(4\varepsilon_0b^2)$.

**Frecuencia.**

$$\omega=\frac1{2b}\sqrt{\frac{q\lambda}{\varepsilon_0m}},\qquad f=\frac\omega{2\pi}$$

El aro negativo tiene menos carga, pero está más cerca y domina junto al origen. Por eso atrae a la carga positiva hacia $z=0$.
