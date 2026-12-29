---
title: Un resorte que se ablanda y luego se vuelve rígido
topics: [newton]
paper: false
---
# pt
A figura (a) ilustra a força $F$ necessária para causar uma deformação $\Delta x$ em uma “mola” nada convencional. Faz-se então um experimento em que se aplica uma força $F$ variável no tempo ($t$) sobre essa mola, como ilustra a figura (b). (Os eixos verticais de ambas figuras estão na mesma escala.) Qual dos gráficos abaixo melhor ilustra a deformação da mola como função do tempo?

(a)

```plot
alt: "F em função de Δx: cresce quase em reta até um máximo de 2,9 divisões, desce até um mínimo de 1,2 divisões e depois sobe quase na vertical."
x: "Δ*x*"
y: "*F*"
xs: [0, 10]
ys: [0, 4.5]
ystep: 1
grid: true
size: [340, 180]
curves: [{smooth: true, points: [[0, 0], [1.17, 0.66], [2.32, 1.26], [3.47, 1.83], [4.61, 2.38], [5.38, 2.68], [6.14, 2.89], [6.53, 2.91], [6.91, 2.87], [7.29, 2.72], [7.67, 2.48], [8.06, 2.08], [8.44, 1.55], [8.65, 1.22], [8.76, 1.17], [8.85, 1.45], [8.9, 2], [8.94, 2.9], [8.97, 4.5]]}]
```

(b)

```plot
alt: "F em função de t: parte de zero, cresce até um máximo de cerca de 4,3 divisões e volta a zero, de forma simétrica."
x: "*t*"
y: "*F*"
xs: [0, 10]
ys: [0, 4.5]
ystep: 1
grid: true
size: [340, 180]
curves: [{smooth: true, points: [[0, 0], [0.94, 1.5], [1.39, 2.18], [1.84, 2.82], [2.28, 3.32], [2.73, 3.71], [3.18, 3.98], [3.63, 4.16], [4.07, 4.26], [4.52, 4.29], [4.97, 4.26], [5.42, 4.16], [5.87, 3.99], [6.31, 3.72], [6.76, 3.34], [7.21, 2.81], [7.66, 2.16], [8.1, 1.48], [9.03, 0]]}]
```

- [x] ```plot
  alt: "Δx cresce em reta até um valor grande e salta um pouco para cima. Segue quase constante, salta para baixo e vai a zero."
  x: "*t*"
  y: "Δ*x*"
  xs: [0, 11]
  ys: [0, 4.5]
  size: [250, 150]
  curves: [{points: [[0, 0], [2.23, 2.8]]}, {dashed: true, points: [[2.23, 2.8], [2.23, 3.91]]}, {smooth: true, points: [[2.23, 3.91], [2.9, 4], [3.52, 4.07], [4.15, 4.13], [4.78, 4.17], [5.41, 4.17], [6.03, 4.15], [6.66, 4.07], [7.29, 3.98], [7.92, 3.88], [8.54, 3.76], [9.2, 3.64]]}, {dashed: true, points: [[9.2, 3.64], [9.2, 1.67]]}, {points: [[9.2, 1.67], [10.04, 0]]}]
  ```
- [ ] ```plot
  alt: "Δx cresce em reta até um valor médio e salta para cima. Segue quase constante, cai bastante, salta para baixo até um valor pequeno e volta devagar a zero."
  x: "*t*"
  y: "Δ*x*"
  xs: [0, 11]
  ys: [0, 4.5]
  size: [250, 150]
  curves: [{points: [[0, 0], [1.67, 2.8]]}, {dashed: true, points: [[1.67, 2.8], [1.67, 3.93]]}, {smooth: true, points: [[1.67, 3.93], [2.31, 4], [2.91, 4.05], [3.52, 4.07], [4.12, 4.07], [4.72, 4], [5.33, 3.88], [5.93, 3.65], [6.53, 3.3], [7.14, 2.83], [7.74, 2.29], [8.36, 1.7]]}, {dashed: true, points: [[8.36, 1.7], [8.36, 0.56]]}, {points: [[8.36, 0.56], [10.02, 0]]}]
  ```
