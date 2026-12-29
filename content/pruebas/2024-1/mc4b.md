---
title: Aceleración máxima a partir del gráfico de la velocidad
topics: [oscilaciones]
paper: false
---
# pt
A **velocidade** como função do tempo para uma partícula em oscilação harmônica é apresentada na figura abaixo. Assumindo $v(t)=A\cos(\omega t+\delta)$, determine a opção que melhor descreve a frequência angular $\omega$ e o módulo da máxima aceleração $a_\text{max}$.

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

- [x] $\omega=\dfrac{\pi}{4}\ \mathrm{rad/s}$; $a_\text{max}=\pi\ \mathrm{cm/s^2}$
- [ ] $\omega=\dfrac{\pi}{2}\ \mathrm{rad/s}$; $a_\text{max}=2\pi\ \mathrm{cm/s^2}$
- [ ] $\omega=\dfrac{\pi}{8}\ \mathrm{rad/s}$; $a_\text{max}=\dfrac{\pi}{2}\ \mathrm{cm/s^2}$
- [ ] $\omega=\dfrac{\pi}{8}\ \mathrm{rad/s}$; $a_\text{max}=\dfrac{\pi}{2}\ \mathrm{cm/s^2}$
- [ ] $\omega=2\pi\ \mathrm{rad/s}$; $a_\text{max}=8\pi\ \mathrm{cm/s^2}$

# es
La figura de abajo muestra la **velocidad** en función del tiempo de una partícula en oscilación armónica. Suponiendo $v(t)=A\cos(\omega t+\delta)$, determina la opción que mejor describe la frecuencia angular $\omega$ y el módulo de la aceleración máxima $a_\text{max}$.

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
2. La aceleración es la derivada de la velocidad. Aquí $A$ es la amplitud de $v(t)$, no la de la posición.
3. La aceleración máxima es $\omega A$, y $A$ se lee en el eje vertical.

# errores

1. Toma como período el tiempo de un mínimo a un máximo, $4\ \mathrm s$. Eso es medio período.
2. Corresponde a un período de $16\ \mathrm s$, el doble del que muestra la figura.
3. Es idéntica a otra opción de la prueba, y falla por lo mismo: el período es de $8\ \mathrm s$, no de $16\ \mathrm s$.
4. Corresponde a un período de $1\ \mathrm s$. En la figura, la velocidad tarda $8\ \mathrm s$ en repetirse.

# solución
Del gráfico se leen dos datos: el período, que da $\omega$, y la velocidad máxima, que aquí es $A$.

**Frecuencia.** El período es el tiempo entre dos máximos seguidos. Están cerca de $7{,}2$ s y $15{,}2$ s, así que $T=8$ s:

$$\omega=\frac{2\pi}{T}=\frac{2\pi}{8\ \mathrm s}=\frac{\pi}{4}\ \mathrm{rad/s}$$

**Aceleración.** Se deriva $v(t)=A\cos(\omega t+\delta)$:

$$a(t)=\frac{\dd v}{\dd t}=-\omega A\sen(\omega t+\delta)$$

El seno llega como máximo a $1$, así que la aceleración máxima es $\omega A$. En este enunciado $A$ es la amplitud de la velocidad, y en el gráfico vale $4$ cm/s:

$$a_\text{max}=\omega A=\frac{\pi}{4}\cdot4=\pi\ \mathrm{cm/s^2}$$

**Comprobación.** La aceleración máxima es la pendiente de la curva donde cruza el cero. Cerca de $t=5{,}2$ s la velocidad pasa de unos $-2$ a $2$ cm/s en poco más de $1{,}3$ s: la pendiente es de unos $3$ cm/s², muy cerca de $\pi$.

**Error común.** Medir medio período, de un mínimo a un máximo ($4$ s), y tomarlo como el período. Eso da $\omega=\pi/2$ rad/s y $a_\text{max}=2\pi$ cm/s².

**Un detalle del enunciado.** La prueba impresa trae dos opciones idénticas, con $\omega=\pi/8$ rad/s. Las dos son incorrectas, así que no cambia la respuesta.
