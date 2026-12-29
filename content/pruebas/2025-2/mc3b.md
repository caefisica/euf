---
title: Un resorte que cede de golpe
topics: [newton]
paper: false
---
# pt
A figura (a) ilustra a força $F$ necessária para causar uma deformação $\Delta x$ em uma “mola” nada convencional. Faz-se então um experimento em que se aplica uma força $F$ variável no tempo ($t$) sobre essa mola, como ilustra a figura (b). (Os eixos verticais de ambas figuras estão na mesma escala.) Qual dos gráficos abaixo melhor ilustra a deformação da mola como função do tempo?

(a)

```plot
alt: "F em função de Δx: sobe quase na vertical até um máximo de 3 divisões com Δx pequeno, desce até um mínimo de 1 divisão e depois cresce quase em reta."
x: "Δ*x*"
y: "*F*"
xs: [0, 10]
ys: [0, 4.5]
ystep: 1
grid: true
size: [340, 180]
curves: [{smooth: true, points: [[0, 0], [0.08, 0.65], [0.17, 1.33], [0.25, 1.95], [0.33, 2.5], [0.41, 2.88], [0.5, 3.05], [0.58, 2.99], [0.69, 2.72], [0.88, 2.28], [1.15, 1.82], [1.61, 1.34], [2.07, 1.1], [2.53, 1.04], [2.99, 1.09], [3.45, 1.21], [3.91, 1.4], [4.84, 1.85], [5.76, 2.33], [7.14, 3.1], [8.52, 3.93], [9.44, 4.5]]}]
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
  alt: "Δx cresce em reta até um valor pequeno e dá um salto grande para cima. Passa por um máximo suave, diminui bastante, dá um salto menor para baixo e vai a zero."
  x: "*t*"
  y: "Δ*x*"
  xs: [0, 11]
  ys: [0, 4.5]
  size: [250, 150]
  curves: [{points: [[0, 0], [2.23, 1.39]]}, {dashed: true, points: [[2.23, 1.39], [2.23, 3.91]]}, {smooth: true, points: [[2.23, 3.91], [2.9, 4.01], [3.52, 4.07], [4.15, 4.07], [4.78, 4], [5.41, 3.85], [6.03, 3.63], [6.66, 3.33], [7.29, 2.96], [7.92, 2.55], [8.54, 2.13], [9.2, 1.68]]}, {dashed: true, points: [[9.2, 1.68], [9.2, 0.55]]}, {points: [[9.2, 0.55], [10.04, 0]]}]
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
alt: "F en función de Δx: sube casi en vertical hasta un máximo de 3 divisiones con Δx pequeño, baja hasta un mínimo de 1 división y luego crece casi en línea recta."
x: "Δ*x*"
y: "*F*"
xs: [0, 10]
ys: [0, 4.5]
ystep: 1
grid: true
size: [340, 180]
curves: [{smooth: true, points: [[0, 0], [0.08, 0.65], [0.17, 1.33], [0.25, 1.95], [0.33, 2.5], [0.41, 2.88], [0.5, 3.05], [0.58, 2.99], [0.69, 2.72], [0.88, 2.28], [1.15, 1.82], [1.61, 1.34], [2.07, 1.1], [2.53, 1.04], [2.99, 1.09], [3.45, 1.21], [3.91, 1.4], [4.84, 1.85], [5.76, 2.33], [7.14, 3.1], [8.52, 3.93], [9.44, 4.5]]}]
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
2. Al llegar al máximo de (a), el resorte ya no puede equilibrar una fuerza mayor en la primera rama. Salta a la otra rama con la misma $F$.
3. Compara el tamaño de los dos saltos: uno sale del máximo de (a) y el otro sale del mínimo.

# errores

1. El primer salto es demasiado pequeño. En (a) el máximo está a un $\Delta x$ muy pequeño, así que casi toda la deformación llega con el salto. Además, los dos saltos ocurren a la misma fuerza.
2. Al bajar la fuerza, $\Delta x$ casi no disminuye. Después del mínimo, la curva (a) tiene poca pendiente, así que $\Delta x$ baja bastante antes del segundo salto, y ese salto es el menor.
3. Es una curva continua. Entre el máximo y el mínimo de (a) la pendiente es negativa: con la fuerza impuesta ese tramo es inestable y el resorte lo salta.
4. Es una curva continua, sin los dos saltos. El resorte no puede quedarse en el tramo de (a) con pendiente negativa.

# solución
Sigue la fuerza de la figura (b) sobre la curva de la figura (a).

1. **Primera rama.** Es muy empinada: $F$ sube a unas $3$ divisiones y $\Delta x$ sigue **pequeña**.
2. **Salto hacia arriba.** Al pasar el máximo, la misma fuerza solo se equilibra en la rama de la derecha, mucho más lejos. El salto es **grande**.
3. **Rama de la derecha.** Aquí $\Delta x$ sigue a la fuerza casi en línea recta: pasa por un máximo suave y luego **disminuye bastante**.
4. **Salto hacia abajo.** El resorte recorre esa rama hasta el mínimo de (a), en $1$ división. Allí $\Delta x$ ya es menor, así que el salto a la primera rama es **más chico** que el primero.

Solo una gráfica tiene un primer salto grande desde una deformación pequeña, una bajada larga y un segundo salto menor.

**Comprobación.** Los saltos ocurren con fuerzas distintas, unas $3$ divisiones al subir y $1$ al bajar. Como (b) es simétrica, el segundo salto está **más cerca del final** que el primero del comienzo. Las otras dos gráficas con saltos los ponen a la misma distancia de los extremos.

**Error común.** Dibujar una curva continua. El tramo de (a) con pendiente negativa es inestable cuando se impone la fuerza, y el resorte no se queda en él.
