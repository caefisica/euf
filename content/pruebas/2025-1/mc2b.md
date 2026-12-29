---
title: Del gráfico de la fuerza al momento lineal, con signo opuesto
topics: [newton]
paper: false
---
# pt
Uma partícula confinada a se mover em uma dimensão está sob a ação de uma força resultante $F$ que varia no tempo conforme indicado no gráfico. Assinale abaixo a alternativa que melhor representa o seu momento $P$ como função do tempo, dado que inicialmente a partícula se encontrava em repouso.

```plot
alt: F contra t. F parte de zero, é negativa na primeira metade do tempo e positiva, com amplitude maior, na segunda. Termina em zero.
x: "*t*"
y: "*F*"
xs: [0, 20]
ys: [-3, 4]
xstep: 1
ystep: 1
yticks: {0: "0"}
hlines: [0]
size: [340, 180]
curves: [{smooth: true, points: [[0, 0], [2.5, -0.95], [5, -1.3], [7.5, -0.95], [10, 0], [12.5, 2.1], [15, 3.2], [17.5, 2.1], [20, 0]]}]
```

- [x] ```plot
  alt: P parte de zero, diminui até um extremo negativo na metade do tempo e termina positivo, com derivada zero.
  x: "*t*"
  y: "*P*"
  xs: [0, 20]
  ys: [-3, 4]
  xstep: 1
  ystep: 1
  yticks: {0: "0"}
  hlines: [0]
  size: [250, 150]
  curves: [{smooth: true, points: [[0, 0], [2.5, -0.75], [5, -1.5], [7.5, -2.15], [10, -2.4], [12.5, -1.85], [15, -0.55], [17.5, 1.1], [18.75, 1.7], [20, 1.9]]}]
  ```
- [ ] ```plot
  alt: P tem a mesma forma que o gráfico de F.
  x: "*t*"
  y: "*P*"
  xs: [0, 20]
  ys: [-3, 4]
  xstep: 1
  ystep: 1
  yticks: {0: "0"}
  hlines: [0]
  size: [250, 150]
  curves: [{smooth: true, points: [[0, 0], [2.5, -0.95], [5, -1.3], [7.5, -0.95], [10, 0], [12.5, 2.1], [15, 3.2], [17.5, 2.1], [20, 0]]}]
  ```
- [ ] ```plot
  alt: P parte de um valor negativo, passa por um extremo positivo na metade do tempo e termina negativo.
  x: "*t*"
  y: "*P*"
  xs: [0, 20]
  ys: [-3, 4]
  xstep: 1
  ystep: 1
  yticks: {0: "0"}
  hlines: [0]
  size: [250, 150]
  curves: [{smooth: true, points: [[0, -2], [2.5, -1.1], [5, -0.1], [7.5, 1.3], [10, 1.9], [12.5, 1.3], [15, 0.0], [17.5, -1.4], [20, -2.9]]}]
  ```
- [ ] ```plot
  alt: P parte de um valor negativo e cresce sempre, passando por zero na metade do tempo.
  x: "*t*"
  y: "*P*"
  xs: [0, 20]
  ys: [-3, 4]
  xstep: 1
  ystep: 1
  yticks: {0: "0"}
  hlines: [0]
  size: [250, 150]
  curves: [{smooth: true, points: [[0, -2], [5, -1], [10, 0], [15, 1.15], [20, 2.9]]}]
  ```
- [ ] ```plot
  alt: P parte de zero, diminui até um extremo negativo na metade do tempo e volta a zero.
  x: "*t*"
  y: "*P*"
  xs: [0, 20]
  ys: [-3, 4]
  xstep: 1
  ystep: 1
  yticks: {0: "0"}
  hlines: [0]
  size: [250, 150]
  curves: [{smooth: true, points: [[0, 0], [2.5, -0.75], [5, -1.5], [7.5, -2.15], [10, -2.4], [12.5, -1.95], [15, -1.1], [17.5, -0.3], [18.75, -0.08], [20, 0]]}]
  ```

# es
Una partícula confinada a moverse en una dimensión está sometida a una fuerza resultante $F$ que varía en el tiempo como indica el gráfico. Marca la alternativa que mejor representa su momento lineal $P$ en función del tiempo, si la partícula estaba inicialmente en reposo.

```plot
alt: F en función de t. F parte de cero, es negativa en la primera mitad del tiempo y positiva, con mayor amplitud, en la segunda. Termina en cero.
x: "*t*"
y: "*F*"
xs: [0, 20]
ys: [-3, 4]
xstep: 1
ystep: 1
yticks: {0: "0"}
hlines: [0]
size: [340, 180]
curves: [{smooth: true, points: [[0, 0], [2.5, -0.95], [5, -1.3], [7.5, -0.95], [10, 0], [12.5, 2.1], [15, 3.2], [17.5, 2.1], [20, 0]]}]
```

# pistas
1. $F=\dfrac{\dd P}{\dd t}$. El gráfico de $F$ te da la pendiente de $P$, y el área bajo $F$ te da el cambio de $P$.
2. En la primera mitad del tiempo $F<0$ y $P$ disminuye. ¿Qué le pasa a $P$ justo cuando $F$ cruza el cero?
3. Compara las áreas: la de la segunda mitad, que es positiva, es mayor que la de la primera.

# errores

1. Copia la forma de $F$. La fuerza es la pendiente de $P$, no su valor.
2. No empieza en cero, y la partícula estaba en reposo. Además, sube en la primera mitad, donde $F$ es negativa.
3. No empieza en cero, y la partícula estaba en reposo. Además, sube todo el tiempo, aunque $F$ es negativa en la primera mitad.
4. Volvería a cero solo si las dos áreas bajo $F$ fueran iguales. La positiva es mayor, así que $P$ termina positivo.

# solución
La segunda ley de Newton dice que la fuerza resultante es la derivada del momento lineal:

$$F=\frac{\dd P}{\dd t}$$

Se integra desde $t=0$. La partícula parte del reposo, así que $P(0)=0$:

$$P(t)=\int_0^tF\,\dd t'$$

La primera ecuación dice que $F$ es la **pendiente** del gráfico de $P$. La segunda dice que $P$ es el **área** acumulada bajo el gráfico de $F$, con signo. De ahí se leen cuatro condiciones:

- $P(0)=0$ y al principio $P$ **disminuye**, porque $F<0$ en la primera mitad.
- $P$ tiene un **mínimo** en la mitad del tiempo, donde $F=0$.
- Después $F>0$ y $P$ aumenta. El área positiva es mayor que la negativa, así que $P$ termina **por encima de cero**.
- Al final $F=0$, y la curva termina con **pendiente cero**.

Solo un gráfico cumple las cuatro condiciones. El que vuelve a cero al final necesitaría áreas iguales, y el que copia la forma de $F$ confunde $P$ con su derivada.
