---
title: Anillo cargado y carga que cae hacia él
topics: [electrostatica]
---

# pt

Um anel fino de raio $R$ e carga total $Q>0$ uniformemente distribuída ao longo de sua circunferência está fixo no plano $xy$ de um sistema de coordenadas e tem seu centro na origem $O$. Seja $P$ um ponto com coordenadas $(0,0,z)$ (ver figura abaixo).

![Um anel de raio R no plano xy, com centro em O. Um elemento dQ do anel está à distância r do ponto P, que fica no eixo z, e produz em P um campo dE.](em1-anel.svg)

(a) Somando as contribuições de todos os elementos de carga do anel, encontre módulo, direção e sentido do campo elétrico $\vec E(z)$ no ponto $P$.

(b) Proceda analogamente ao item (a) e calcule o potencial elétrico $V(z)$ no ponto $P$.

(c) Uma partícula pontual de carga $-q<0$ e massa $m$ parte do repouso de um ponto com coordenadas $(0,0,z_0)$, muito distante da origem (ou seja, $z_0\gg R$) e viaja ao longo do eixo $z$. Qual é a sua velocidade quando ela passa pelo centro do anel? Considere desprezíveis os efeitos da radiação eletromagnética emitida pela partícula no seu trajeto em direção ao centro do anel.

# es

Un anillo fino de radio $R$ y carga total $Q>0$, distribuida de manera uniforme a lo largo de su circunferencia, está fijo en el plano $xy$ de un sistema de coordenadas y tiene su centro en el origen $O$. Sea $P$ un punto de coordenadas $(0,0,z)$ (ver la figura).

![Un anillo de radio R en el plano xy, con centro en O. Un elemento dQ del anillo está a una distancia r del punto P, que está en el eje z, y produce en P un campo dE.](em1-anel.svg)

(a) Suma las contribuciones de todos los elementos de carga del anillo y halla el módulo, la dirección y el sentido del campo eléctrico $\vec E(z)$ en el punto $P$.

(b) Procede como en (a) y calcula el potencial eléctrico $V(z)$ en el punto $P$.

(c) Una partícula puntual de carga $-q<0$ y masa $m$ parte del reposo desde un punto de coordenadas $(0,0,z_0)$, muy lejos del origen (es decir, $z_0\gg R$), y viaja a lo largo del eje $z$. ¿Cuál es su velocidad cuando pasa por el centro del anillo? Desprecia los efectos de la radiación electromagnética que emite la partícula en su camino hacia el centro del anillo.

# pistas

(a) Compara el campo de $dQ$ con el del elemento opuesto del anillo. ¿Qué componente se cancela?

(b) El potencial es un escalar, y todos los elementos están a la misma distancia de $P$.

(c) Usa la conservación de la energía. ¿Cuánto vale el potencial muy lejos del anillo?

# resultados

(a) $\vec E=\dfrac{Qz}{4\pi\varepsilon_0(R^2+z^2)^{3/2}}\,\hat z$

Va a lo largo del eje $z$ y se aleja del anillo en los dos lados.

(b) $V=\dfrac Q{4\pi\varepsilon_0\sqrt{R^2+z^2}}$, con $V=0$ en el infinito

(c) $v=\sqrt{\dfrac{qQ}{2\pi\varepsilon_0mR}}$

# solución

(a) Todo elemento $dQ$ está a la misma distancia de $P$, $r=\sqrt{R^2+z^2}$, y produce allí un campo de módulo:

$$dE=\frac{dQ}{4\pi\varepsilon_0r^2}$$

**Dirección.** El elemento opuesto del anillo produce un campo con la misma componente en $z$ y con la componente perpendicular contraria. Al sumar todo el anillo, solo queda la componente $z$.

Si $\theta$ es el ángulo entre $d\vec E$ y el eje, $\cos\theta=z/r$:

$$dE_z=\frac{dQ}{4\pi\varepsilon_0r^2}\cdot\frac zr$$

**Suma.** Ni $z$ ni $r$ cambian al recorrer el anillo, así que solo se suma la carga, $\int dQ=Q$:

$$\vec E=\frac{Qz}{4\pi\varepsilon_0(R^2+z^2)^{3/2}}\,\hat z$$

Con $Q>0$, apunta hacia $+\hat z$ si $z>0$ y hacia $-\hat z$ si $z<0$: siempre se aleja del anillo.

**Comprobación.** En el centro, $z=0$, el campo es cero por simetría. Muy lejos, $z\gg R$, queda $Q/(4\pi\varepsilon_0z^2)$, el de una carga puntual.

(b) Con el cero en el infinito, cada elemento aporta:

$$dV=\frac{dQ}{4\pi\varepsilon_0r}$$

La distancia $r$ es la misma para todos:

$$V(z)=\frac Q{4\pi\varepsilon_0\sqrt{R^2+z^2}}$$

**Comprobación.** Al derivar, $-dV/dz$ da el campo de (a).

(c) Solo actúa la fuerza eléctrica, que es conservativa. La energía potencial de la partícula es $U=-qV$.

**Al inicio** está en reposo. Como $z_0\gg R$, el potencial $V(z_0)\approx Q/(4\pi\varepsilon_0z_0)$ es muy pequeño frente a $V(0)$, y lo tomamos como cero. La energía total es entonces cero.

**En el centro**, $V(0)=Q/(4\pi\varepsilon_0R)$:

$$0=\frac12mv^2-\frac{qQ}{4\pi\varepsilon_0R}$$

$$v=\sqrt{\frac{qQ}{2\pi\varepsilon_0mR}}$$

La partícula viene desde $z_0>0$, así que esa velocidad apunta hacia $-\hat z$.
