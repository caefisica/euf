---
title: Señales de radio de un satélite que se aleja
topics: [relatividad]
paper: false
---
# pt
Um satélite se afasta da Terra com uma velocidade constante de $0{,}60c$. Em seu próprio referencial, o satélite emite um sinal de rádio a cada $2{,}0\un{s}$ em direção a um observatório na Terra. Qual o período do sinal medido pelo observatório?

- [x] $4{,}0\un{s}$
- [ ] $2{,}0\un{s}$
- [ ] $8{,}0\un{s}$
- [ ] $1{,}0\un{s}$
- [ ] $3{,}0\un{s}$

# es
Un satélite se aleja de la Tierra con una velocidad constante de $0{,}60c$. En su propio sistema de referencia, el satélite emite una señal de radio cada $2{,}0\un{s}$ hacia un observatorio en la Tierra. ¿Cuál es el período de la señal que mide el observatorio?

# pistas
1. Hay dos efectos: el reloj del satélite va lento y cada señal parte de más lejos que la anterior.
2. Los dos juntos son el efecto Doppler relativista. Si la fuente se aleja, el período aumenta.

# errores

1. Es el período en el sistema del satélite. No cuenta la dilatación del tiempo ni que cada señal sale desde más lejos.
2. Olvida la raíz cuadrada: multiplica por $\frac{1{,}6}{0{,}4}=4$ en lugar de $\sqrt4=2$.
3. Es el período si el satélite se acercara. Al alejarse, las señales llegan más espaciadas, no más juntas.
4. Es menor que el valor correcto. El camino extra ya da $2{,}0\cdot1{,}6=3{,}2\un{s}$ sin relatividad, y la dilatación del tiempo lo aumenta.

# solución
Es el efecto Doppler relativista. Dos efectos alargan el período: la dilatación del tiempo y el camino extra de cada señal. Sea $T_0=2{,}0\un{s}$ el período en el satélite, $\beta=v/c$ y $\gamma=1/\sqrt{1-\beta^2}$.

**Dilatación del tiempo.** En el sistema de la Tierra, entre la emisión de dos señales pasa un tiempo $\gamma T_0$.

**Camino extra.** En ese tiempo el satélite se aleja $v\gamma T_0$. La segunda señal viaja a $c$ y tarda $v\gamma T_0/c=\beta\gamma T_0$ más en llegar.

**Período medido.** Es la suma de los dos tiempos:

$$T=\gamma T_0+\beta\gamma T_0=\gamma T_0(1+\beta)$$

Como $1-\beta^2=(1-\beta)(1+\beta)$, un factor $\sqrt{1+\beta}$ se cancela:

$$T=T_0\,\frac{1+\beta}{\sqrt{(1-\beta)(1+\beta)}}=T_0\sqrt{\frac{1+\beta}{1-\beta}}$$

Con $\beta=0{,}60$:

$$T=2{,}0\un{s}\,\sqrt{\frac{1{,}6}{0{,}4}}=2{,}0\un{s}\cdot2=4{,}0\un{s}$$

**Error común.** Usar solo la dilatación del tiempo da $\gamma T_0=2{,}5\un{s}$. Falta el camino extra de cada señal.
