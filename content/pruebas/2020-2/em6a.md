---
title: Línea de carga frente a un plano conductor
topics: [electrostatica]
paper: false
---
# pt
Uma linha muito longa com densidade linear de carga uniforme $\lambda$ encontra-se posicionada paralelamente a um plano infinito condutor aterrado ($V=0$). A distância da linha até o plano é $d$.

O módulo da força entre o plano e a linha de carga, por unidade de comprimento da linha, é:

- [x] $\dfrac{\lambda^2}{4\pi\epsilon_0d}$
- [ ] $\dfrac{\lambda^2}{4\pi\epsilon_0d^2}$
- [ ] $\dfrac{\lambda^2}{2\pi\epsilon_0d}$
- [ ] $\dfrac{\lambda}{4\pi\epsilon_0d^2}$
- [ ] $\dfrac{\lambda^2}{2\pi\epsilon_0d^2}$

# es
Una línea muy larga con densidad lineal de carga uniforme $\lambda$ está colocada en paralelo a un plano infinito conductor conectado a tierra ($V=0$). La distancia de la línea al plano es $d$.

El módulo de la fuerza entre el plano y la línea de carga, por unidad de longitud de la línea, es:

# pistas
1. Usa el método de las imágenes: cambia el plano por una línea de carga que deje $V=0$ en el mismo lugar.
2. El campo de una línea infinita a distancia $s$ sale de la ley de Gauss: $E=\dfrac{\lambda}{2\pi\epsilon_0s}$.
3. Cuidado con la distancia entre la línea y su imagen.

# errores

1. Va con $\frac1{d^2}$, como entre cargas puntuales. El campo de una línea va con $\frac1d$, y así salen unidades de fuerza por longitud.
2. Usa la distancia al plano, $d$. La línea imagen está a $2d$, y la fuerza es la mitad.
3. Le falta un $\lambda$: la fuerza por unidad de longitud es $\lambda E$, y $E$ ya lleva otro. Además, el campo de una línea va con $\frac1d$.
4. Va con $\frac1{d^2}$, como entre cargas puntuales. El campo de una línea va con $\frac1d$, y la línea imagen está a $2d$.

# solución
**La línea imagen.** El conductor está a tierra y su superficie tiene $V=0$. Se reemplaza el plano por una línea imagen con densidad $-\lambda$, al otro lado y a la misma distancia $d$. Cualquier punto del plano está a la misma distancia de las dos líneas, y sus potenciales se cancelan ahí. La imagen cumple la condición del plano, así que da el mismo campo en la región de la línea real.

**El campo de la imagen.** Por la ley de Gauss, una línea infinita con densidad $\lambda$ crea a una distancia $s$ un campo

$$E=\frac\lambda{2\pi\epsilon_0s}$$

La línea real está a $s=2d$ de su imagen:

$$E=\frac\lambda{2\pi\epsilon_0(2d)}=\frac\lambda{4\pi\epsilon_0d}$$

**La fuerza.** Un tramo de longitud $\ell$ tiene carga $\lambda\ell$, y la fuerza sobre él es $F=\lambda\ell E$. Por unidad de longitud:

$$\frac F\ell=\lambda E=\frac{\lambda^2}{4\pi\epsilon_0d}$$

La fuerza es de atracción, porque la imagen tiene el signo contrario.

**Comprobación.** Las unidades de $\lambda E$ son $(\mathrm{C/m})(\mathrm{N/C})=\mathrm{N/m}$. A las formas con $\lambda^2/d^2$ les sobra una longitud en el denominador.

**Error común.** Usar la distancia $d$ al plano en lugar de $2d$. El resultado sale el doble, $\dfrac{\lambda^2}{2\pi\epsilon_0d}$, que está entre las opciones.
