---
title: Resistor en serie con un componente no óhmico
topics: [circuitos]
paper: false
---
# pt
O painel (a) da figura abaixo ilustra a curva de corrente por voltagem aplicada num resistor ideal (linha 1 tracejada) e num outro componente desconhecido não ôhmico (linha 2 contínua). Em (b) esses componentes são ilustrados em um circuito elétrico alimentado por uma fonte ideal de corrente contínua de força eletromotriz igual a $V$. Se a corrente elétrica nesse circuito é $I=3{,}0\ \mathrm{mA}$, o valor de $V$ é

(a)

```plot
alt: "Corrente I em mA contra voltagem V em mV. A linha 1, tracejada, é uma reta da origem até 6 mA em 500 mV. A linha 2, contínua, sobe até 5 mA perto de 125 mV, desce até 1,8 mA perto de 350 mV e sobe de novo até 6 mA em 500 mV."
x: "*V*"
xunit: "mV"
y: "*I*"
yunit: "mA"
xs: [0, 500]
ys: [0, 6]
xstep: 50
ystep: 1
grid: true
size: [340, 220]
xticks: {0: "0", 100: "100", 300: "300"}
yticks: {2: "2", 4: "4", 6: "6"}
labels: [{at: [395, 5.25], text: "1"}, {at: [465, 2.7], text: "2"}]
curves: [{dashed: true, points: [[0, 0], [500, 6]]}, {smooth: true, points: [[0, 0], [25, 1.62], [50, 2.97], [75, 4.11], [100, 4.82], [125, 5.0], [150, 4.86], [175, 4.55], [200, 4.13], [225, 3.66], [250, 3.17], [275, 2.68], [300, 2.23], [325, 1.9], [350, 1.78], [375, 1.91], [400, 2.32], [425, 3.06], [450, 4.0], [475, 5.0], [500, 6]]}]
```

(b)

![O resistor 1, à esquerda, e o componente 2, à direita, estão em série com a fonte V, embaixo. A corrente I circula no sentido horário.](em6a-circuito.svg)

- [x] ou $300\ \mathrm{mV}$, ou $500\ \mathrm{mV}$, ou $675\ \mathrm{mV}$
- [ ] necessariamente $250\ \mathrm{mV}$
- [ ] necessariamente $500\ \mathrm{mV}$
- [ ] ou $50\ \mathrm{mV}$, ou $250\ \mathrm{mV}$, ou $425\ \mathrm{mV}$
- [ ] nenhuma das outras alternativas

# es
El panel (a) de la figura muestra la curva de corriente en función del voltaje aplicado para un resistor ideal (línea 1, discontinua) y para otro componente desconocido no óhmico (línea 2, continua). En (b) se muestran esos componentes en un circuito eléctrico alimentado por una fuente ideal de corriente continua de fuerza electromotriz $V$. Si la corriente eléctrica en este circuito es $I=3{,}0\ \mathrm{mA}$, el valor de $V$ es

(a)

```plot
alt: "Corriente I en mA en función del voltaje V en mV. La línea 1, discontinua, es una recta desde el origen hasta 6 mA en 500 mV. La línea 2, continua, sube hasta 5 mA cerca de 125 mV, baja hasta 1,8 mA cerca de 350 mV y vuelve a subir hasta 6 mA en 500 mV."
x: "*V*"
xunit: "mV"
y: "*I*"
yunit: "mA"
xs: [0, 500]
ys: [0, 6]
xstep: 50
ystep: 1
grid: true
size: [340, 220]
xticks: {0: "0", 100: "100", 300: "300"}
yticks: {2: "2", 4: "4", 6: "6"}
labels: [{at: [395, 5.25], text: "1"}, {at: [465, 2.7], text: "2"}]
curves: [{dashed: true, points: [[0, 0], [500, 6]]}, {smooth: true, points: [[0, 0], [25, 1.62], [50, 2.97], [75, 4.11], [100, 4.82], [125, 5.0], [150, 4.86], [175, 4.55], [200, 4.13], [225, 3.66], [250, 3.17], [275, 2.68], [300, 2.23], [325, 1.9], [350, 1.78], [375, 1.91], [400, 2.32], [425, 3.06], [450, 4.0], [475, 5.0], [500, 6]]}]
```

(b)

![El resistor 1, a la izquierda, y el componente 2, a la derecha, están en serie con la fuente V, abajo. La corriente I circula en sentido horario.](em6a-circuito.svg)

- [x] o $300\ \mathrm{mV}$, o $500\ \mathrm{mV}$, o $675\ \mathrm{mV}$
- [ ] necesariamente $250\ \mathrm{mV}$
- [ ] necesariamente $500\ \mathrm{mV}$
- [ ] o $50\ \mathrm{mV}$, o $250\ \mathrm{mV}$, o $425\ \mathrm{mV}$
- [ ] ninguna de las otras alternativas

# pistas
1. En serie, la misma corriente pasa por los dos componentes. ¿Qué pasa con los voltajes?
2. Traza en el gráfico una recta horizontal en $I=3{,}0\ \mathrm{mA}$. ¿En cuántos puntos corta a cada curva?
3. Para cada voltaje posible del componente 2, suma el del resistor.

# errores

1. Es solo el voltaje del resistor con $3{,}0\ \mathrm{mA}$. Falta sumar el del componente 2, que está en serie.
2. Cuenta uno solo de los tres casos. La línea 2 pasa por $3{,}0\ \mathrm{mA}$ en tres voltajes: $50$, $250$ y $425\ \mathrm{mV}$.
3. Son solo los voltajes del componente 2. Falta sumar los $250\ \mathrm{mV}$ del resistor, que está en serie.
4. Las tres sumas, $300$, $500$ y $675\ \mathrm{mV}$, sí aparecen juntas en otra alternativa.

# solución
Los dos componentes están en serie: por ambos pasan $3{,}0\ \mathrm{mA}$ y sus voltajes se suman, $V=V_1+V_2$. Leemos cada voltaje donde la curva cruza la horizontal $I=3{,}0\ \mathrm{mA}$.

**Resistor.** La recta la cruza una sola vez. Pasa por $6\ \mathrm{mA}$ en $500\ \mathrm{mV}$, así que su resistencia es

$$R=\frac{500\ \mathrm{mV}}{6\ \mathrm{mA}}\approx83\ \Omega$$

y con $3{,}0\ \mathrm{mA}$ le corresponde

$$V_1=\frac{3{,}0}{6}\,(500\ \mathrm{mV})=250\ \mathrm{mV}$$

**Componente 2.** Su curva sube, baja y vuelve a subir, así que la cruza tres veces: en $V_2\approx50$, $250$ y $425\ \mathrm{mV}$.

Hay entonces tres valores posibles para la fuente:

$$V=250+50=300\ \mathrm{mV}$$

$$V=250+250=500\ \mathrm{mV}$$

$$V=250+425=675\ \mathrm{mV}$$

El dato de la corriente no dice en cuál de los tres puntos trabaja el componente, así que los tres valores son posibles.

**Comprobación.** El máximo de la curva 2 es $5\ \mathrm{mA}$ y el mínimo posterior, unos $1{,}8\ \mathrm{mA}$. Como $3{,}0\ \mathrm{mA}$ está entre los dos, tiene que haber tres cruces.

**Error común.** Los valores $50$, $250$ y $425\ \mathrm{mV}$ son solo el voltaje del componente 2. Falta sumar el del resistor.
