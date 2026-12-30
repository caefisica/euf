---
title: Intensidad de una onda a partir de su campo magnético
topics: [ondas]
paper: false
---
# pt
Numa determinada região do espaço longe de quaisquer cargas e correntes há um campo magnético de intensidade $B_0\cos(k(x-ct))$ que aponta na direção $z$ de um sistema de coordenadas. $B_0$ e $k$ são constantes e $c$ é a velocidade da luz no vácuo.

A intensidade luminosa total é

- [x] em média igual a $c(B_0)^2/(2\mu_0)$ e a onda eletromagnética se propaga na direção $x$
- [ ] em média igual a $c(B_0)^2/(2\mu_0)$ e a onda eletromagnética se propaga na direção $-y$
- [ ] em média igual a $c(B_0)^2/(2\mu_0)$ e a onda eletromagnética se propaga na direção $z$
- [ ] em média igual a zero e instantaneamente igual a $c(B_0)^2\sen(2k(x-ct))/(2\mu_0)$
- [ ] nula tanto em média quanto instantaneamente

# es
En una región del espacio lejos de toda carga y corriente hay un campo magnético de intensidad $B_0\cos(k(x-ct))$ que apunta en la dirección $z$ de un sistema de coordenadas. $B_0$ y $k$ son constantes y $c$ es la velocidad de la luz en el vacío.

La intensidad luminosa total es

- [x] en promedio igual a $c(B_0)^2/(2\mu_0)$ y la onda electromagnética se propaga en la dirección $x$
- [ ] en promedio igual a $c(B_0)^2/(2\mu_0)$ y la onda electromagnética se propaga en la dirección $-y$
- [ ] en promedio igual a $c(B_0)^2/(2\mu_0)$ y la onda electromagnética se propaga en la dirección $z$
- [ ] en promedio igual a cero e instantáneamente igual a $c(B_0)^2\sen(2k(x-ct))/(2\mu_0)$
- [ ] nula tanto en promedio como en cada instante

# pistas
1. El argumento $x-ct$ dice hacia dónde viaja la onda.
2. La intensidad es el promedio del módulo de $\mathbf S=\dfrac{1}{\mu_0}\mathbf E\times\mathbf B$. En el vacío $E=cB$, y los dos campos están en fase.
3. ¿Cuál es el promedio de $\cos^2$ en un período?

# errores

1. El promedio es correcto, pero $\cos(k(x-ct))$ avanza hacia $+x$. El eje $y$ es el del campo eléctrico.
2. El promedio es correcto, pero $z$ es la dirección de $\mathbf B$. La onda avanza en dirección perpendicular a los dos campos.
3. Supone que $\mathbf E$ y $\mathbf B$ están desfasados $90^\circ$, como en una onda estacionaria. En una que viaja van en fase, y el promedio no es cero.
4. La onda transporta energía aunque no haya cargas cerca. La intensidad va con $\cos^2$, que nunca es negativo y tiene promedio $\frac12$.

# solución
**La propagación.** El campo depende de $x$ y $t$ solo a través de $x-ct$. Para seguir un punto de fase fija hay que cumplir $x-ct=\text{cte.}$, es decir, $x$ aumenta con velocidad $c$. La onda viaja hacia $+x$.

**El campo eléctrico.** En una onda plana en el vacío, $\mathbf E$ y $\mathbf B$ son perpendiculares entre sí y a la propagación, están en fase, y $E=cB$. El producto $\mathbf E\times\mathbf B$ apunta hacia donde viaja la onda. Con $\mathbf B$ en $\hat z$, eso pide $\mathbf E$ en $\hat y$, porque $\hat y\times\hat z=\hat x$:

$$\mathbf E=cB_0\cos(k(x-ct))\,\hat y$$

**El vector de Poynting.**

$$\mathbf S=\frac1{\mu_0}\,\mathbf E\times\mathbf B=\frac{cB_0^2}{\mu_0}\cos^2(k(x-ct))\,\hat x$$

**La intensidad.** Es el promedio en el tiempo del módulo de $\mathbf S$. Como $\cos^2\alpha=\frac{1+\cos2\alpha}2$ y el promedio de $\cos2\alpha$ en un período es cero, el promedio de $\cos^2$ es $\frac12$:

$$I=\mean S=\frac{cB_0^2}{2\mu_0}$$

La onda se propaga en la dirección $x$.

**Comprobación.** La densidad media de energía de la onda es $\mean u=\frac{B_0^2}{2\mu_0}$, mitad eléctrica y mitad magnética. Esa energía avanza con velocidad $c$, y $c\mean u$ da la misma intensidad.

**Error común.** Creer que $\mathbf E$ y $\mathbf B$ están desfasados $90^\circ$. El producto sería $\sen\cdot\cos=\frac12\sen(2k(x-ct))$, con promedio nulo, y de ahí sale una de las opciones. Eso pasa en una onda estacionaria, no en una que viaja por el vacío.
