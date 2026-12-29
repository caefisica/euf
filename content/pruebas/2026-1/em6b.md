---
title: Corriente en un circuito LC
topics: [circuitos]
paper: false
---
# pt
Considere um circuito constituído por um capacitor de capacitância $C$ e um indutor de indutância $L$. O capacitor encontra-se inicialmente carregado com carga total $Q_0$ e o circuito está aberto. Na figura abaixo, estão representados possíveis gráficos para a corrente $I(t)$ no circuito (em unidades de $Q_0/\sqrt{LC}$), em função do tempo $t$ (em unidades de $2\pi\sqrt{LC}$). O gráfico que melhor representa $I(t)$ é dado por:

```plot
alt: Cinco curvas em função de t, de 0 a 1. I parte de 1, chega a -1 em 0,5 e volta a 1. II parte de 0, chega a -1 em 0,25, a 1 em 0,75 e volta a 0. III cresce de 0 e se aproxima de 1. IV decresce de 1 e se aproxima de 0. V parte de 0,7, chega a -1 em 0,375 e a 1 em 0,875.
x: "*t*"
y: "*I*(*t*)"
xunit: "2π√(*LC*)"
yunit: "*Q*_0/√(*LC*)"
xs: [0, 1]
ys: [-1.5, 1.5]
xticks: {0: "0", 0.5: "0,5", 1: "1"}
yticks: {-1: "-1", 0: "0", 1: "1"}
hlines: [0]
size: [340, 240]
labels: [{at: [0.5, -1.3], text: "I"}, {at: [0.25, -1.3], text: "II"}, {at: [0.3, 1.05], text: "III"}, {at: [0.41, 0.2], text: "IV"}, {at: [0.375, -1.3], text: "V"}]
curves:
  - {smooth: true, points: [[0, 1], [0.025, 0.988], [0.05, 0.951], [0.075, 0.891], [0.1, 0.809], [0.125, 0.707], [0.15, 0.588], [0.175, 0.454], [0.2, 0.309], [0.225, 0.156], [0.25, 0], [0.275, -0.156], [0.3, -0.309], [0.325, -0.454], [0.35, -0.588], [0.375, -0.707], [0.4, -0.809], [0.425, -0.891], [0.45, -0.951], [0.475, -0.988], [0.5, -1], [0.525, -0.988], [0.55, -0.951], [0.575, -0.891], [0.6, -0.809], [0.625, -0.707], [0.65, -0.588], [0.675, -0.454], [0.7, -0.309], [0.725, -0.156], [0.75, 0], [0.775, 0.156], [0.8, 0.309], [0.825, 0.454], [0.85, 0.588], [0.875, 0.707], [0.9, 0.809], [0.925, 0.891], [0.95, 0.951], [0.975, 0.988], [1, 1]]}
  - {smooth: true, points: [[0, 0], [0.025, -0.156], [0.05, -0.309], [0.075, -0.454], [0.1, -0.588], [0.125, -0.707], [0.15, -0.809], [0.175, -0.891], [0.2, -0.951], [0.225, -0.988], [0.25, -1], [0.275, -0.988], [0.3, -0.951], [0.325, -0.891], [0.35, -0.809], [0.375, -0.707], [0.4, -0.588], [0.425, -0.454], [0.45, -0.309], [0.475, -0.156], [0.5, 0], [0.525, 0.156], [0.55, 0.309], [0.575, 0.454], [0.6, 0.588], [0.625, 0.707], [0.65, 0.809], [0.675, 0.891], [0.7, 0.951], [0.725, 0.988], [0.75, 1], [0.775, 0.988], [0.8, 0.951], [0.825, 0.891], [0.85, 0.809], [0.875, 0.707], [0.9, 0.588], [0.925, 0.454], [0.95, 0.309], [0.975, 0.156], [1, 0]]}
  - {smooth: true, dashed: true, points: [[0, 0], [0.025, 0.145], [0.05, 0.27], [0.075, 0.376], [0.1, 0.467], [0.125, 0.544], [0.15, 0.61], [0.175, 0.667], [0.2, 0.715], [0.225, 0.757], [0.25, 0.792], [0.275, 0.822], [0.3, 0.848], [0.325, 0.87], [0.35, 0.889], [0.375, 0.905], [0.4, 0.919], [0.425, 0.931], [0.45, 0.941], [0.475, 0.949], [0.5, 0.957], [0.525, 0.963], [0.55, 0.968], [0.575, 0.973], [0.6, 0.977], [0.625, 0.98], [0.65, 0.983], [0.675, 0.986], [0.7, 0.988], [0.725, 0.989], [0.75, 0.991], [0.775, 0.992], [0.8, 0.993], [0.825, 0.994], [0.85, 0.995], [0.875, 0.996], [0.9, 0.996], [0.925, 0.997], [0.95, 0.997], [0.975, 0.998], [1, 0.998]]}
  - {smooth: true, dashed: true, points: [[0, 1], [0.025, 0.855], [0.05, 0.73], [0.075, 0.624], [0.1, 0.533], [0.125, 0.456], [0.15, 0.39], [0.175, 0.333], [0.2, 0.285], [0.225, 0.243], [0.25, 0.208], [0.275, 0.178], [0.3, 0.152], [0.325, 0.13], [0.35, 0.111], [0.375, 0.095], [0.4, 0.081], [0.425, 0.069], [0.45, 0.059], [0.475, 0.051], [0.5, 0.043], [0.525, 0.037], [0.55, 0.032], [0.575, 0.027], [0.6, 0.023], [0.625, 0.02], [0.65, 0.017], [0.675, 0.014], [0.7, 0.012], [0.725, 0.011], [0.75, 0.009], [0.775, 0.008], [0.8, 0.007], [0.825, 0.006], [0.85, 0.005], [0.875, 0.004], [0.9, 0.004], [0.925, 0.003], [0.95, 0.003], [0.975, 0.002], [1, 0.002]]}
  - {smooth: true, points: [[0, 0.707], [0.025, 0.588], [0.05, 0.454], [0.075, 0.309], [0.1, 0.156], [0.125, 0], [0.15, -0.156], [0.175, -0.309], [0.2, -0.454], [0.225, -0.588], [0.25, -0.707], [0.275, -0.809], [0.3, -0.891], [0.325, -0.951], [0.35, -0.988], [0.375, -1], [0.4, -0.988], [0.425, -0.951], [0.45, -0.891], [0.475, -0.809], [0.5, -0.707], [0.525, -0.588], [0.55, -0.454], [0.575, -0.309], [0.6, -0.156], [0.625, 0], [0.65, 0.156], [0.675, 0.309], [0.7, 0.454], [0.725, 0.588], [0.75, 0.707], [0.775, 0.809], [0.8, 0.891], [0.825, 0.951], [0.85, 0.988], [0.875, 1], [0.9, 0.988], [0.925, 0.951], [0.95, 0.891], [0.975, 0.809], [1, 0.707]]}
```

