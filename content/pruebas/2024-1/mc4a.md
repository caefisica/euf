---
title: Amplitud a partir del gráfico de la velocidad
topics: [oscilaciones]
paper: false
---
# pt
A **velocidade** como função do tempo para uma partícula em oscilação harmônica é apresentada na figura abaixo. Assumindo $x(t)=A\cos(\omega t+\delta)$, determine a opção que melhor descreve a frequência angular $\omega$ e a amplitude do movimento $A$.

```plot
alt: "v em função de t: uma oscilação de amplitude 4 cm/s. Começa em 3,3 cm/s e desce. Os mínimos estão perto de 3,2 s e 11,2 s, e os máximos perto de 7,2 s e 15,2 s."
x: "*t*"
xunit: "s"
y: "*v*"
yunit: "cm/s"
xs: [0, 20]
ys: [-4.5, 4.5]
xticks: {0: "0", 2: "2", 4: "4", 6: "6", 8: "8", 10: "10", 12: "12", 14: "14", 16: "16", 18: "18", 20: "20"}
yticks: {-4: "−4", -2: "−2", 0: "0", 2: "2", 4: "4"}
hlines: [-4, -2, 0, 2, 4]
vlines: [2, 4, 6, 8, 10, 12, 14, 16, 18, 20]
size: [340, 240]
curves: [{smooth: true, points: [[0, 3.3], [0.41, 2.42], [0.82, 1.29], [1.23, 0.02], [1.64, -1.25], [2.05, -2.38], [2.46, -3.28], [2.87, -3.83], [3.28, -4.0], [3.69, -3.75], [4.1, -3.12], [4.51, -2.17], [4.92, -0.99], [5.33, 0.29], [5.74, 1.53], [6.15, 2.62], [6.56, 3.44], [6.97, 3.91], [7.38, 3.98], [7.79, 3.63], [8.2, 2.92], [8.61, 1.9], [9.01, 0.69], [9.42, -0.59], [9.83, -1.81], [10.24, -2.85], [10.65, -3.59], [11.06, -3.96], [11.47, -3.93], [11.88, -3.49], [12.29, -2.7], [12.7, -1.63], [13.11, -0.39], [13.52, 0.89], [13.93, 2.08], [14.34, 3.05], [14.75, 3.71], [15.16, 3.99], [15.57, 3.86], [15.98, 3.33], [16.39, 2.46], [16.8, 1.34], [17.21, 0.08], [17.62, -1.19], [18.03, -2.34], [18.44, -3.24], [18.85, -3.82]]}]
```

- [x] $\omega=\dfrac{\pi}{4}\ \mathrm{rad/s}$; $A=\dfrac{16}{\pi}\ \mathrm{cm}$
- [ ] $\omega=\dfrac{\pi}{2}\ \mathrm{rad/s}$; $A=\dfrac{8}{\pi}\ \mathrm{cm}$
- [ ] $\omega=\dfrac{\pi}{8}\ \mathrm{rad/s}$; $A=\dfrac{32}{\pi}\ \mathrm{cm}$
- [ ] $\omega=4\pi\ \mathrm{rad/s}$; $A=\dfrac{1}{\pi}\ \mathrm{cm}$
- [ ] $\omega=2\pi\ \mathrm{rad/s}$; $A=\dfrac{2}{\pi}\ \mathrm{cm}$

# es
La figura de abajo muestra la **velocidad** en función del tiempo de una partícula en oscilación armónica. Suponiendo $x(t)=A\cos(\omega t+\delta)$, determina la opción que mejor describe la frecuencia angular $\omega$ y la amplitud del movimiento $A$.

