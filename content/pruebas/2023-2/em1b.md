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

# errores

1. Pone toda la carga en la esfera pequeña. El cable iguala los potenciales, y la grande se lleva $\frac23Q$.
2. Cuenta dos veces la esfera pequeña: $R_A+2R_B=4R_B$. Los radios se suman una vez cada uno.
3. Cuenta dos veces la esfera grande: $2R_A+R_B=5R_B$. Los radios se suman una vez cada uno.
4. Pone toda la carga en la esfera grande. La pequeña también se lleva una parte, $\frac13Q$.

# solución
Las esferas y el cable son un solo conductor en equilibrio, así que todos sus puntos tienen el mismo potencial $V$. Sean $Q_A$ y $Q_B$ las cargas de las esferas.

**El potencial de cada esfera.** Una esfera conductora con carga $Q_A$ crea afuera el campo de una carga puntual, y en su superficie el potencial es $Q_A/(4\pi\epsilon_0R_A)$. La otra esfera aporta cerca de $Q_B/(4\pi\epsilon_0d)$, que podemos ignorar porque $d\gg R_A$. Entonces

$$V=\frac{1}{4\pi\epsilon_0}\frac{Q_A}{R_A}=\frac{1}{4\pi\epsilon_0}\frac{Q_B}{R_B}$$

**El reparto de la carga.** Con $R_A=2R_B$,

$$Q_A=\frac{R_A}{R_B}\,Q_B=2Q_B$$

El cable no guarda carga, porque su capacitancia es despreciable. La suma es entonces toda la carga:

$$Q=Q_A+Q_B=3Q_B\quad\Rightarrow\quad Q_B=\frac Q3$$

**El resultado.** El potencial de la esfera pequeña es el de todo el conjunto:

$$V=\frac{1}{4\pi\epsilon_0}\frac{Q_B}{R_B}=\frac{1}{4\pi\epsilon_0}\frac{Q}{3R_B}$$

**Comprobación.** En la esfera grande, $\dfrac{Q_A}{R_A}=\dfrac{2Q/3}{2R_B}=\dfrac{Q}{3R_B}$, el mismo potencial.

**Error común.** Poner toda la carga en una sola esfera. Eso da $Q/R_B$ o $Q/(2R_B)$, según cuál se elija.
