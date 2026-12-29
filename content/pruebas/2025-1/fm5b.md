---
title: Un viaje de 20 años en el reloj de la nave
topics: [relatividad]
paper: true
---
# pt
O planeta B se encontra a uma distância de 10 anos-luz da Terra. Se uma espaçonave demora 20 anos em seu próprio referencial para ir da Terra ao planeta B com velocidade constante, qual a velocidade da espaçonave em relação à Terra?

- [x] $\dfrac{c\sqrt5}{5}$
- [ ] $\dfrac c2$
- [ ] $\dfrac{c\sqrt5}{2}$
- [ ] $0{,}6c$
- [ ] $0{,}8c$

# es
El planeta B se encuentra a una distancia de 10 años luz de la Tierra. Si una nave espacial tarda 20 años en su propio sistema de referencia para ir de la Tierra al planeta B con velocidad constante, ¿cuál es la velocidad de la nave respecto de la Tierra?

# pistas
1. Los 20 años son tiempo propio: los mide un reloj que viaja con la nave. La distancia está medida desde la Tierra.
2. En la Tierra el viaje dura $\gamma\tau$, así que $d=v\gamma\tau$.

# errores

1. Divide la distancia medida desde la Tierra entre el tiempo de la nave. Son de sistemas distintos.
2. Es $1{,}12c$, mayor que la velocidad de la luz.
3. A esa velocidad el viaje dura $16{,}7$ años en la Tierra y $13{,}3$ en la nave, menos de 20.
4. A esa velocidad el viaje dura $12{,}5$ años en la Tierra y $7{,}5$ en la nave, menos de 20.

# solución
Sea $\tau=20$ años el tiempo en la nave y $d=10$ años luz la distancia en el sistema de la Tierra. La salida y la llegada ocurren en el mismo lugar de la nave, así que $\tau$ es el tiempo propio del viaje. Desde la Tierra el viaje dura más, por la dilatación del tiempo:

$$t=\gamma\tau,\qquad \gamma=\frac1{\sqrt{1-\beta^2}},\qquad \beta=\frac vc$$

**La ecuación.** En el sistema de la Tierra, la distancia es velocidad por tiempo:

$$d=vt=\beta c\,\gamma\tau$$

Dividimos entre $c\tau$. En 20 años la luz recorre $c\tau=20$ años luz:

$$\gamma\beta=\frac{d}{c\tau}=\frac12$$

**La velocidad.** Elevamos al cuadrado, con $\gamma^2=1/(1-\beta^2)$:

$$\frac{\beta^2}{1-\beta^2}=\frac14\quad\Rightarrow\quad 4\beta^2=1-\beta^2$$

$$\beta^2=\frac15\quad\Rightarrow\quad v=\frac{c\sqrt5}{5}\approx0{,}45\,c$$

**Comprobación.** Desde la Tierra el viaje dura $d/v\approx22$ años, más que los 20 de la nave.

**Error común.** Dividir 10 años luz entre 20 años da $c/2$, pero mezcla la distancia de un sistema con el tiempo de otro.