- [ ] ```plot
  alt: "Δx cresce em reta até um valor pequeno, dá um salto grande para cima, continua crescendo até um máximo, diminui pouco, dá um salto grande para baixo e vai a zero."
  x: "*t*"
  y: "Δ*x*"
  xs: [0, 11]
  ys: [0, 4.5]
  size: [250, 150]
  curves: [{points: [[0, 0], [1.68, 1.12]]}, {dashed: true, points: [[1.68, 1.12], [1.68, 2.8]]}, {smooth: true, points: [[1.68, 2.8], [2.31, 3.13], [2.92, 3.45], [3.52, 3.73], [4.13, 3.96], [4.73, 4.1], [5.34, 4.15], [5.94, 4.14], [6.55, 4.08], [7.16, 3.95], [7.76, 3.8], [8.38, 3.64]]}, {dashed: true, points: [[8.38, 3.64], [8.38, 1.67]]}, {points: [[8.38, 1.67], [10.04, 0]]}]
  ```
- [ ] ```plot
  alt: "Curva contínua: Δx cresce cada vez mais devagar até um máximo tardio, cai de forma brusca e termina devagar em zero."
  x: "*t*"
  y: "Δ*x*"
  xs: [0, 11]
  ys: [0, 4.5]
  size: [250, 150]
  curves: [{smooth: true, points: [[0, 0], [0.48, 0.72], [0.91, 1.27], [1.35, 1.78], [1.78, 2.22], [2.21, 2.55], [3.08, 3.02], [3.94, 3.39], [4.81, 3.66], [5.67, 3.84], [6.11, 3.88], [6.54, 3.84], [6.97, 3.66], [7.4, 3.1], [7.84, 1.89], [8.05, 1.32], [8.27, 0.98], [8.7, 0.65], [9.13, 0.41], [9.57, 0.21], [10.04, 0]]}]
  ```
- [ ] ```plot
  alt: "Curva contínua: Δx cresce devagar, sobe de forma brusca até um máximo adiantado e diminui cada vez mais depressa até zero."
  x: "*t*"
  y: "Δ*x*"
  xs: [0, 11]
  ys: [0, 4.5]
  size: [250, 150]
  curves: [{smooth: true, points: [[0, 0], [0.48, 0.21], [0.92, 0.41], [1.35, 0.63], [1.78, 0.97], [2, 1.35], [2.22, 1.9], [2.43, 2.7], [2.65, 3.21], [3.08, 3.68], [3.52, 3.83], [3.95, 3.86], [4.82, 3.74], [5.69, 3.52], [6.55, 3.2], [7.42, 2.78], [8.29, 2.18], [9.16, 1.25], [10.05, 0]]}]
  ```

# es
La figura (a) muestra la fuerza $F$ necesaria para causar una deformación $\Delta x$ en un “resorte” nada convencional. Luego se hace un experimento en que se aplica sobre ese resorte una fuerza $F$ que varía con el tiempo ($t$), como muestra la figura (b). (Los ejes verticales de las dos figuras están en la misma escala.) ¿Cuál de los gráficos de abajo ilustra mejor la deformación del resorte en función del tiempo?

(a)

```plot
alt: "F en función de Δx: crece casi en línea recta hasta un máximo de 2,9 divisiones, baja hasta un mínimo de 1,2 divisiones y luego sube casi en vertical."
x: "Δ*x*"
y: "*F*"
xs: [0, 10]
ys: [0, 4.5]
ystep: 1
grid: true
size: [340, 180]
curves: [{smooth: true, points: [[0, 0], [1.17, 0.66], [2.32, 1.26], [3.47, 1.83], [4.61, 2.38], [5.38, 2.68], [6.14, 2.89], [6.53, 2.91], [6.91, 2.87], [7.29, 2.72], [7.67, 2.48], [8.06, 2.08], [8.44, 1.55], [8.65, 1.22], [8.76, 1.17], [8.85, 1.45], [8.9, 2], [8.94, 2.9], [8.97, 4.5]]}]
```

