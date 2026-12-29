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

# errores

1. Crece con el tiempo, como si el lazo se agrandara. Al jalar los extremos el lazo se achica, y la corriente baja con él.
2. Cuenta un solo extremo: la circunferencia pierde $2vt$, no $vt$. Además, solo valdría en $t=0$.
3. Solo vale en $t=0$. El lazo se achica y la corriente baja con él.
4. Supone que el diámetro se reduce con velocidad $v$. Lo que se reduce a $2v$ es la circunferencia, y el diámetro baja a $2v/\pi$.

# solución
El área del lazo se achica y con ella el flujo magnético. La ley de Faraday da la fem, $\left|\mathcal E\right|=\left|\dd\Phi/\dd t\right|$, y la ley de Ohm, la corriente.

**La longitud del lazo.** Sea $s=\pi D$ la circunferencia. Cada extremo saca del lazo una longitud $vt$ de cable, y son dos:

$$s=\pi D_0-2vt\quad\Rightarrow\quad D(t)=\frac s\pi=D_0-\frac{2vt}{\pi}$$

La longitud disminuye con rapidez $\left|\dot s\right|=2v$.

**El flujo.** El radio del círculo es $s/(2\pi)$, así que su área es

$$\pi\left(\frac{s}{2\pi}\right)^2=\frac{s^2}{4\pi}$$

El campo es normal al lazo, y el flujo es $\Phi=Bs^2/(4\pi)$.

**La fem.** Al derivar, $s^2$ da $2s\dot s$. Después usamos $s=\pi D$:

$$\left|\mathcal E\right|=\frac{B}{4\pi}\,2s\left|\dot s\right|=\frac{Bs}{2\pi}\,(2v)=\frac{Bvs}{\pi}=BvD$$

**La corriente.** El cable no tiene resistencia apreciable, así que $I=\left|\mathcal E\right|/R$:

$$I=\frac{Bv}{R}\left(D_0-\frac{2vt}{\pi}\right)$$

**Comprobación.** La carga total que pasa mientras el lazo se cierra debe ser el cambio de flujo entre $R$. La corriente baja en línea recta de $BvD_0/R$ a cero en un tiempo $\pi D_0/(2v)$. El área de ese triángulo es $\dfrac{B\pi D_0^2}{4R}$, justo el flujo inicial entre $R$.

**Error común.** Contar un solo extremo. Si la circunferencia perdiera $vt$ en lugar de $2vt$, la corriente inicial saldría la mitad.
