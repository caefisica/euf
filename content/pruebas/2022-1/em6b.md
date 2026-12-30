---
title: Componente y del campo de un elemento de corriente
topics: [magnetostatica]
paper: true
---
# pt
Um elemento de corrente elétrica $I\,\dd\ell$ está localizado na origem de um sistema de coordenadas. A corrente está na direção do eixo $x$ positivo.

Qual é a componente $y$ do campo magnético produzido por esse elemento de corrente no ponto $(x,y,z)$?

- [x] $-\dfrac{\mu_0Iz\,\dd\ell}{4\pi(x^2+y^2+z^2)^{3/2}}$
- [ ] $\dfrac{\mu_0Iz\,\dd\ell}{4\pi(x^2+y^2+z^2)^{3/2}}$
- [ ] $-\dfrac{\mu_0Iy\,\dd\ell}{4\pi(x^2+y^2+z^2)^{3/2}}$
- [ ] $\dfrac{\mu_0Ix\,\dd\ell}{4\pi(x^2+y^2+z^2)^{3/2}}$
- [ ] $0$

# es
Un elemento de corriente eléctrica $I\,\dd\ell$ está en el origen de un sistema de coordenadas. La corriente va en la dirección del eje $x$ positivo.

¿Cuál es la componente $y$ del campo magnético que produce ese elemento de corriente en el punto $(x,y,z)$?

# pistas
1. Usa la ley de Biot-Savart: $\dd\mathbf B=\dfrac{\mu_0I}{4\pi}\,\dfrac{\dd\boldsymbol\ell\times\mathbf r}{r^3}$.
2. El vector $\mathbf r$ va del elemento de corriente al punto donde se mide el campo. Aquí es $(x,y,z)$.
3. Calcula el producto vectorial de $\hat{\mathbf x}$ con cada término de $\mathbf r$ y quédate con lo que apunta en $\hat{\mathbf y}$.

# errores

1. Invierte el orden del producto vectorial. En la ley de Biot-Savart va $\dd\boldsymbol\ell\times\mathbf r$, no $\mathbf r\times\dd\boldsymbol\ell$.
2. La coordenada $y$ aparece en la componente $z$ del campo, y con signo positivo: $\hat{\mathbf x}\times\mathbf r=-z\,\hat{\mathbf y}+y\,\hat{\mathbf z}$.
3. La coordenada $x$ no aparece en $\hat{\mathbf x}\times\mathbf r$, porque es paralela a la corriente. La componente $y$ es $-z$.
4. La componente que siempre es nula es la $x$, paralela a la corriente. La $y$ solo se anula donde $z=0$.

# solución
La ley de Biot-Savart da el campo de un elemento de corriente:

$$\dd\mathbf B=\frac{\mu_0I}{4\pi}\,\frac{\dd\boldsymbol\ell\times\mathbf r}{r^3}$$

Aquí $\mathbf r$ va del elemento al punto donde se mide el campo. El elemento está en el origen, así que

$$\mathbf r=x\,\hat{\mathbf x}+y\,\hat{\mathbf y}+z\,\hat{\mathbf z},\quad r=(x^2+y^2+z^2)^{1/2}$$

La corriente va en la dirección $+x$, y entonces $\dd\boldsymbol\ell=\dd\ell\,\hat{\mathbf x}$.

**Producto vectorial.** Se multiplica $\hat{\mathbf x}$ por cada término de $\mathbf r$:

$$\hat{\mathbf x}\times\mathbf r=x\,(\hat{\mathbf x}\times\hat{\mathbf x})+y\,(\hat{\mathbf x}\times\hat{\mathbf y})\allowbreak+z\,(\hat{\mathbf x}\times\hat{\mathbf z})$$

Un vector por sí mismo da cero. Los otros dos productos salen del orden cíclico $x\to y\to z\to x$: en ese orden el signo es positivo y en el orden contrario es negativo:

$$\hat{\mathbf x}\times\hat{\mathbf y}=\hat{\mathbf z},\quad\hat{\mathbf x}\times\hat{\mathbf z}=-\hat{\mathbf y}$$

Al reemplazar,

$$\hat{\mathbf x}\times\mathbf r=-z\,\hat{\mathbf y}+y\,\hat{\mathbf z}$$

**La componente pedida.** El término en $\hat{\mathbf y}$ es $-z$. Con $r^3=(x^2+y^2+z^2)^{3/2}$,

$$\dd B_y=-\frac{\mu_0Iz\,\dd\ell}{4\pi(x^2+y^2+z^2)^{3/2}}$$

**Comprobación.** Con el pulgar derecho en $+x$, los dedos giran de $+y$ hacia $+z$. Sobre el eje $z$ positivo apuntan hacia $-y$, como dice el signo.

**Error común.** Invertir el orden del producto, $\mathbf r\times\dd\boldsymbol\ell$, cambia el signo. El término con $y$ es la componente $z$ del campo.