- [x] II.
- [ ] I.
- [ ] III.
- [ ] IV.
- [ ] V.

# es
Considera un circuito formado por un capacitor de capacitancia $C$ y un inductor de inductancia $L$. El capacitor está inicialmente cargado con carga total $Q_0$ y el circuito está abierto. En la figura se muestran posibles gráficos de la corriente $I(t)$ en el circuito (en unidades de $Q_0/\sqrt{LC}$), en función del tiempo $t$ (en unidades de $2\pi\sqrt{LC}$). El gráfico que mejor representa $I(t)$ es:

```plot
alt: Cinco curvas en función de t, de 0 a 1. I parte de 1, llega a -1 en 0,5 y vuelve a 1. II parte de 0, llega a -1 en 0,25, a 1 en 0,75 y vuelve a 0. III crece desde 0 y se acerca a 1. IV decrece desde 1 y se acerca a 0. V parte de 0,7, llega a -1 en 0,375 y a 1 en 0,875.
x: "*t*"
y: "*I*(*t*)"
xunit: "2π√(*LC*)"
yunit: "*Q*_0/√(*LC*)"
xs: [0, 1]
ys: [-1.5, 1.5]
xticks: {0: "0", 0.5: "0,5", 1: "1"}
yticks: {-1: "-1", 0: "0", 1: "1"}
hlines: [0]
size: [340, 240]
labels: [{at: [0.5, -1.3], text: "I"}, {at: [0.25, -1.3], text: "II"}, {at: [0.3, 1.05], text: "III"}, {at: [0.41, 0.2], text: "IV"}, {at: [0.375, -1.3], text: "V"}]
curves:
  - {smooth: true, points: [[0, 1], [0.025, 0.988], [0.05, 0.951], [0.075, 0.891], [0.1, 0.809], [0.125, 0.707], [0.15, 0.588], [0.175, 0.454], [0.2, 0.309], [0.225, 0.156], [0.25, 0], [0.275, -0.156], [0.3, -0.309], [0.325, -0.454], [0.35, -0.588], [0.375, -0.707], [0.4, -0.809], [0.425, -0.891], [0.45, -0.951], [0.475, -0.988], [0.5, -1], [0.525, -0.988], [0.55, -0.951], [0.575, -0.891], [0.6, -0.809], [0.625, -0.707], [0.65, -0.588], [0.675, -0.454], [0.7, -0.309], [0.725, -0.156], [0.75, 0], [0.775, 0.156], [0.8, 0.309], [0.825, 0.454], [0.85, 0.588], [0.875, 0.707], [0.9, 0.809], [0.925, 0.891], [0.95, 0.951], [0.975, 0.988], [1, 1]]}
  - {smooth: true, points: [[0, 0], [0.025, -0.156], [0.05, -0.309], [0.075, -0.454], [0.1, -0.588], [0.125, -0.707], [0.15, -0.809], [0.175, -0.891], [0.2, -0.951], [0.225, -0.988], [0.25, -1], [0.275, -0.988], [0.3, -0.951], [0.325, -0.891], [0.35, -0.809], [0.375, -0.707], [0.4, -0.588], [0.425, -0.454], [0.45, -0.309], [0.475, -0.156], [0.5, 0], [0.525, 0.156], [0.55, 0.309], [0.575, 0.454], [0.6, 0.588], [0.625, 0.707], [0.65, 0.809], [0.675, 0.891], [0.7, 0.951], [0.725, 0.988], [0.75, 1], [0.775, 0.988], [0.8, 0.951], [0.825, 0.891], [0.85, 0.809], [0.875, 0.707], [0.9, 0.588], [0.925, 0.454], [0.95, 0.309], [0.975, 0.156], [1, 0]]}
  - {smooth: true, dashed: true, points: [[0, 0], [0.025, 0.145], [0.05, 0.27], [0.075, 0.376], [0.1, 0.467], [0.125, 0.544], [0.15, 0.61], [0.175, 0.667], [0.2, 0.715], [0.225, 0.757], [0.25, 0.792], [0.275, 0.822], [0.3, 0.848], [0.325, 0.87], [0.35, 0.889], [0.375, 0.905], [0.4, 0.919], [0.425, 0.931], [0.45, 0.941], [0.475, 0.949], [0.5, 0.957], [0.525, 0.963], [0.55, 0.968], [0.575, 0.973], [0.6, 0.977], [0.625, 0.98], [0.65, 0.983], [0.675, 0.986], [0.7, 0.988], [0.725, 0.989], [0.75, 0.991], [0.775, 0.992], [0.8, 0.993], [0.825, 0.994], [0.85, 0.995], [0.875, 0.996], [0.9, 0.996], [0.925, 0.997], [0.95, 0.997], [0.975, 0.998], [1, 0.998]]}
  - {smooth: true, dashed: true, points: [[0, 1], [0.025, 0.855], [0.05, 0.73], [0.075, 0.624], [0.1, 0.533], [0.125, 0.456], [0.15, 0.39], [0.175, 0.333], [0.2, 0.285], [0.225, 0.243], [0.25, 0.208], [0.275, 0.178], [0.3, 0.152], [0.325, 0.13], [0.35, 0.111], [0.375, 0.095], [0.4, 0.081], [0.425, 0.069], [0.45, 0.059], [0.475, 0.051], [0.5, 0.043], [0.525, 0.037], [0.55, 0.032], [0.575, 0.027], [0.6, 0.023], [0.625, 0.02], [0.65, 0.017], [0.675, 0.014], [0.7, 0.012], [0.725, 0.011], [0.75, 0.009], [0.775, 0.008], [0.8, 0.007], [0.825, 0.006], [0.85, 0.005], [0.875, 0.004], [0.9, 0.004], [0.925, 0.003], [0.95, 0.003], [0.975, 0.002], [1, 0.002]]}
  - {smooth: true, points: [[0, 0.707], [0.025, 0.588], [0.05, 0.454], [0.075, 0.309], [0.1, 0.156], [0.125, 0], [0.15, -0.156], [0.175, -0.309], [0.2, -0.454], [0.225, -0.588], [0.25, -0.707], [0.275, -0.809], [0.3, -0.891], [0.325, -0.951], [0.35, -0.988], [0.375, -1], [0.4, -0.988], [0.425, -0.951], [0.45, -0.891], [0.475, -0.809], [0.5, -0.707], [0.525, -0.588], [0.55, -0.454], [0.575, -0.309], [0.6, -0.156], [0.625, 0], [0.65, 0.156], [0.675, 0.309], [0.7, 0.454], [0.725, 0.588], [0.75, 0.707], [0.775, 0.809], [0.8, 0.891], [0.825, 0.951], [0.85, 0.988], [0.875, 1], [0.9, 0.988], [0.925, 0.951], [0.95, 0.891], [0.975, 0.809], [1, 0.707]]}
```

