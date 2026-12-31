---
title: Bala que se incrusta en el borde de un disco
topics: [cuerpo-rigido]
---

# pt

Uma bala de massa $m$ é disparada com velocidade $v$ contra um disco homogêneo de massa $M$ e raio $R$, inicialmente parado, que se encontra deitado sobre uma superfície horizontal lisa sem atrito. Suponha que a bala atinja o disco como indicado na figura e fique retida na superfície do disco. Considere que o centro de massa do sistema (disco + bala) após a colisão coincide com o centro do disco. Dado: $I^{CM}_{disco}=\frac12MR^2$.

![Vista de cima de um disco. A bala m vem da esquerda com velocidade v e atinge a borda no ponto cujo raio forma 30° com a direção de v](mc1-disco.svg)

(a) Qual é a velocidade do centro do disco após a colisão?

(b) Qual é a velocidade angular do sistema (disco + bala) após a colisão?

(c) Qual é a variação de energia do sistema devido à colisão?

# es

Una bala de masa $m$ se dispara con velocidad $v$ contra un disco homogéneo de masa $M$ y radio $R$, inicialmente en reposo, que está acostado sobre una superficie horizontal lisa sin roce. Supón que la bala golpea el disco como se indica en la figura y queda retenida en la superficie del disco. Considera que el centro de masa del sistema (disco + bala) después del choque coincide con el centro del disco. Dato: $I^{CM}_{disco}=\frac12MR^2$.

![Vista desde arriba de un disco. La bala m viene de la izquierda con velocidad v y golpea el borde en el punto cuyo radio forma 30° con la dirección de v](mc1-disco.svg)

(a) ¿Cuál es la velocidad del centro del disco después del choque?

(b) ¿Cuál es la velocidad angular del sistema (disco + bala) después del choque?

(c) ¿Cuál es la variación de energía del sistema debida al choque?

# pistas

(a) No hay fuerzas externas horizontales. ¿Qué se conserva?

(b) El momento angular de la bala respecto al centro es $mv$ por la distancia del centro a su recta de movimiento.

(c) Después del choque hay energía de traslación y de rotación.

# resultados

(a) $V=\dfrac m{M+m}\,v$, en la dirección de la bala

(b) $\omega=\dfrac{mv}{(M+2m)R}$, en sentido horario

(c) $\Delta E=-\dfrac{mv^2}2\bigg[1-\dfrac m{M+m}\allowbreak-\dfrac m{2(M+2m)}\bigg]$

# solución

(a) **Momento lineal.** La superficie no tiene roce, así que se conserva:

$$mv=(M+m)V\;\Rightarrow\;V=\frac m{M+m}\,v$$

(b) **Momento angular antes.** Respecto al centro del disco, la recta de la bala pasa a una distancia $R\sin30°=R/2$:

$$L=mv\,\frac R2$$

**Momento de inercia después.** La bala queda en el borde:

$$I=\frac12MR^2+mR^2=\frac12(M+2m)R^2$$

**Conservación.** Con el centro de masa en el centro del disco, $L=I\omega$:

$$\omega=\frac{mvR/2}{\frac12(M+2m)R^2}=\frac{mv}{(M+2m)R}$$

La bala golpea por encima del centro y va hacia la derecha: el giro es horario.

(c) **Energía después.** Traslación:

$$\frac12(M+m)V^2=\frac{mv^2}2\,\frac m{M+m}$$

Rotación:

$$\frac12I\omega^2=\frac{m^2v^2}{4(M+2m)}=\frac{mv^2}2\,\frac m{2(M+2m)}$$

**Variación.** Se resta la energía inicial $\frac12mv^2$:

$$\Delta E=-\frac{mv^2}2\bigg[1-\frac m{M+m}\allowbreak-\frac m{2(M+2m)}\bigg]$$

Es negativa: la bala pierde energía al incrustarse.

**Aproximación.** Poner el centro de masa en el centro del disco vale si $m\ll M$. Entonces $V\approx mv/M$, $\omega\approx mv/MR$ y se pierde casi toda la energía.
