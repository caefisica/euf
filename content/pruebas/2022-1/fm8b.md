---
title: Dos rayos que un vehículo ve simultáneos, desfase en el laboratorio
topics: [relatividad]
paper: true
---
# pt
Um equipamento, fixo no laboratório, detecta quedas de dois relâmpagos. O primeiro atinge o ponto A no instante $t_A$, enquanto o segundo atinge o ponto B no instante posterior $t_B$. Outro equipamento semelhante, a bordo de um veículo que viaja com velocidade constante em relação ao laboratório, detecta as quedas dos relâmpagos simultaneamente. Admita que o referencial do laboratório seja inercial; que as posições dos pontos A e B no referencial do laboratório sejam $x_A$ e $x_B$; e que o veículo viaje ao longo da direção $x$. Sendo $v$ a velocidade do veículo em relação ao laboratório, qual a defasagem temporal entre as detecções realizadas no laboratório, ($t_B-t_A$)?

- [x] $t_B-t_A=\dfrac{v}{c^2}\,(x_B-x_A)$
- [ ] $t_B-t_A=\dfrac{\gamma}{v}\,(x_B-x_A)$
- [ ] $t_B-t_A=\left[\dfrac{(x_B-x_A)^2}{vc}\right]^{1/2}$
- [ ] $t_B-t_A=\dfrac{x_B-x_A}{\gamma v}$
- [ ] $t_B-t_A=\dfrac{x_B-x_A}{v}\left[1-\dfrac{v^2}{c^2}\right]$

# es
Un equipo fijo en el laboratorio detecta la caída de dos rayos. El primero cae en el punto A en el instante $t_A$, y el segundo cae en el punto B en un instante posterior $t_B$. Otro equipo parecido, a bordo de un vehículo que viaja con velocidad constante respecto al laboratorio, detecta las dos caídas al mismo tiempo. Considera que el sistema de referencia del laboratorio es inercial, que las posiciones de los puntos A y B en el laboratorio son $x_A$ y $x_B$, y que el vehículo viaja a lo largo de la dirección $x$. Si $v$ es la velocidad del vehículo respecto al laboratorio, ¿cuál es el desfase temporal entre las detecciones hechas en el laboratorio, ($t_B-t_A$)?

# pistas
1. Dos sucesos simultáneos en un sistema no lo son en otro si ocurren en lugares distintos.
2. Escribe la transformación de Lorentz del tiempo para la diferencia entre los dos sucesos.
3. ¿Cuánto vale $\Delta t'$ en el vehículo?

# errores

1. Parte de $\Delta x/v$, el tiempo de viaje entre los dos puntos. Con $v$ muy pequeña crece sin límite, y el desfase debe tender a cero.
2. Con $v$ muy pequeña crece sin límite. Un vehículo casi quieto debe coincidir con el laboratorio, así que el desfase debe tender a cero.
3. Es el tiempo de viaje entre los dos puntos medido en el vehículo. No tiene relación con la simultaneidad, y con $v$ muy pequeña crece sin límite.
4. Parte de $\Delta x/v$, el tiempo de viaje entre los dos puntos. Con $v$ muy pequeña crece sin límite, y el desfase debe tender a cero.

# solución
Dos sucesos simultáneos en un sistema no lo son en otro que se mueve respecto al primero, si ocurren en lugares distintos. La transformación de Lorentz dice cuánto se desfasan.

**Transformación del tiempo.** Si un suceso ocurre en $x$ y $t$ en el laboratorio, en el vehículo ocurre en el instante

$$t'=\gamma\left(t-\frac{vx}{c^2}\right)$$

Se escribe para los dos rayos y se resta. Con $\Delta t=t_B-t_A$ y $\Delta x=x_B-x_A$,

$$t'_B-t'_A=\gamma\left(\Delta t-\frac{v\,\Delta x}{c^2}\right)$$

**Condición del enunciado.** El vehículo detecta las dos caídas al mismo tiempo, así que $t'_B-t'_A=0$. El factor $\gamma$ nunca es cero, y entonces lo es el paréntesis:

$$\Delta t-\frac{v\,\Delta x}{c^2}=0\quad\Rightarrow\quad\Delta t=\frac{v\,\Delta x}{c^2}$$

**Desfase en el laboratorio.** Es justo $\Delta t$:

$$t_B-t_A=\frac{v}{c^2}\,(x_B-x_A)$$

**Comprobación.** Si $v=0$, los dos sistemas coinciden y el desfase es cero. En el límite clásico, $c\to\infty$, también es cero: el tiempo sería el mismo para todos. Las expresiones con $v$ en el denominador divergen cuando $v\to0$.

**Error común.** $\Delta x/v$, con cualquier factor $\gamma$, es del orden del tiempo que tarda el vehículo en ir de un punto al otro. No tiene relación con la simultaneidad.
