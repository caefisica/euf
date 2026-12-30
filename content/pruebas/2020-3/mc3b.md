---
title: Alcance horizontal de un bloque con una bala
topics: [newton, muchas-particulas]
paper: true
---
# en
![A bullet of mass m and speed v_m flies horizontally towards a block of mass M, which rests on top of a pole of height h.](mc3-bala.svg)

A bullet of mass $m$ and speed $v_m$ is fired at a block of mass $M$ which is initially at rest at the top of a pole of height $h$, as shown in the figure. The bullet embeds itself in the block, which, due to the impact, falls to the ground. If the acceleration of gravity is $g$ and neglecting any kind of friction or resistance, calculate the horizontal distance traveled by the bullet + block system by the time it hits the ground.

- [x] $x=\left(\dfrac{mv_m}{M+m}\right)\sqrt{\dfrac{2h}{g}}$
- [ ] $x=\left(\dfrac{Mv_m}{M+m}\right)\sqrt{\dfrac{2h}{g}}$
- [ ] $x=\left(\dfrac{mv_m}{M+m}\right)\sqrt{\dfrac{h}{g}}$
- [ ] $x=\left(\dfrac{mv_m}{M+m}\right)\sqrt{\dfrac{h}{2g}}$
- [ ] $x=\left(\dfrac{mv_m}{M}\right)\sqrt{\dfrac{2h}{g}}$

# es
![Una bala de masa m y rapidez v_m vuela en horizontal hacia un bloque de masa M, que está en reposo sobre un poste de altura h.](mc3-bala.svg)

Se dispara una bala de masa $m$ y rapidez $v_m$ contra un bloque de masa $M$, inicialmente en reposo en lo alto de un poste de altura $h$, como muestra la figura. La bala se incrusta en el bloque y, por el impacto, el bloque cae al suelo. La aceleración de la gravedad es $g$. Sin tener en cuenta ninguna fricción ni resistencia, calcula la distancia horizontal que recorre el sistema bala + bloque hasta llegar al suelo.

# pistas
1. Halla primero la velocidad con la que sale el conjunto después del choque.
2. La velocidad horizontal no cambia durante la caída.
3. El tiempo de caída depende solo de $h$ y $g$: $h=\frac12gt^2$.

# errores
1. Tiene $M$ en lugar de $m$ en el momento inicial. Antes del choque, solo se mueve la bala.
2. Al tiempo de caída le falta el factor 2: de $h=\frac12gt^2$ sale $t=\sqrt{2h/g}$.
3. Tiene el 2 en el denominador. De $h=\frac12gt^2$, el 2 pasa multiplicando a $h$.
4. Divide solo entre $M$. Después del choque se mueven el bloque y la bala, con masa $M+m$.

# solución
El choque fija la velocidad horizontal, que no cambia durante la caída. La altura fija el tiempo.

**Choque.** Se conserva el momento lineal y los dos cuerpos salen juntos:

$$mv_m=(M+m)V\quad\Rightarrow\quad V=\frac{mv_m}{M+m}$$

**Tiempo de caída.** La velocidad inicial es horizontal, así que en vertical parte del reposo:

$$h=\tfrac12gt^2\quad\Rightarrow\quad t=\sqrt{\frac{2h}{g}}$$

**Distancia.**

$$x=Vt=\left(\frac{mv_m}{M+m}\right)\sqrt{\frac{2h}{g}}$$

**Comprobación.** Si el bloque es muy pesado, $M\gg m$, casi no se mueve y $x\to0$. Si $M\to0$, queda $v_m\sqrt{2h/g}$, el alcance de la bala sola.
