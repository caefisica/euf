---
title: Un viaje de 20 años en el reloj de la nave
topics: [relatividad]
paper: true
---
# pt
O planeta B se encontra a uma distância de 20 anos-luz da Terra. Se uma espaçonave demora 20 anos em seu próprio referencial para ir da Terra ao planeta B com velocidade constante, qual a velocidade da espaçonave em relação à Terra?

- [x] $\dfrac{c\sqrt2}{2}$
- [ ] $c$
- [ ] $\dfrac{c\sqrt2}{5}$
- [ ] $0{,}6c$
- [ ] $0{,}8c$

# es
El planeta B se encuentra a una distancia de 20 años luz de la Tierra. Si una nave espacial tarda 20 años en su propio sistema de referencia para ir de la Tierra al planeta B con velocidad constante, ¿cuál es la velocidad de la nave respecto de la Tierra?

# pistas
1. Los 20 años son tiempo propio: los mide un reloj que viaja con la nave. La distancia está medida desde la Tierra.
2. En la Tierra el viaje dura $\gamma\tau$, así que $d=v\gamma\tau$.

# errores

1. Divide la distancia medida desde la Tierra entre el tiempo de la nave. Son de sistemas distintos, y además la nave no puede llegar a $c$.
2. Es $0{,}28c$, demasiado lento. A esa velocidad el viaje dura unos 68 años en la nave.
3. A esa velocidad el viaje dura $33{,}3$ años en la Tierra y $26{,}7$ en la nave, más de 20.
4. A esa velocidad el viaje dura 25 años en la Tierra y 15 en la nave, menos de 20.

# solución
Sea $\tau=20$ años el tiempo en la nave y $d=20$ años luz la distancia en el sistema de la Tierra. La salida y la llegada ocurren en el mismo lugar de la nave, así que $\tau$ es el tiempo propio del viaje. Desde la Tierra el viaje dura más, por la dilatación del tiempo:

$$t=\gamma\tau,\qquad \gamma=\frac1{\sqrt{1-\beta^2}},\qquad \beta=\frac vc$$

**La ecuación.** En el sistema de la Tierra, la distancia es velocidad por tiempo:

$$d=vt=\beta c\,\gamma\tau$$

Dividimos entre $c\tau$. En 20 años la luz recorre $c\tau=20$ años luz:

$$\gamma\beta=\frac{d}{c\tau}=1$$

**La velocidad.** Elevamos al cuadrado, con $\gamma^2=1/(1-\beta^2)$:

$$\frac{\beta^2}{1-\beta^2}=1\quad\Rightarrow\quad \beta^2=1-\beta^2$$

$$\beta^2=\frac12\quad\Rightarrow\quad v=\frac{c\sqrt2}{2}\approx0{,}71\,c$$

**Comprobación.** Desde la Tierra el viaje dura $d/v\approx28$ años, más que los 20 de la nave.

**Error común.** Dividir 20 años luz entre 20 años da $c$, pero mezcla la distancia de un sistema con el tiempo de otro.
