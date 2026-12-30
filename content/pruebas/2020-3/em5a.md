---
title: Franjas en una placa fotográfica inclinada
topics: [ondas]
paper: false
---
# en
In the experiment sketched in the figure below a photographic plate is placed above a mirror making a small angle $\alpha$ with it. Monochromatic light of wavelength $\lambda$ is shone perpendicular to the mirror. The emulsion in the plate is practically transparent to the incident light. However, after the plate is developed, a pattern of black (strong sensibilization/maximal light intensity) and white (weak sensibilization/minimal light intensity) stripes appears.

![A horizontal mirror and a plate that rises from its left end at a small angle alpha. Light falls vertically on them. The distance d n is measured along the plate from the point where it meets the mirror.](em5a-placa.svg)

Let $d_n$ be the position of the $n$th black stripe (measured from the point where the plate and the mirror meet). Then,

- [x] $d_{n+1}-d_n=\dfrac{\lambda}{2\sin\alpha}$
- [ ] $d_{n+1}-d_n=\dfrac{\lambda}{4\sin\alpha}$
- [ ] $d_{n+1}-d_n=\dfrac{\lambda}{8\sin\alpha}$
- [ ] $d_{n+1}-d_n=\dfrac{\lambda}{\sqrt2\sin\alpha}$
- [ ] $d_{n+1}-d_n=\dfrac{\lambda}{\sqrt8\sin\alpha}$

# es
En el experimento de la figura, una placa fotográfica se coloca sobre un espejo, con el que forma un ángulo pequeño $\alpha$. Se ilumina con luz monocromática de longitud de onda $\lambda$, perpendicular al espejo. La emulsión de la placa es casi transparente a la luz incidente. Sin embargo, al revelar la placa aparece un patrón de franjas negras (intensidad de luz máxima) y blancas (intensidad de luz mínima).

![Un espejo horizontal y una placa que sube desde su extremo izquierdo con un ángulo pequeño alfa. La luz cae en vertical sobre ambos. La distancia d n se mide a lo largo de la placa desde el punto donde toca el espejo.](em5a-placa.svg)

Sea $d_n$ la posición de la $n$-ésima franja negra, medida desde el punto donde se juntan la placa y el espejo. Entonces:

# pistas
1. La luz que baja y la que se refleja en el espejo se superponen. ¿Qué tipo de onda forman?
2. ¿Qué distancia vertical hay entre dos máximos seguidos de una onda estacionaria?
3. Pasa de altura a distancia sobre la placa con el seno de $\alpha$.

# errores
1. $\lambda/4$ es la distancia entre un máximo y el mínimo vecino. Entre dos máximos seguidos hay $\lambda/2$.
2. $\lambda/8$ no corresponde a ninguna distancia entre máximos y mínimos de la onda estacionaria.
3. La raíz de 2 no aparece aquí. La separación vertical entre máximos es $\lambda/2$, no $\lambda/\sqrt2$.
4. $\lambda/\sqrt8$ no es la separación vertical entre máximos, que es $\lambda/2$.

# solución
La luz incidente y la reflejada viajan en sentidos opuestos y forman una onda estacionaria. La placa la corta en diagonal y registra sus máximos.

**Onda estacionaria.** Sea $z$ la altura sobre el espejo. En un espejo conductor el campo eléctrico se anula en $z=0$, y

$$E(z,t)=2E_0\sin(kz)\cos(\omega t),\quad k=\frac{2\pi}{\lambda}$$

La intensidad es proporcional a $\sin^2(kz)$. Es máxima cuando

$$kz_n=\left(n-\tfrac12\right)\pi\quad\Rightarrow\quad z_n=\left(n-\tfrac12\right)\frac\lambda2$$

Dos máximos seguidos están separados en altura por

$$z_{n+1}-z_n=\frac\lambda2$$

**Sobre la placa.** Un punto a distancia $d$ del vértice está a altura $z=d\sin\alpha$. Por lo tanto,

$$(d_{n+1}-d_n)\sin\alpha=\frac\lambda2\quad\Rightarrow\quad d_{n+1}-d_n=\frac{\lambda}{2\sin\alpha}$$

**Por qué sirve un ángulo pequeño.** Con $\lambda=500$ nm y $\alpha=10^{-3}$ rad, la separación es 0,25 mm. La inclinación amplía una distancia de media longitud de onda hasta que se puede ver.