(b)

```plot
alt: "F en función de t: parte de cero, crece hasta un máximo de unas 4,3 divisiones y vuelve a cero, de forma simétrica."
x: "*t*"
y: "*F*"
xs: [0, 10]
ys: [0, 4.5]
ystep: 1
grid: true
size: [340, 180]
curves: [{smooth: true, points: [[0, 0], [0.94, 1.5], [1.39, 2.18], [1.84, 2.82], [2.28, 3.32], [2.73, 3.71], [3.18, 3.98], [3.63, 4.16], [4.07, 4.26], [4.52, 4.29], [4.97, 4.26], [5.42, 4.16], [5.87, 3.99], [6.31, 3.72], [6.76, 3.34], [7.21, 2.81], [7.66, 2.16], [8.1, 1.48], [9.03, 0]]}]
```

# pistas
1. Lo que se controla es la fuerza. En cada instante lee $F$ en la figura (b) y busca en la figura (a) qué deformación le corresponde.
2. La curva (a) tiene un máximo. Cuando $F$ lo supera, ya no hay ninguna deformación cercana que sirva: el resorte tiene que saltar a la otra rama.
3. Al bajar la fuerza, el resorte se queda en la rama de la derecha hasta el mínimo de (a). ¿Cuánto cambia $\Delta x$ a lo largo de esa rama casi vertical?

# errores

1. Al bajar la fuerza, $\Delta x$ disminuye demasiado. Después del mínimo, la curva (a) es casi vertical, así que $\Delta x$ apenas cambia hasta el salto. Además, los dos saltos ocurren a la misma fuerza.
2. El primer salto es demasiado grande. En (a) el resorte ya se deformó mucho cuando llega al máximo. Además, los dos saltos ocurren a la misma fuerza, y el de bajada debe ocurrir a una fuerza menor.
3. Es una curva continua. Entre el máximo y el mínimo de (a) la pendiente es negativa: con la fuerza impuesta ese tramo es inestable y el resorte lo salta.
4. Es una curva continua, sin los dos saltos. El resorte no puede quedarse en el tramo de (a) con pendiente negativa.

# solución
Sigue la fuerza de la figura (b) sobre la curva de la figura (a).

1. **Primera rama.** $F$ crece y $\Delta x$ crece casi en proporción, hasta el máximo de (a), en unas $2{,}9$ divisiones.
2. **Salto hacia arriba.** $F$ sigue creciendo. La única deformación que equilibra esa fuerza está en la rama casi vertical, y $\Delta x$ salta un poco hacia la derecha.
3. **Rama rígida.** Allí un cambio grande de $F$ casi no cambia la deformación: $\Delta x$ queda **casi constante**, aunque $F$ suba a $4{,}3$ divisiones y vuelva a bajar.
4. **Salto hacia abajo.** El resorte deja esa rama recién en el mínimo de (a), en unas $1{,}2$ divisiones. $\Delta x$ salta a la primera rama y vuelve a cero con $F$.

La gráfica correcta tiene los dos saltos y una meseta casi plana entre ellos.

**Comprobación.** El salto de subida ocurre con $F\approx2{,}9$ y el de bajada con $F\approx1{,}2$. Como (b) es simétrica, el segundo salto tiene que estar **más cerca del final** que el primero del comienzo. Las otras dos gráficas con saltos los ponen a la misma distancia de los extremos.

**Error común.** Dibujar una curva continua. Entre el máximo y el mínimo de (a) la pendiente es negativa. Con la fuerza impuesta, ese tramo es inestable y el resorte no se queda en él.
