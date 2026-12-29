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

# errores

1. Resta los radios. Con dos esferas casi iguales, el potencial sería infinito.
2. Cuenta dos veces la esfera $B$. Con dos esferas iguales de radio $R$, el denominador tiene que ser $2R$, y aquí sale $3R$.
3. Cuenta dos veces la esfera $A$. Si $R_B$ se hace muy pequeño, toda la carga queda en $A$ y el denominador tiene que ser $R_A$, no $2R_A$.
4. Si $R_B$ se hace muy pequeño, toda la carga queda en $A$ y el denominador tiene que ser $R_A$, no $3R_A$.

# solución
Las esferas y el cable son un solo conductor en equilibrio, así que todos sus puntos tienen el mismo potencial $V$. Sean $Q_A$ y $Q_B$ las cargas de las esferas.

**El potencial de cada esfera.** Una esfera conductora con carga $Q_A$ crea afuera el campo de una carga puntual, y en su superficie el potencial es $Q_A/(4\pi\epsilon_0R_A)$. La otra esfera aporta cerca de $Q_B/(4\pi\epsilon_0d)$, que podemos ignorar porque $d\gg R_A$. Entonces

$$V=\frac{1}{4\pi\epsilon_0}\frac{Q_A}{R_A}=\frac{1}{4\pi\epsilon_0}\frac{Q_B}{R_B}$$

**Las cargas.** Despejamos cada una:

$$Q_A=4\pi\epsilon_0R_AV,\qquad Q_B=4\pi\epsilon_0R_BV$$

**La carga total.** El cable no guarda carga, porque su capacitancia es despreciable. La suma de las dos esferas es entonces toda la carga:

$$Q=Q_A+Q_B=4\pi\epsilon_0\,(R_A+R_B)\,V$$

Despejamos el potencial:

$$V=\frac{1}{4\pi\epsilon_0}\frac{Q}{R_A+R_B}$$

**Comprobación.** Si $R_B\to0$, queda el potencial de una sola esfera de radio $R_A$ con toda la carga. Además, la fórmula no cambia si se intercambian $A$ y $B$, como debe ser.

**Error común.** Repartir la carga por la mitad. Lo que se iguala es el potencial, y por eso la esfera más grande se lleva más carga.
