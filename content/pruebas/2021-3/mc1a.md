---
title: Velocidades de una piedra lanzada a 45°
topics: [newton]
paper: false
---
# pt
Uma pedra é arremessada, a partir do solo, na direção horizontal $x>0$. O ângulo de lançamento é de $45^\circ$ com o eixo horizontal $x$. O eixo $y$ aponta verticalmente para cima. Se desprezarmos a resistência do ar, quais das curvas de velocidade como função do tempo mostradas abaixo melhor representam $v_x(t)$ versus $t$ e $v_y(t)$ versus $t$, respectivamente?

![Quatro curvas em função do tempo t. I: parábola que parte de zero, sobe até um máximo e volta a zero. II: reta horizontal de valor positivo. III: reta que parte de um valor positivo, desce, cruza zero e fica negativa. IV: reta que parte de zero e cresce.](mc1a-curvas.svg)

- [x] II e III
- [ ] IV e I
- [ ] II e IV
- [ ] II e I
- [ ] IV e III

# es
Se lanza una piedra desde el suelo en la dirección horizontal $x>0$. El ángulo de lanzamiento es de $45^\circ$ con el eje horizontal $x$. El eje $y$ apunta verticalmente hacia arriba. Si despreciamos la resistencia del aire, ¿cuáles de las curvas de velocidad en función del tiempo de abajo representan mejor $v_x(t)$ versus $t$ y $v_y(t)$ versus $t$, respectivamente?

![Cuatro curvas en función del tiempo t. I: parábola que parte de cero, sube hasta un máximo y vuelve a cero. II: recta horizontal de valor positivo. III: recta que parte de un valor positivo, baja, cruza el cero y se vuelve negativa. IV: recta que parte de cero y crece.](mc1a-curvas.svg)

- [x] II y III
- [ ] IV y I
- [ ] II y IV
- [ ] II y I
- [ ] IV y III

# pistas
1. Las curvas son de velocidad, no de posición. Mira qué aceleración hay en cada eje.
2. La pendiente de cada curva es la aceleración en ese eje: $a_x=0$ y $a_y=-g$.
3. ¿Qué signo tiene $v_y$ al salir del suelo, y cuál al volver a caer?

# errores

1. Tiene dos errores: $v_x$ no crece, porque nada empuja la piedra en $x$, y la curva I es la altura $y(t)$, no $v_y$.
2. La curva IV parte de cero y crece. $v_y$ parte de un valor positivo y disminuye, porque la gravedad apunta hacia abajo.
3. La curva I es la altura $y(t)$. La velocidad vertical es su pendiente: positiva al subir, cero en la cima y negativa al bajar.
4. La curva de $v_y$ es correcta, pero $v_x$ no crece. Sin resistencia del aire no hay fuerza en $x$, y $v_x$ es constante.

# solución
Sin aire, la única fuerza sobre la piedra es su peso, que apunta hacia abajo, en $-y$. La segunda ley de Newton se escribe en cada eje por separado.

**Eje $x$.** No hay fuerza horizontal, así que no hay aceleración:

$$ma_x=0\quad\Rightarrow\quad a_x=0$$

La velocidad horizontal conserva su valor inicial. Con rapidez de lanzamiento $v_0$ y ángulo de $45^\circ$,

$$v_x(t)=v_0\cos45^\circ$$

Es un valor constante y positivo, porque la piedra sale hacia $x>0$. Su gráfico es una recta horizontal por encima del eje: la curva II.

**Eje $y$.** La fuerza es $-mg$:

$$ma_y=-mg\quad\Rightarrow\quad a_y=-g$$

La aceleración es constante, y la velocidad cambia en $-g$ por cada unidad de tiempo:

$$v_y(t)=v_0\sen45^\circ-gt$$

Es una recta con pendiente negativa $-g$. Empieza en un valor positivo, porque la piedra sale hacia arriba. Cruza el cero en $t=v_0\sen45^\circ/g$, el punto más alto, y sigue negativa mientras la piedra cae: la curva III.

La respuesta es II para $v_x$ y III para $v_y$.

**Comprobación.** La altura es $y=v_0\sen45^\circ\,t-\frac12gt^2$ y vuelve a cero en $t=2v_0\sen45^\circ/g$. En ese instante

$$v_y=v_0\sen45^\circ-2v_0\sen45^\circ=-v_0\sen45^\circ$$

Es el valor inicial con el signo cambiado, como en los extremos de la curva III.

**Error común.** Elegir la curva I para $v_y$. Esa parábola es la altura $y(t)$. La velocidad vertical es su pendiente: positiva al subir, cero en la cima y negativa al bajar.