# pistas
1. ¿Cuánto vale la corriente justo al cerrar el circuito? El inductor no deja que salte.
2. No hay resistencia, así que la energía va y viene entre el capacitor y el inductor.
3. Halla primero $Q(t)$ con la ley de Kirchhoff. Después usa $I=\dfrac{\dd Q}{\dd t}$.

# errores
1. Es la forma de la carga, no la de la corriente. La corriente empieza en cero, porque el inductor impide que cambie de golpe.
2. Crece hasta un valor constante, como en un circuito con batería, resistencia e inductor. Aquí no hay batería que mantenga esa corriente.
3. Es la corriente de un capacitor que se descarga en una resistencia. Con un inductor la corriente empieza en cero y oscila.
4. Oscila bien, pero no empieza en cero. Antes de cerrar el interruptor no hay corriente, y el inductor impide que salte de golpe.

# solución
Tomamos $t=0$ como el instante en que se cierra el circuito. Hallamos la carga $Q(t)$ y la derivamos para obtener la corriente.

**La ecuación.** La tensión del capacitor es $Q/C$ y la del inductor es $L\,\dd I/\dd t$. Con $I=\dot Q$, esta última es $L\ddot Q$. La ley de mallas dice que la suma en el circuito cerrado es cero:

$$L\ddot Q+\frac QC=0\quad\Rightarrow\quad\ddot Q=-\frac1{LC}\,Q$$

