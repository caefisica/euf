---
title: La corriente en una lámpara unida a un lazo que se cierra
topics: [induccion]
paper: true
---
# pt
![Uma lâmpada R ligada a um fio que forma um laço circular de diâmetro D0. O laço está em uma região retangular onde o campo B entra na página. Na parte de cima do laço, as duas pontas do fio são puxadas para os lados, com velocidade v cada uma.](em6b-espira.svg)

Uma lâmpada de resistência $R$ tem seus terminais conectados por um fio que forma um laço circular de diâmetro inicial $D_0$ em uma região onde há um campo magnético constante de magnitude $B$ e normal ao plano do laço (vide figura). No instante $t=0$, as extremidades do laço são puxadas com velocidades de magnitudes iguais a $v$, diminuindo o diâmetro do laço e mantendo sua forma circular. Enquanto o laço é puxado, o valor da magnitude da corrente que atravessa a lâmpada é:

- [x] $\dfrac{Bv}{R}\left(D_0-\dfrac{2vt}{\pi}\right)$
- [ ] $\dfrac{Bv}{2R}\left(D_0+\dfrac{vt}{\pi}\right)$
- [ ] $\dfrac{Bv}{2R}D_0$
- [ ] $\dfrac{Bv}{R}D_0$
- [ ] $\dfrac{\pi Bv}{2R}D_0$

# es
![Una lámpara R conectada a un cable que forma un lazo circular de diámetro D0. El lazo está en una región rectangular donde el campo B entra en la página. En la parte de arriba del lazo, las dos puntas del cable se jalan hacia los lados, con velocidad v cada una.](em6b-espira.svg)

Una lámpara de resistencia $R$ tiene sus terminales conectados por un cable que forma un lazo circular de diámetro inicial $D_0$ en una región donde hay un campo magnético constante de magnitud $B$ y normal al plano del lazo (mira la figura). En el instante $t=0$ se jalan los extremos del lazo con velocidades de magnitud $v$, lo que reduce el diámetro del lazo y mantiene su forma circular. Mientras se jala el lazo, la magnitud de la corriente que pasa por la lámpara es:

# pistas
1. La corriente es la fem inducida entre $R$. La fem viene de que el área del lazo se reduce.
2. La longitud del lazo baja a razón de $2v$, porque se jala de los dos extremos.
3. Relaciona el cambio de la longitud, $\pi D$, con el cambio del área, $\pi D^2/4$.

# solución
Sea $s=\pi D$ la longitud del lazo. Se jala de los dos extremos, así que $\dot s=-2v$ y

$$s=\pi D_0-2vt\quad\Rightarrow\quad D(t)=D_0-\frac{2vt}{\pi}$$

El área de un círculo de circunferencia $s$ es $s^2/(4\pi)$. El campo es normal al lazo, y la fem vale

$$\left|\mathcal E\right|=B\left|\frac{\dd}{\dd t}\frac{s^2}{4\pi}\right|=B\,\frac{s}{2\pi}\,(2v)=BvD$$

La corriente en la lámpara es $\left|\mathcal E\right|/R$:

$$I=\frac{Bv}{R}\left(D_0-\frac{2vt}{\pi}\right)$$

**Comprobación.** La carga total que pasa mientras el lazo se cierra debe ser el cambio de flujo entre $R$. La corriente baja en línea recta de $BvD_0/R$ a cero en un tiempo $\pi D_0/(2v)$. El área de ese triángulo es $\dfrac{B\pi D_0^2}{4R}$, justo el flujo inicial entre $R$.

**Error común.** Contar un solo extremo. Si la circunferencia perdiera $vt$ en lugar de $2vt$, la corriente inicial saldría la mitad.
