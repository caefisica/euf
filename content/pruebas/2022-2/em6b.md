---
title: Resistor en paralelo con un componente no óhmico
topics: [circuitos]
paper: false
---
# pt
O painel (a) da figura abaixo ilustra a curva de corrente por voltagem aplicada num resistor ideal (linha 1 tracejada) e num outro componente desconhecido não ôhmico (linha 2 contínua). Em (b) esses componentes são ilustrados em um circuito elétrico alimentado por uma fonte ideal de corrente contínua de força eletromotriz igual a $V$. Se a corrente elétrica atravessando o componente desconhecido é $I=1{,}5\ \mathrm{mA}$, o valor de $V$ é

(a)

```plot
alt: "Corrente I em mA contra voltagem V em mV. A linha 1, tracejada, é uma reta da origem até 3 mA em 500 mV. A linha 2, contínua, sobe até 2,5 mA perto de 125 mV, desce até 0,9 mA perto de 350 mV e sobe de novo até 3 mA em 500 mV."
x: "*V*"
xunit: "mV"
y: "*I*"
yunit: "mA"
xs: [0, 500]
ys: [0, 3]
xstep: 50
ystep: 0.5
grid: true
size: [340, 220]
xticks: {0: "0", 100: "100", 300: "300"}
yticks: {1: "1", 2: "2", 3: "3"}
labels: [{at: [395, 2.625], text: "1"}, {at: [465, 1.35], text: "2"}]
curves: [{dashed: true, points: [[0, 0], [500, 3]]}, {smooth: true, points: [[0, 0.0], [25, 0.81], [50, 1.485], [75, 2.055], [100, 2.41], [125, 2.5], [150, 2.43], [175, 2.275], [200, 2.065], [225, 1.83], [250, 1.585], [275, 1.34], [300, 1.115], [325, 0.95], [350, 0.89], [375, 0.955], [400, 1.16], [425, 1.53], [450, 2.0], [475, 2.5], [500, 3.0]]}]
```

(b)

![O resistor 1, o componente 2 e a fonte V estão em paralelo, em três ramos horizontais. A corrente I entra pela esquerda no componente 2.](em6b-circuito.svg)

- [x] ou $50\ \mathrm{mV}$, ou $250\ \mathrm{mV}$, ou $425\ \mathrm{mV}$
- [ ] necessariamente $250\ \mathrm{mV}$
- [ ] necessariamente $500\ \mathrm{mV}$
- [ ] ou $300\ \mathrm{mV}$, ou $500\ \mathrm{mV}$, ou $675\ \mathrm{mV}$
- [ ] nenhuma das outras alternativas

# es
El panel (a) de la figura muestra la curva de corriente en función del voltaje aplicado para un resistor ideal (línea 1, discontinua) y para otro componente desconocido no óhmico (línea 2, continua). En (b) se muestran esos componentes en un circuito eléctrico alimentado por una fuente ideal de corriente continua de fuerza electromotriz $V$. Si la corriente eléctrica que atraviesa el componente desconocido es $I=1{,}5\ \mathrm{mA}$, el valor de $V$ es

(a)

```plot
alt: "Corriente I en mA en función del voltaje V en mV. La línea 1, discontinua, es una recta desde el origen hasta 3 mA en 500 mV. La línea 2, continua, sube hasta 2,5 mA cerca de 125 mV, baja hasta 0,9 mA cerca de 350 mV y vuelve a subir hasta 3 mA en 500 mV."
x: "*V*"
xunit: "mV"
y: "*I*"
yunit: "mA"
xs: [0, 500]
ys: [0, 3]
xstep: 50
ystep: 0.5
grid: true
size: [340, 220]
xticks: {0: "0", 100: "100", 300: "300"}
yticks: {1: "1", 2: "2", 3: "3"}
labels: [{at: [395, 2.625], text: "1"}, {at: [465, 1.35], text: "2"}]
curves: [{dashed: true, points: [[0, 0], [500, 3]]}, {smooth: true, points: [[0, 0.0], [25, 0.81], [50, 1.485], [75, 2.055], [100, 2.41], [125, 2.5], [150, 2.43], [175, 2.275], [200, 2.065], [225, 1.83], [250, 1.585], [275, 1.34], [300, 1.115], [325, 0.95], [350, 0.89], [375, 0.955], [400, 1.16], [425, 1.53], [450, 2.0], [475, 2.5], [500, 3.0]]}]
```

(b)

![El resistor 1, el componente 2 y la fuente V están en paralelo, en tres ramas horizontales. La corriente I entra por la izquierda en el componente 2.](em6b-circuito.svg)

- [x] o $50\ \mathrm{mV}$, o $250\ \mathrm{mV}$, o $425\ \mathrm{mV}$
- [ ] necesariamente $250\ \mathrm{mV}$
- [ ] necesariamente $500\ \mathrm{mV}$
- [ ] o $300\ \mathrm{mV}$, o $500\ \mathrm{mV}$, o $675\ \mathrm{mV}$
- [ ] ninguna de las otras alternativas

# pistas
1. ¿Cómo están conectados el componente 2 y la fuente? ¿Qué voltaje tiene entonces el componente?
2. Traza en el gráfico una recta horizontal en $I=1{,}5\ \mathrm{mA}$. ¿En cuántos puntos corta a la curva 2?

# errores

1. Cuenta uno solo de los tres casos. La línea 2 pasa por $1{,}5\ \mathrm{mA}$ en tres voltajes: $50$, $250$ y $425\ \mathrm{mV}$.
2. Suma $250+250$, como si los componentes estuvieran en serie. Están en paralelo, y cada uno tiene el voltaje de la fuente.
3. Suma los $250\ \mathrm{mV}$ del resistor. Eso valdría si estuviera en serie con el componente 2, y está en paralelo.
4. Los tres voltajes de la línea 2, $50$, $250$ y $425\ \mathrm{mV}$, sí aparecen juntos en otra alternativa.

# solución
El componente 2 está en paralelo con la fuente ideal, así que su voltaje es directamente $V$. El resistor también tiene voltaje $V$, pero no cambia el del componente.

Falta leer en la curva 2 qué voltajes dan $I=1{,}5\ \mathrm{mA}$. La curva sube, baja y vuelve a subir, y cruza esa horizontal tres veces:

$$V\approx50\ \mathrm{mV},\quad250\ \mathrm{mV},\quad425\ \mathrm{mV}$$

Con el dato de la corriente no se puede saber cuál de los tres es.

**Comprobación.** El máximo de la curva es $2{,}5\ \mathrm{mA}$ y el mínimo posterior, unos $0{,}9\ \mathrm{mA}$. Como $1{,}5\ \mathrm{mA}$ está entre los dos, tiene que haber tres cruces.

**Error común.** Sumar los $250\ \mathrm{mV}$ del resistor da $300$, $500$ y $675\ \mathrm{mV}$. Eso valdría si los dos estuvieran en serie.
