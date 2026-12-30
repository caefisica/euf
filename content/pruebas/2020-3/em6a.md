---
title: Carga inducida por una línea sobre un plano a tierra
topics: [electrostatica]
paper: true
---
# en
A grounded ($V=0$) infinitely large plane conductor lies on the $xy$ plane of a coordinate system. Parallel to the $x$ axis and at a distance $d$ from the conductor there is an infinitely long linear distribution of charge of uniform density $\lambda$.

The induced surface charge density on the conductor is:

- [x] $-\dfrac{\lambda d}{\pi(d^2+y^2)}$
- [ ] $-\dfrac{\lambda y}{\pi(d^2+y^2)}$
- [ ] $-\dfrac{\lambda x}{2d^2}$
- [ ] $-\dfrac{\lambda y}{2d^2}$
- [ ] $-\dfrac{\lambda(x^2+y^2)^{1/2}}{2d^2}$

# es
Un conductor plano infinito conectado a tierra ($V=0$) está sobre el plano $xy$. Paralela al eje $x$ y a una distancia $d$ del conductor hay una línea infinita de carga con densidad uniforme $\lambda$.

La densidad superficial de carga inducida en el conductor es:

# pistas
1. Usa el método de imágenes: una línea de densidad $-\lambda$ al otro lado del plano.
2. Junto a un conductor, $\sigma=\epsilon_0E_z$.
3. La respuesta no puede depender de $x$, y tiene que ser máxima justo debajo de la línea.

# errores
1. Usa la componente del campo a lo largo de $y$, que se anula sobre el conductor. Esta densidad daría cero justo debajo de la línea y carga total nula.
2. Depende de $x$, pero la línea es infinita en esa dirección: todos los puntos con el mismo $y$ son equivalentes.
3. Crece sin límite al alejarse de la línea y cambia de signo con $y$. La carga inducida se concentra debajo de la línea y es simétrica.
4. Depende de $x$ y crece con la distancia. La carga inducida decrece al alejarse de la línea.

# solución
El plano a tierra se reemplaza por una línea imagen, y la carga inducida sale del campo junto a la superficie.

**Imagen.** La línea $\lambda$ está en $y=0$, $z=d$. Una línea de densidad $-\lambda$ en $y=0$, $z=-d$ hace que todo punto del plano $z=0$ esté a la misma distancia de las dos, y ahí $V=0$.

**Campo sobre el plano.** Una línea produce un campo $\lambda/(2\pi\epsilon_0s)$ a distancia $s$. En el punto $(y,\,z=0)$, $s=\sqrt{y^2+d^2}$ para las dos. La línea real empuja hacia abajo y la imagen atrae hacia abajo. Sus componentes $z$ son iguales, con un factor de proyección $d/s$:

$$E_z=-2\cdot\frac{\lambda}{2\pi\epsilon_0s}\cdot\frac ds=-\frac{\lambda d}{\pi\epsilon_0(y^2+d^2)}$$

Las componentes $y$ se cancelan.

**Densidad inducida.** Junto a un conductor, $\sigma=\epsilon_0E_z$:

$$\sigma=-\frac{\lambda d}{\pi(d^2+y^2)}$$

**Comprobación.** La carga inducida por unidad de longitud debe ser $-\lambda$:

$$\int_{-\infty}^\infty\sigma\,\dd y=-\frac{\lambda d}{\pi}\cdot\frac{\pi}{d}=-\lambda$$
