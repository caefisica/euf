---
title: Balanza mientras alguien levanta unas pesas
topics: [muchas-particulas, newton]
paper: false
---
# pt
Uma pessoa carregando uma barra com pesos encontra-se sobre os pratos de uma balança de precisão, como ilustrado na figura (a). No instante $t_0$, a pessoa inicia o levantamento do peso terminando de erguê-lo no instante $t_1$, como ilustra a figura (b). Qual das alternativas abaixo melhor representa a magnitude da força normal $N$ entre a pessoa e a balança, em função do tempo $t$?

![(a) A pessoa sobre a balança segura a barra embaixo, na altura do quadril. (b) A pessoa segura a barra acima da cabeça.](mc3a-pesas.svg)

- [x] ```plot
  alt: "A normal é constante, sobe e volta logo depois de t0, e desce e volta logo antes de t1."
  x: "*t*"
  y: "*N*"
  xs: [0, 10]
  ys: [0, 10]
  size: [250, 150]
  xticks: {2: "*t*_0", 7: "*t*_1"}
  vlines: [2, 7]
  hlines: [5]
  curves: [{points: [[0, 5], [2.0, 5.0], [2.087, 5.47], [2.175, 6.6], [2.263, 7.73], [2.35, 8.2], [2.438, 7.73], [2.525, 6.6], [2.613, 5.47], [2.7, 5.0], [6.3, 5.0], [6.388, 4.53], [6.475, 3.4], [6.562, 2.27], [6.65, 1.8], [6.737, 2.27], [6.825, 3.4], [6.912, 4.53], [7.0, 5.0], [9.7, 5]]}]
  ```
- [ ] ```plot
  alt: "A normal é constante, desce e volta logo depois de t0, e sobe e volta logo antes de t1."
  x: "*t*"
  y: "*N*"
  xs: [0, 10]
  ys: [0, 10]
  size: [250, 150]
  xticks: {2: "*t*_0", 7: "*t*_1"}
  vlines: [2, 7]
  hlines: [5]
  curves: [{points: [[0, 5], [2.0, 5.0], [2.087, 4.53], [2.175, 3.4], [2.263, 2.27], [2.35, 1.8], [2.438, 2.27], [2.525, 3.4], [2.613, 4.53], [2.7, 5.0], [6.3, 5.0], [6.388, 5.47], [6.475, 6.6], [6.562, 7.73], [6.65, 8.2], [6.737, 7.73], [6.825, 6.6], [6.912, 5.47], [7.0, 5.0], [9.7, 5]]}]
  ```
- [ ] ```plot
  alt: "A normal é constante o tempo todo."
  x: "*t*"
  y: "*N*"
  xs: [0, 10]
  ys: [0, 10]
  size: [250, 150]
  xticks: {2: "*t*_0", 7: "*t*_1"}
  vlines: [2, 7]
  hlines: [5]
  curves: [{points: [[0, 5], [9.7, 5]]}]
  ```
- [ ] ```plot
  alt: "A normal fica abaixo do valor inicial, constante, entre t0 e t1."
  x: "*t*"
  y: "*N*"
  xs: [0, 10]
  ys: [0, 10]
  size: [250, 150]
  xticks: {2: "*t*_0", 7: "*t*_1"}
  vlines: [2, 7]
  hlines: [5]
  curves: [{points: [[0, 5], [2.0, 5.0], [2.14, 4.76], [2.28, 4.14], [2.42, 3.36], [2.56, 2.74], [2.7, 2.5], [6.3, 2.5], [6.44, 2.74], [6.58, 3.36], [6.72, 4.14], [6.86, 4.76], [7.0, 5.0], [9.7, 5]]}]
  ```
- [ ] ```plot
  alt: "A normal fica acima do valor inicial, constante, entre t0 e t1."
  x: "*t*"
  y: "*N*"
  xs: [0, 10]
  ys: [0, 10]
  size: [250, 150]
  xticks: {2: "*t*_0", 7: "*t*_1"}
  vlines: [2, 7]
  hlines: [5]
  curves: [{points: [[0, 5], [2.0, 5.0], [2.14, 5.24], [2.28, 5.86], [2.42, 6.64], [2.56, 7.26], [2.7, 7.5], [6.3, 7.5], [6.44, 7.26], [6.58, 6.64], [6.72, 5.86], [6.86, 5.24], [7.0, 5.0], [9.7, 5]]}]
  ```

# es
Una persona que sostiene una barra con pesas está sobre el plato de una balanza de precisión, como muestra la figura (a). En el instante $t_0$, la persona empieza a levantar las pesas y termina de hacerlo en el instante $t_1$, como muestra la figura (b). ¿Cuál de las alternativas representa mejor la magnitud de la fuerza normal $N$ entre la persona y la balanza en función del tiempo $t$?

![(a) La persona sobre la balanza sostiene la barra abajo, a la altura de la cadera. (b) La persona sostiene la barra por encima de la cabeza.](mc3a-pesas.svg)

# pistas
1. Toma como sistema a la persona junto con la barra. ¿Qué fuerzas externas actúan sobre él?
2. La normal difiere del peso total solo cuando la barra acelera.
3. Al inicio la barra gana velocidad y al final la pierde. ¿Hacia dónde apunta la aceleración en cada caso?

# errores

1. Es el caso contrario, el de bajar las pesas: primero aceleran hacia abajo y luego frenan.
2. Supone que las pesas nunca aceleran. Parten del reposo y terminan en reposo, así que tienen que acelerar y frenar.
3. Con la normal siempre por debajo del peso, las pesas acelerarían hacia abajo todo el tiempo. No podrían subir.
4. Con la normal siempre por encima del peso, las pesas llegarían a $t_1$ con velocidad hacia arriba. Falta el tramo en que frenan.

# solución
Sobre el sistema formado por la persona y la barra actúan dos fuerzas externas: el peso total $W$ hacia abajo y la normal $N$ hacia arriba. La fuerza de los brazos sobre la barra es interna y no cuenta. La segunda ley de Newton para el sistema es

$$N-W=\frac{\dd p}{\dd t}$$

donde $p$ es el momento lineal vertical del sistema, positivo hacia arriba. La persona casi no se mueve, así que $p$ es casi todo de la barra: $p\approx m_bv_b$, con su masa $m_b$ y su velocidad $v_b$. Entonces

$$N\approx W+m_b\,a_b$$

El peso $W$ no cambia. La normal sigue a la aceleración $a_b$ de la barra:

- **Cerca de $t_0$** la barra pasa del reposo a subir. Acelera hacia arriba, y $N>W$.
- **En el medio** la barra sube con velocidad casi constante, y $N=W$.
- **Cerca de $t_1$** la barra frena hasta detenerse. Acelera hacia abajo, y $N< W$.

El gráfico tiene un pico hacia arriba después de $t_0$ y otro hacia abajo antes de $t_1$.

**Comprobación.** El sistema está en reposo antes de $t_0$ y después de $t_1$. Por eso el impulso total es cero:

$$\int_{t_0}^{t_1}(N-W)\,\dd t=0$$

El área por encima de $W$ tiene que ser igual al área por debajo. Una normal siempre mayor o siempre menor que $W$ no lo cumple.

**Error común.** Pensar que la normal cambia durante todo el movimiento. Lo que cambia la normal es la aceleración, no la velocidad.
