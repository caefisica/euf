---
title: Dos esferas conductoras unidas, una del doble de radio
topics: [electrostatica]
paper: false
---
# pt
Duas esferas condutoras, com raios iguais a $R_A$ e $R_B$, onde $R_A=2R_B$, estão ligadas por um fio metálico com capacitância desprezível. A distância entre os centros das esferas é $d$, onde $d\gg R_A$. O sistema possui uma carga líquida total $Q$, distribuída entre as esferas. Qual é o potencial elétrico $V$ na superfície das esferas em termos de $Q$? Assuma $V=0$ no infinito.

- [x] $V=\dfrac{1}{4\pi\epsilon_0}\dfrac{Q}{(3R_B)}$
- [ ] $V=\dfrac{1}{4\pi\epsilon_0}\dfrac{Q}{R_B}$
- [ ] $V=\dfrac{1}{4\pi\epsilon_0}\dfrac{Q}{(4R_B)}$
- [ ] $V=\dfrac{1}{4\pi\epsilon_0}\dfrac{Q}{(5R_B)}$
- [ ] $V=\dfrac{1}{4\pi\epsilon_0}\dfrac{Q}{(2R_B)}$

# es
Dos esferas conductoras de radios $R_A$ y $R_B$, con $R_A=2R_B$, están unidas por un cable metálico de capacitancia despreciable. La distancia entre los centros de las esferas es $d$, con $d\gg R_A$. El sistema tiene una carga neta total $Q$, repartida entre las esferas. ¿Cuál es el potencial eléctrico $V$ en la superficie de las esferas en términos de $Q$? Toma $V=0$ en el infinito.

# pistas
1. El cable une a los dos conductores. ¿Qué magnitud tienen igual, la carga o el potencial?
2. Como $d\gg R_A$, cada esfera se comporta como si estuviera sola: $V=\dfrac{1}{4\pi\epsilon_0}\dfrac{q}{R}$.
3. Con el mismo potencial, la carga es proporcional al radio. Reparte $Q$ en esa proporción.

# solución
El cable iguala los potenciales. Las esferas están muy lejos una de la otra, así que el potencial de cada una se debe solo a su propia carga:

$$\frac{Q_A}{R_A}=\frac{Q_B}{R_B}\quad\Rightarrow\quad Q_A=2Q_B$$

Como $Q_A+Q_B=Q$, la esfera pequeña tiene $Q_B=Q/3$. Su potencial es el de todo el conjunto:

$$V=\frac{1}{4\pi\epsilon_0}\frac{Q_B}{R_B}=\frac{1}{4\pi\epsilon_0}\frac{Q}{3R_B}$$

**Comprobación.** En la esfera grande, $\dfrac{Q_A}{R_A}=\dfrac{2Q/3}{2R_B}=\dfrac{Q}{3R_B}$, el mismo potencial.

**Error común.** Poner toda la carga en una sola esfera. Eso da $Q/R_B$ o $Q/(2R_B)$, según cuál se elija.