Es la ecuación de un oscilador armónico, $\ddot Q=-\omega^2Q$, con $\omega=\dfrac1{\sqrt{LC}}$.

**La carga.** La solución general es

$$Q(t)=A\cos\omega t+B\sen\omega t$$

La carga inicial es $Q(0)=Q_0$, y da $A=Q_0$. El inductor no permite un salto de la corriente, así que $I(0)=\omega B=0$, y $B=0$. Queda $Q=Q_0\cos\omega t$.

**La corriente.** Es la derivada de la carga. Al derivar sale un factor $-\omega$:

$$I(t)=\frac{\dd Q}{\dd t}=-\frac{Q_0}{\sqrt{LC}}\sen\left(\frac t{\sqrt{LC}}\right)$$

**La curva.** En las unidades del gráfico el periodo vale $1$ y la amplitud también. La curva parte de cero, baja hasta $-1$ en un cuarto de periodo y sube hasta $1$ en tres cuartos. Es la curva II.

**Comprobación.** Solo las curvas II y III parten de cero. La III se queda en un valor constante, y una corriente constante descargaría el capacitor sin fin. Queda la II.

**Error común.** Elegir la curva I. Esa es la forma de la carga, no la de la corriente.

**Un detalle del enunciado.** El texto no dice qué sentido de la corriente es positivo. Con $I=\dfrac{\dd Q}{\dd t}$, la corriente empieza negativa porque la carga disminuye. Con el sentido contrario la curva saldría invertida, y esa no aparece en la figura.
