---
title: Un lazo que se cierra en un campo magnético
topics: [induccion]
paper: true
---
# pt
![Uma lâmpada R ligada a um fio que forma um laço circular de diâmetro D0. O laço está em uma região retangular onde o campo B entra na página. Na parte de cima do laço, as duas pontas do fio são puxadas para os lados, com velocidade v cada uma.](em6a-espira.svg)

Uma lâmpada de resistência $R$ tem seus terminais conectados por um fio que forma um laço circular de diâmetro inicial $D_0$ em uma região onde há um campo magnético constante de magnitude $B$ (vide figura). No instante $t=0$, as extremidades do laço são puxadas com velocidades de magnitudes iguais a $v$, diminuindo o diâmetro do laço e mantendo sua forma circular. Enquanto o laço é puxado, a diferença de potencial entre os terminais da lâmpada, em módulo, é:

- [x] $Bv\left(D_0-\dfrac{2vt}{\pi}\right)$
- [ ] $\dfrac{Bv}{2}\left(D_0+\dfrac{vt}{\pi}\right)$
- [ ] $\dfrac{Bv}{2}D_0$
- [ ] $BvD_0$
- [ ] $\dfrac{\pi Bv}{2}D_0$

# es
![Una lámpara R conectada a un cable que forma un lazo circular de diámetro D0. El lazo está en una región rectangular donde el campo B entra en la página. En la parte de arriba del lazo, las dos puntas del cable se jalan hacia los lados, con velocidad v cada una.](em6a-espira.svg)

Una lámpara de resistencia $R$ tiene sus terminales conectados por un cable que forma un lazo circular de diámetro inicial $D_0$ en una región donde hay un campo magnético constante de magnitud $B$ (mira la figura). En el instante $t=0$ se jalan los extremos del lazo con velocidades de magnitud $v$, lo que reduce el diámetro del lazo y mantiene su forma circular. Mientras se jala el lazo, la diferencia de potencial entre los terminales de la lámpara, en módulo, es:

# pistas
1. El campo no cambia. Lo que cambia es el área del lazo, y con ella el flujo.
2. Cada extremo saca del lazo una longitud $vt$ de cable. ¿Cuánto mide la circunferencia en el instante $t$?
3. Con $D(t)$, escribe $\Phi=B\,\dfrac{\pi D^2}{4}$ y deriva.

# errores

1. Crece con el tiempo, como si el lazo se agrandara. Al jalar los extremos el lazo se achica, y la fem baja con él.
2. Cuenta un solo extremo: la circunferencia pierde $2vt$, no $vt$. Además, solo valdría en $t=0$.
3. Solo vale en $t=0$. El lazo se achica y la fem baja con él.
4. Supone que el diámetro se reduce con velocidad $v$. Lo que se reduce a $2v$ es la circunferencia, y el diámetro baja a $2v/\pi$.

# solución
El área del lazo se achica y con ella el flujo magnético. La ley de Faraday da la fem, $\left|\mathcal E\right|=\left|\dd\Phi/\dd t\right|$. Hace falta saber cómo cambia el diámetro $D(t)$.

**El diámetro.** Cada extremo saca del lazo una longitud $vt$ de cable. Son dos, así que la circunferencia pierde $2vt$:

$$\pi D=\pi D_0-2vt\quad\Rightarrow\quad D(t)=D_0-\frac{2vt}{\pi}$$

Su derivada es constante:

$$\frac{\dd D}{\dd t}=-\frac{2v}{\pi}$$

**La fem.** El campo es perpendicular al lazo, de área $\pi D^2/4$, así que el flujo es $\Phi=B\pi D^2/4$. Al derivar, $D^2$ da $2D\,\dfrac{\dd D}{\dd t}$:

$$\left|\frac{\dd\Phi}{\dd t}\right|=\frac{\pi B}{4}\,2D\left|\frac{\dd D}{\dd t}\right|=\frac{\pi BD}{2}\cdot\frac{2v}{\pi}=BvD$$

El cable no tiene resistencia apreciable, así que toda la fem aparece en la lámpara:

$$\left|\mathcal E\right|=Bv\left(D_0-\frac{2vt}{\pi}\right)$$

**Comprobación.** Se anula en $t=\pi D_0/(2v)$. En ese momento los extremos ya sacaron $2vt=\pi D_0$, toda la circunferencia inicial, y no queda lazo.

**Error común.** Responder $BvD_0$ solo vale en $t=0$. El lazo se achica y la fem baja con él.
