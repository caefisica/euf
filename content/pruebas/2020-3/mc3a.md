---
title: Rapidez al llegar al suelo de un bloque con una bala
topics: [newton, muchas-particulas]
paper: true
---
# en
![A bullet of mass m and speed v_m flies horizontally towards a block of mass M, which rests on top of a pole of height h.](mc3-bala.svg)

A bullet of mass $m$ and speed $v_m$ is fired at a block of mass $M$ which is initially at rest at the top of a pole of height $h$, as shown in the figure. The bullet embeds itself in the block, which, due to the impact, falls to the ground. If the acceleration of gravity is $g$ and neglecting any kind of friction or resistance, calculate the speed with which the bullet + block system hits the ground.

- [x] $v=\sqrt{\left(\dfrac{mv_m}{M+m}\right)^2+2gh}$
- [ ] $v=\sqrt{\left(\dfrac{mv_m}{M+m}\right)^2-\dfrac{gh}{2}}$
- [ ] $v=\sqrt{\left(\dfrac{mv_m}{M+m}\right)^2-gh}$
- [ ] $v=\sqrt{\dfrac{mv_m}{M+m}+2gh}$
- [ ] $v=\sqrt{\left(\dfrac{mv_m}{M+m}\right)^2-2gh}$

# es
![Una bala de masa m y rapidez v_m vuela en horizontal hacia un bloque de masa M, que está en reposo sobre un poste de altura h.](mc3-bala.svg)

Se dispara una bala de masa $m$ y rapidez $v_m$ contra un bloque de masa $M$, inicialmente en reposo en lo alto de un poste de altura $h$, como muestra la figura. La bala se incrusta en el bloque y, por el impacto, el bloque cae al suelo. La aceleración de la gravedad es $g$. Sin tener en cuenta ninguna fricción ni resistencia, calcula la rapidez con la que el sistema bala + bloque llega al suelo.

# pistas
1. Separa el problema en dos etapas: el choque y la caída.
2. En el choque se conserva el momento lineal, no la energía cinética.
3. En la caída se conserva la energía mecánica.

# errores
1. Resta en lugar de sumar. Al caer, el sistema gana rapidez. Además, el término de la caída es $2gh$.
2. Tiene el signo de una subida y le falta el factor 2 de $v^2=v_0^2+2gh$.
3. Falta el cuadrado en el primer término. Tal como está, suma una velocidad con el cuadrado de otra.
4. El signo corresponde a un cuerpo que sube una altura $h$. Este cae.

# solución
Hay dos etapas con leyes distintas: en el choque se conserva el momento lineal y en la caída, la energía mecánica.

**Choque.** La bala queda dentro del bloque, así que salen juntos con una rapidez horizontal $V$:

$$mv_m=(M+m)V\quad\Rightarrow\quad V=\frac{mv_m}{M+m}$$

**Caída.** Desde la altura $h$ hasta el suelo:

$$\tfrac12(M+m)V^2+(M+m)gh=\tfrac12(M+m)v^2$$

$$v=\sqrt{V^2+2gh}=\sqrt{\left(\frac{mv_m}{M+m}\right)^2+2gh}$$

**Comprobación.** Por componentes, la velocidad horizontal sigue siendo $V$ y la vertical llega a $\sqrt{2gh}$. El módulo de la suma da lo mismo. Con $v_m\to0$ queda $\sqrt{2gh}$, la caída libre.