```plot
alt: "v en función de t: una oscilación de amplitud 4 cm/s. Empieza en 3,3 cm/s y baja. Los mínimos están cerca de 3,2 s y 11,2 s, y los máximos cerca de 7,2 s y 15,2 s."
x: "*t*"
xunit: "s"
y: "*v*"
yunit: "cm/s"
xs: [0, 20]
ys: [-4.5, 4.5]
xticks: {0: "0", 2: "2", 4: "4", 6: "6", 8: "8", 10: "10", 12: "12", 14: "14", 16: "16", 18: "18", 20: "20"}
yticks: {-4: "−4", -2: "−2", 0: "0", 2: "2", 4: "4"}
hlines: [-4, -2, 0, 2, 4]
vlines: [2, 4, 6, 8, 10, 12, 14, 16, 18, 20]
size: [340, 240]
curves: [{smooth: true, points: [[0, 3.3], [0.41, 2.42], [0.82, 1.29], [1.23, 0.02], [1.64, -1.25], [2.05, -2.38], [2.46, -3.28], [2.87, -3.83], [3.28, -4.0], [3.69, -3.75], [4.1, -3.12], [4.51, -2.17], [4.92, -0.99], [5.33, 0.29], [5.74, 1.53], [6.15, 2.62], [6.56, 3.44], [6.97, 3.91], [7.38, 3.98], [7.79, 3.63], [8.2, 2.92], [8.61, 1.9], [9.01, 0.69], [9.42, -0.59], [9.83, -1.81], [10.24, -2.85], [10.65, -3.59], [11.06, -3.96], [11.47, -3.93], [11.88, -3.49], [12.29, -2.7], [12.7, -1.63], [13.11, -0.39], [13.52, 0.89], [13.93, 2.08], [14.34, 3.05], [14.75, 3.71], [15.16, 3.99], [15.57, 3.86], [15.98, 3.33], [16.39, 2.46], [16.8, 1.34], [17.21, 0.08], [17.62, -1.19], [18.03, -2.34], [18.44, -3.24], [18.85, -3.82]]}]
```

# pistas
1. Mide el período en el gráfico: es el tiempo entre dos máximos seguidos.
2. El gráfico es de la velocidad, no de la posición. Deriva $x(t)$ para ver cuánto vale la velocidad máxima.
3. La velocidad máxima es $\omega A$, y se lee en el eje vertical.

# errores

1. Toma como período el tiempo de un mínimo a un máximo, $4\ \mathrm s$. Eso es medio período.
2. Corresponde a un período de $16\ \mathrm s$, el doble del que muestra la figura.
3. Corresponde a un período de $0{,}5\ \mathrm s$. En la figura, la velocidad tarda $8\ \mathrm s$ en repetirse.
4. Corresponde a un período de $1\ \mathrm s$. En la figura, la velocidad tarda $8\ \mathrm s$ en repetirse.

# solución
Del gráfico se leen dos datos: el período y la velocidad máxima. El período da $\omega$, y la velocidad máxima da $A$.

**Frecuencia.** El período es el tiempo entre dos máximos seguidos. Están cerca de $7{,}2$ s y $15{,}2$ s, así que $T=8$ s:

$$\omega=\frac{2\pi}{T}=\frac{2\pi}{8\ \mathrm s}=\frac{\pi}{4}\ \mathrm{rad/s}$$

**Velocidad.** El gráfico no muestra $x$, sino $v$. Se deriva $x(t)=A\cos(\omega t+\delta)$:

$$v(t)=\frac{\dd x}{\dd t}=-\omega A\sen(\omega t+\delta)$$

El seno llega como máximo a $1$, así que la velocidad máxima es $\omega A$.

**Amplitud.** En el gráfico, $\omega A=4$ cm/s. Se divide entre $\omega$:

$$A=\frac{4}{\pi/4}=\frac{16}{\pi}\ \mathrm{cm}$$

**Comprobación.** $A\approx5{,}1$ cm. Entre un extremo y el otro la partícula recorre $2A\approx10{,}2$ cm en $4$ s: una rapidez media de $2{,}5$ cm/s, menor que la máxima de $4$ cm/s, como debe ser.

**Error común.** Medir medio período, de un mínimo a un máximo ($4$ s), y tomarlo como el período. Eso da $\omega=\pi/2$ rad/s y $A=8/\pi$ cm.
