---
title: Campo de una línea de carga junto a un plano a tierra
topics: [electrostatica]
paper: true
---
# en
A grounded ($V=0$) infinitely large plane conductor lies on the $xy$ plane of a coordinate system. Parallel to the $x$ axis and at a distance $d$ from the conductor in the $z>0$ region, there is an infinitely long linear distribution of charge of uniform density $\lambda$.

The $z$-component of the electric field above the conductor ($z=0^+$) is:

- [x] $-\dfrac{\lambda d}{\pi\epsilon_0(d^2+y^2)}$
- [ ] $-\dfrac{\lambda y}{\pi\epsilon_0(d^2+y^2)}$
- [ ] $-\dfrac{\lambda x}{2\epsilon_0d^2}$
- [ ] $-\dfrac{\lambda y}{2\epsilon_0d^2}$
- [ ] $-\dfrac{\lambda(x^2+y^2)^{1/2}}{2\epsilon_0d^2}$

# es
Un conductor plano infinito conectado a tierra ($V=0$) está sobre el plano $xy$. Paralela al eje $x$, a una distancia $d$ del conductor y en la región $z>0$, hay una línea infinita de carga con densidad uniforme $\lambda$.

La componente $z$ del campo eléctrico justo encima del conductor ($z=0^+$) es:

# pistas
1. Reemplaza el conductor por una línea imagen de densidad $-\lambda$ en $z=-d$.
2. El campo de una línea infinita a distancia $s$ es $\lambda/(2\pi\epsilon_0s)$.
3. Sobre el plano, las dos líneas aportan lo mismo a $E_z$.

# errores
1. Proyecta sobre $y$ en lugar de $z$. Justo debajo de la línea, en $y=0$, el campo es máximo, no cero.
2. Depende de $x$, pero la línea es infinita en esa dirección y el campo no puede cambiar con $x$.
3. Crece al alejarse de la línea y cambia de signo con $y$. El campo tiene que decaer y ser igual en $y$ y en $-y$.
4. Depende de $x$ y crece con la distancia, cuando el campo debe decaer.

# solución
El conductor a tierra se reemplaza por una línea imagen, y sumamos el campo de las dos líneas sobre el plano.

**Imagen.** La línea real, $\lambda$, está en $y=0$, $z=d$. La imagen, $-\lambda$, está en $y=0$, $z=-d$. Todo punto del plano está a la misma distancia de las dos, así que ahí $V=0$, como pide el enunciado.

**Campo de cada línea.** En el punto $(y,\,z=0^+)$, la distancia a cada línea es $s=\sqrt{d^2+y^2}$. Cada una produce un campo de módulo $\lambda/(2\pi\epsilon_0s)$.

- La línea real apunta desde ella hacia el punto. Su componente $z$ es $-\dfrac{\lambda}{2\pi\epsilon_0s}\cdot\dfrac ds$.
- La imagen, de signo contrario, apunta desde el punto hacia ella. Su componente $z$ es la misma.

Las componentes $y$ son opuestas y se cancelan.

**Suma.**

$$E_z=-2\cdot\frac{\lambda d}{2\pi\epsilon_0s^2}=-\frac{\lambda d}{\pi\epsilon_0(d^2+y^2)}$$

**Comprobación.** Justo debajo de la línea, $y=0$, da $-\lambda/(\pi\epsilon_0d)$: el doble del campo de una sola línea a distancia $d$. Lejos decae como $1/y^2$, más rápido que el de una línea sola, porque la línea y su imagen se compensan.
