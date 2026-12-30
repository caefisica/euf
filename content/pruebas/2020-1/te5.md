---
title: Curva de calentamiento de una sustancia desconocida
topics: [procesos]
paper: true
---
# pt
Uma amostra com $0{,}2$ kg de uma substância desconhecida é colocada em um forno que fornece $1{,}0$ kJ/min para a substância. A figura mostra como a temperatura da amostra varia com o tempo.

```plot
alt: "Temperatura em função do tempo: sobe em linha reta de 300 K em 0 min a 350 K em 30 min, fica em 350 K até 50 min e sobe em linha reta a 370 K em 70 min."
x: "*t*"
xunit: "min"
y: "*T*"
yunit: "K"
xs: [0, 70]
ys: [300, 370]
xstep: 10
ystep: 10
xticks: {0: "0", 10: "10", 20: "20", 30: "30", 40: "40", 50: "50", 60: "60", 70: "70"}
yticks: {300: "300", 310: "310", 320: "320", 330: "330", 340: "340", 350: "350", 360: "360", 370: "370"}
curves: [{points: [[0, 300], [30, 350], [50, 350], [70, 370]]}]
size: [340, 260]
```

i) Calcule o valor do calor de transformação de fase da amostra.

ii) Determine o valor do maior calor específico da amostra, dentre aqueles dos estados monofásicos em que a substância pode se apresentar.

- [x] $1{,}0\times10^2\ \mathrm{J/g}$ e $5{,}0\times10^3\ \mathrm{J/(kg.K)}$
- [ ] $1{,}0\times10^2\ \mathrm{J/(g.K)}$ e $5{,}0\ \mathrm{kJ/(kg.K)}$
- [ ] $1{,}0\times10^2\ \mathrm{J/g}$ e $3{,}0\times10^3\ \mathrm{J/(kg.K)}$
- [ ] $1{,}0\times10^2\ \mathrm{J/g}$ e $3{,}0\times10^3\ \mathrm{J/(g.K)}$
- [ ] $1{,}0\times10^2\ \mathrm{J/(g.K)}$ e $5{,}0\ \mathrm{kJ/kg}$

# es
Una muestra de $0{,}2$ kg de una sustancia desconocida se coloca en un horno que le entrega $1{,}0$ kJ/min. La figura muestra cómo varía la temperatura de la muestra con el tiempo.

```plot
alt: "Temperatura en función del tiempo: sube en línea recta de 300 K en 0 min a 350 K en 30 min, se queda en 350 K hasta 50 min y sube en línea recta a 370 K en 70 min."
x: "*t*"
xunit: "min"
y: "*T*"
yunit: "K"
xs: [0, 70]
ys: [300, 370]
xstep: 10
ystep: 10
xticks: {0: "0", 10: "10", 20: "20", 30: "30", 40: "40", 50: "50", 60: "60", 70: "70"}
yticks: {300: "300", 310: "310", 320: "320", 330: "330", 340: "340", 350: "350", 360: "360", 370: "370"}
curves: [{points: [[0, 300], [30, 350], [50, 350], [70, 370]]}]
size: [340, 260]
```

i) Calcula el calor de transformación de fase de la muestra.

ii) Determina el mayor calor específico de la muestra, entre los de los estados de una sola fase en que se puede presentar la sustancia.

- [x] $1{,}0\times10^2\ \mathrm{J/g}$ y $5{,}0\times10^3\ \mathrm{J/(kg.K)}$
- [ ] $1{,}0\times10^2\ \mathrm{J/(g.K)}$ y $5{,}0\ \mathrm{kJ/(kg.K)}$
- [ ] $1{,}0\times10^2\ \mathrm{J/g}$ y $3{,}0\times10^3\ \mathrm{J/(kg.K)}$
- [ ] $1{,}0\times10^2\ \mathrm{J/g}$ y $3{,}0\times10^3\ \mathrm{J/(g.K)}$
- [ ] $1{,}0\times10^2\ \mathrm{J/(g.K)}$ y $5{,}0\ \mathrm{kJ/kg}$

# pistas
1. ¿En qué tramo la muestra recibe calor sin cambiar de temperatura?
2. El calor recibido es la potencia por el tiempo. El calor de transformación es $L=Q/m$ y el calor específico es $c=Q/(m\,\Delta T)$.
3. Antes de calcular, compara las pendientes: donde la temperatura sube más despacio, el calor específico es mayor. Revisa también las unidades de cada opción.

# errores

1. Los números son correctos, pero el calor de transformación no lleva kelvin. La temperatura no cambia durante la transformación.
2. $3{,}0\un{kJ/(kg.K)}$ es el calor específico de la primera fase. Se pide el mayor, el de la segunda.
3. Toma el calor específico de la primera fase, que es el menor. Además, lo da por gramo y no por kilogramo, mil veces más.
4. Los números son correctos, pero las unidades están intercambiadas. Lleva kelvin el calor específico, no el de transformación.

# solución
El horno entrega $P=1{,}0\ \mathrm{kJ/min}$. En un tiempo $\Delta t$ la muestra recibe un calor $Q=P\,\Delta t$. Su masa es $m=0{,}2\ \mathrm{kg}$.

**Paso 1: el cambio de fase.** Entre $30$ y $50\ \mathrm{min}$ la temperatura se queda en $350\ \mathrm K$ aunque la muestra sigue recibiendo calor. Ese calor se gasta en cambiar de fase. En esos $20\ \mathrm{min}$ recibe

$$Q=(1{,}0\ \mathrm{kJ/min})(20\ \mathrm{min})=20\ \mathrm{kJ}$$

El calor de transformación es el calor por unidad de masa:

$$L=\frac Qm=\frac{20\ \mathrm{kJ}}{0{,}2\ \mathrm{kg}}=100\ \mathrm{kJ/kg}$$

Como $1\ \mathrm{kJ/kg}=1\ \mathrm{J/g}$, queda $L=1{,}0\times10^2\ \mathrm{J/g}$.

**Paso 2: los calores específicos.** Hay una sola fase antes de $30\ \mathrm{min}$ y otra después de $50\ \mathrm{min}$. En cada una, $c=\dfrac{Q}{m\,\Delta T}$.

En la primera, $30\ \mathrm{kJ}$ suben la temperatura de $300$ a $350\ \mathrm K$:

$$c_1=\frac{30\ \mathrm{kJ}}{(0{,}2\ \mathrm{kg})(50\ \mathrm K)}=3{,}0\ \mathrm{kJ/(kg.K)}$$

En la segunda, $20\ \mathrm{kJ}$ la suben de $350$ a $370\ \mathrm K$:

$$c_2=\frac{20\ \mathrm{kJ}}{(0{,}2\ \mathrm{kg})(20\ \mathrm K)}=5{,}0\ \mathrm{kJ/(kg.K)}$$

El mayor es $c_2=5{,}0\times10^3\ \mathrm{J/(kg.K)}$.

**Comprobación.** Con la misma potencia, una pendiente menor significa un calor específico mayor. La pendiente es $\frac53\ \mathrm{K/min}$ en el primer tramo y $1\ \mathrm{K/min}$ en el último. La razón entre ellas, $\frac53$, es la misma que entre $c_2$ y $c_1$.

**Error común.** Mirar solo los números. El calor de transformación se mide en energía por masa, sin kelvin, y el calor específico sí lleva kelvin. Dos opciones tienen los números correctos con unidades equivocadas.
