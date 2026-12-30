---
title: Fuerza entre las dos mitades de una esfera cargada
topics: [electrostatica]
---

# pt

Considere uma esfera sólida, uniformemente carregada, de carga $Q$ e raio $R$.

(a) Determine o vetor campo elétrico $\vec E$ em um ponto à distância $r$ do centro da esfera, nos casos $r>R$ e $r\leq R$.

(b) Obtenha a força $d\vec F$ sobre um elemento de volume $dV$ da esfera, localizado na posição $\vec r$.

(c) Determine agora, por integração, a força total $\vec F$ que age sobre o hemisfério superior da esfera.

# es

Considera una esfera sólida, uniformemente cargada, de carga $Q$ y radio $R$.

(a) Determina el vector campo eléctrico $\vec E$ en un punto a una distancia $r$ del centro de la esfera, en los casos $r>R$ y $r\leq R$.

(b) Obtén la fuerza $d\vec F$ sobre un elemento de volumen $dV$ de la esfera, ubicado en la posición $\vec r$.

(c) Determina ahora, por integración, la fuerza total $\vec F$ que actúa sobre el hemisferio superior de la esfera.

# pistas

(a) Aplica la ley de Gauss a una esfera de radio $r$. Dentro solo cuenta la carga encerrada.

(b) $d\vec F=\vec E\,dq$, con $dq=\rho\,dV$.

(c) Por simetría solo queda la componente $z$. Integra $dF\cos\theta$ con $\theta$ entre 0 y $\pi/2$.

# resultados

(a) $\vec E$ es radial:

- $r>R$: $\vec E=\dfrac Q{4\pi\epsilon_0r^2}\,\hat r$
- $r\leq R$: $\vec E=\dfrac{Q\,r}{4\pi\epsilon_0R^3}\,\hat r$

(b) $d\vec F=\dfrac{3Q^2}{16\pi^2\epsilon_0R^6}\,\vec r\,dV$

(c) $\vec F=\dfrac{3Q^2}{64\pi\epsilon_0R^2}\,\hat z$, hacia fuera de la esfera

# solución

(a) **Ley de Gauss.** Por simetría, $\vec E=E(r)\,\hat r$. En una esfera de radio $r$:

$$E\cdot4\pi r^2=\frac{q_{enc}}{\epsilon_0}$$

**Fuera, $r>R$.** Encierra toda la carga:

$$\vec E=\frac Q{4\pi\epsilon_0r^2}\,\hat r$$

**Dentro, $r\leq R$.** La carga encerrada es proporcional al volumen, $q_{enc}=Qr^3/R^3$:

$$\vec E=\frac{Q\,r}{4\pi\epsilon_0R^3}\,\hat r$$

Las dos expresiones coinciden en $r=R$.

(b) **Carga del elemento.**

$$dq=\rho\,dV=\frac{3Q}{4\pi R^3}\,dV$$

**Fuerza.** El elemento está dentro de la esfera:

$$d\vec F=\vec E\,dq=\frac{Q\,\vec r}{4\pi\epsilon_0R^3}\cdot\frac{3Q}{4\pi R^3}\,dV$$

$$d\vec F=\frac{3Q^2}{16\pi^2\epsilon_0R^6}\,\vec r\,dV$$

(c) **Simetría.** Las componentes $x$ e $y$ se cancelan al girar alrededor de $z$. Queda $dF_z$, con $z=r\cos\theta$:

$$F_z=\frac{3Q^2}{16\pi^2\epsilon_0R^6}\int r\cos\theta\,dV$$

**Integral.** Con $dV=r^2\sin\theta\,dr\,d\theta\,d\varphi$ en el hemisferio superior:

$$\int r\cos\theta\,dV\allowbreak=2\pi\int_0^Rr^3dr\int_0^{\pi/2}\cos\theta\sin\theta\,d\theta$$

$$\int r\cos\theta\,dV=2\pi\cdot\frac{R^4}4\cdot\frac12=\frac{\pi R^4}4$$

**Fuerza total.**

$$\vec F=\frac{3Q^2}{16\pi^2\epsilon_0R^6}\cdot\frac{\pi R^4}4\,\hat z=\frac{3Q^2}{64\pi\epsilon_0R^2}\,\hat z$$

El campo de (a) incluye el del propio hemisferio, pero las fuerzas entre sus partes se cancelan por pares. El resultado es la repulsión del hemisferio inferior.
