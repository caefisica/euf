---
title: Razón de masas a partir del gráfico de un choque inelástico
topics: [muchas-particulas]
paper: false
---
# pt
Em um experimento realizado em um trilho de ar, dois carrinhos, A e B, de massas $m_A$ e $m_B$, respectivamente, sofrem uma colisão unidimensional. Antes da colisão, o carrinho A move-se ao longo do trilho, enquanto o carrinho B permanece em repouso na posição $x=90\un{cm}$. A colisão é perfeitamente inelástica, de modo que, após o choque, os dois carrinhos passam a se mover juntos com a mesma velocidade. Por descuido, os alunos não registraram as massas dos carrinhos. No entanto, eles obtiveram o gráfico da posição $x$ de cada carrinho em função do tempo $t$, mostrado na figura.

```plot
alt: "Posição em função do tempo. O carrinho A vai em linha reta de 0 cm em t = 0 até 90 cm em t = 1,5 s. O carrinho B fica em 90 cm até t = 1,5 s. Depois os dois seguem juntos em linha reta até 120 cm em t = 3,0 s."
x: "*t*"
y: "*x*"
xunit: "s"
yunit: "cm"
xs: [0, 3.2]
ys: [0, 130]
xticks: {0.5: "0,5", 1: "1,0", 1.5: "1,5", 2: "2,0", 2.5: "2,5", 3: "3,0"}
yticks: {20: "20", 40: "40", 60: "60", 80: "80", 100: "100", 120: "120"}
hlines: [20, 40, 60, 80, 100, 120]
vlines: [0.5, 1, 1.5, 2, 2.5, 3]
curves: [{points: [[0, 0], [1.5, 90], [3, 120]]}, {points: [[0, 90], [1.5, 90]]}]
labels: [{at: [0.62, 52], text: "A"}, {at: [0.72, 97], text: "B"}, {at: [2.1, 118], text: "A + B"}]
```

Desprezando a ação de forças externas na direção do movimento, determine a razão $\dfrac{m_A}{m_B}$ entre as massas dos carrinhos.

- [x] $\dfrac{m_A}{m_B}=\dfrac12$
- [ ] $\dfrac{m_A}{m_B}=\dfrac15$
- [ ] $\dfrac{m_A}{m_B}=1$
- [ ] $\dfrac{m_A}{m_B}=2$
- [ ] $\dfrac{m_A}{m_B}=5$

# es
En un experimento sobre un riel de aire, dos carritos, A y B, de masas $m_A$ y $m_B$, respectivamente, tienen un choque unidimensional. Antes del choque, el carrito A se mueve a lo largo del riel, mientras que el carrito B está en reposo en la posición $x=90\un{cm}$. El choque es perfectamente inelástico, de modo que después los dos carritos se mueven juntos con la misma velocidad. Por descuido, los alumnos no anotaron las masas de los carritos. Sin embargo, obtuvieron el gráfico de la posición $x$ de cada carrito en función del tiempo $t$, que se muestra en la figura.

```plot
alt: "Posición en función del tiempo. El carrito A va en línea recta de 0 cm en t = 0 a 90 cm en t = 1,5 s. El carrito B se queda en 90 cm hasta t = 1,5 s. Después los dos siguen juntos en línea recta hasta 120 cm en t = 3,0 s."
x: "*t*"
y: "*x*"
xunit: "s"
yunit: "cm"
xs: [0, 3.2]
ys: [0, 130]
xticks: {0.5: "0,5", 1: "1,0", 1.5: "1,5", 2: "2,0", 2.5: "2,5", 3: "3,0"}
yticks: {20: "20", 40: "40", 60: "60", 80: "80", 100: "100", 120: "120"}
hlines: [20, 40, 60, 80, 100, 120]
vlines: [0.5, 1, 1.5, 2, 2.5, 3]
curves: [{points: [[0, 0], [1.5, 90], [3, 120]]}, {points: [[0, 90], [1.5, 90]]}]
labels: [{at: [0.62, 52], text: "A"}, {at: [0.72, 97], text: "B"}, {at: [2.1, 118], text: "A + B"}]
```

Despreciando las fuerzas externas en la dirección del movimiento, determina la razón $\dfrac{m_A}{m_B}$ entre las masas de los carritos.

# pistas
1. Sin fuerzas externas en la dirección del movimiento, el momento lineal total se conserva en el choque.
2. En un gráfico de $x$ contra $t$, la velocidad es la pendiente de la recta.
3. Lee la pendiente de A antes del choque y la de los dos juntos después.

# errores
1. No sale de conservar el momento. Con esta razón, la velocidad final sería la sexta parte de la inicial, $10\un{cm/s}$, y el gráfico muestra $20\un{cm/s}$.
2. Con masas iguales, la velocidad final sería la mitad de la inicial, $30\un{cm/s}$. La recta después del choque sube solo $20\un{cm}$ por segundo.
3. Es la razón invertida, $m_B/m_A$. El conjunto queda con un tercio de la velocidad de A, así que el carrito parado es el más pesado.
4. Con A cinco veces más pesado, el choque casi no lo frenaría: la velocidad final sería $50\un{cm/s}$.

# solución
No hay fuerzas externas en la dirección del movimiento, así que el momento lineal total es el mismo antes y después del choque. Las velocidades son las pendientes del gráfico.

**Velocidad de A antes del choque.** La recta va de $0$ a $90\un{cm}$ en $1{,}5\un{s}$:

$$v_A=\frac{90\un{cm}}{1{,}5\un{s}}=60\un{cm/s}$$

El carrito B está en reposo: su recta es horizontal.

**Velocidad del conjunto.** Va de $90$ a $120\un{cm}$ entre $1{,}5$ y $3{,}0\un{s}$:

$$v=\frac{120\un{cm}-90\un{cm}}{3{,}0\un{s}-1{,}5\un{s}}=\frac{30\un{cm}}{1{,}5\un{s}}=20\un{cm/s}$$

**Conservación del momento.**

$$m_Av_A=(m_A+m_B)\,v$$

Reemplazamos las velocidades y dividimos entre $20\un{cm/s}$:

$$3m_A=m_A+m_B$$

Restamos $m_A$:

$$2m_A=m_B\quad\Rightarrow\quad\frac{m_A}{m_B}=\frac12$$

**Comprobación.** Con $m_B=2m_A$, la masa en movimiento se triplica y la velocidad baja a un tercio: de $60$ a $20\un{cm/s}$.
