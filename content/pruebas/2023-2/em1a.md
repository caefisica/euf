---
title: Dos esferas conductoras unidas por un cable
topics: [electrostatica]
paper: false
---
# pt
Duas esferas condutoras, com raios iguais a $R_A$ e $R_B$, onde $R_A>R_B$, estão ligadas por um fio metálico com capacitância desprezível. A distância entre os centros das esferas é $d$, onde $d\gg R_A$. O sistema possui uma carga líquida total $Q$, distribuída entre as esferas. Qual é o potencial elétrico $V$ na superfície das esferas em termos de $Q$? Assuma $V=0$ no infinito.

- [x] $V=\dfrac{1}{4\pi\epsilon_0}\dfrac{Q}{(R_A+R_B)}$
- [ ] $V=\dfrac{1}{4\pi\epsilon_0}\dfrac{Q}{(R_A-R_B)}$
- [ ] $V=\dfrac{1}{4\pi\epsilon_0}\dfrac{Q}{(R_A+2R_B)}$
- [ ] $V=\dfrac{1}{4\pi\epsilon_0}\dfrac{Q}{(2R_A+R_B)}$
- [ ] $V=\dfrac{1}{4\pi\epsilon_0}\dfrac{Q}{(3R_A-R_B)}$

# es
Dos esferas conductoras de radios $R_A$ y $R_B$, con $R_A>R_B$, están unidas por un cable metálico de capacitancia despreciable. La distancia entre los centros de las esferas es $d$, con $d\gg R_A$. El sistema tiene una carga neta total $Q$, repartida entre las esferas. ¿Cuál es el potencial eléctrico $V$ en la superficie de las esferas en términos de $Q$? Toma $V=0$ en el infinito.

# pistas
1. El cable une a los dos conductores. ¿Qué magnitud tienen igual, la carga o el potencial?
2. Como $d\gg R_A$, cada esfera se comporta como si estuviera sola: $V=\dfrac{1}{4\pi\epsilon_0}\dfrac{q}{R}$.
3. Despeja la carga de cada esfera en función de $V$ y suma.

# solución
El cable iguala los potenciales. Las esferas están muy lejos una de la otra, así que el potencial de cada una se debe solo a su propia carga:

$$V=\frac{1}{4\pi\epsilon_0}\frac{Q_A}{R_A}=\frac{1}{4\pi\epsilon_0}\frac{Q_B}{R_B}$$

Entonces $Q_A=4\pi\epsilon_0R_AV$ y $Q_B=4\pi\epsilon_0R_BV$. La suma es la carga total:

$$Q=4\pi\epsilon_0\,(R_A+R_B)\,V$$

$$V=\frac{1}{4\pi\epsilon_0}\frac{Q}{R_A+R_B}$$

**Comprobación.** Si $R_B\to0$, queda el potencial de una sola esfera de radio $R_A$ con toda la carga. Además, la fórmula no cambia si se intercambian $A$ y $B$, como debe ser.

**Error común.** Repartir la carga por la mitad. Lo que se iguala es el potencial, y por eso la esfera más grande se lleva más carga.
