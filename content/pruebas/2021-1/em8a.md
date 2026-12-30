---
title: Vector de Poynting a partir del campo magnético
topics: [ondas]
paper: false
---
# pt
Numa determinada região do espaço longe de quaisquer cargas e correntes há um campo magnético de intensidade $B_0\cos(k(x-ct))$ que está na direção $z$ de um sistema de coordenadas. $B_0$ e $k$ são constantes e $c$ é a velocidade da luz no vácuo.

A intensidade e a direção do vetor de Poynting correspondente são, respectivamente,

- [x] $(c/\mu_0)(B_0)^2\cos^2(k(x-ct))$ e $x$
- [ ] $-(c/\mu_0)(B_0)^2\cos^2(k(x-ct))$ e $y$
- [ ] $(c/\mu_0)(B_0)^2$ $\sen(k(x-ct))\cos(k(x-ct))$ e $x$
- [ ] $-(c/\mu_0)(B_0)^2$ $\sen(k(x-ct))\cos(k(x-ct))$ e $y$
- [ ] $0$

# es
En una región del espacio lejos de toda carga y corriente hay un campo magnético de intensidad $B_0\cos(k(x-ct))$ en la dirección $z$ de un sistema de coordenadas. $B_0$ y $k$ son constantes y $c$ es la velocidad de la luz en el vacío.

La intensidad y la dirección del vector de Poynting correspondiente son, respectivamente,

- [x] $(c/\mu_0)(B_0)^2\cos^2(k(x-ct))$ y $x$
- [ ] $-(c/\mu_0)(B_0)^2\cos^2(k(x-ct))$ e $y$
- [ ] $(c/\mu_0)(B_0)^2$ $\sen(k(x-ct))\cos(k(x-ct))$ y $x$
- [ ] $-(c/\mu_0)(B_0)^2$ $\sen(k(x-ct))\cos(k(x-ct))$ e $y$
- [ ] $0$

# pistas
1. El argumento $x-ct$ dice hacia dónde viaja la onda. ¿Hacia dónde viaja la energía?
2. En una onda plana en el vacío, $\mathbf E$ y $\mathbf B$ están en fase, son perpendiculares y $E=cB$.
3. El vector de Poynting es $\mathbf S=\dfrac{1}{\mu_0}\mathbf E\times\mathbf B$.

# errores

1. $y$ es la dirección de $\mathbf E$. La energía avanza con la onda, y $\cos(k(x-ct))$ se mueve hacia $+x$.
2. Supone que $\mathbf E$ y $\mathbf B$ están desfasados $90^\circ$. En una onda que viaja por el vacío van en fase, y el producto es $\cos^2$.
3. Supone que $\mathbf E$ y $\mathbf B$ están desfasados $90^\circ$. Además, da la dirección de $\mathbf E$ en lugar de la de propagación.
4. Un campo magnético que varía en el tiempo va acompañado de un campo eléctrico. La onda transporta energía aunque no haya cargas cerca.

# solución
**La propagación.** El campo depende de $x$ y $t$ solo a través de $x-ct$. Para seguir un punto de fase fija hay que cumplir $x-ct=\text{cte.}$, es decir, $x$ aumenta con velocidad $c$. La onda viaja hacia $+x$.

**El campo eléctrico.** En una onda plana en el vacío, $\mathbf E$ y $\mathbf B$ son perpendiculares entre sí y a la propagación, están en fase, y $E=cB$. El producto $\mathbf E\times\mathbf B$ apunta hacia donde viaja la onda. Con $\mathbf B$ en $\hat z$, eso pide $\mathbf E$ en $\hat y$, porque $\hat y\times\hat z=\hat x$:

$$\mathbf E=cB_0\cos(k(x-ct))\,\hat y$$

**El vector de Poynting.**

$$\mathbf S=\frac1{\mu_0}\,\mathbf E\times\mathbf B=\frac{cB_0^2}{\mu_0}\cos^2(k(x-ct))\,\hat x$$

Su intensidad es $\frac c{\mu_0}B_0^2\cos^2(k(x-ct))$ y su dirección es $x$. Nunca es negativa: la energía siempre avanza hacia $+x$.

**Comprobación.** La ley de Faraday pide $\frac{\partial E_y}{\partial x}=-\frac{\partial B_z}{\partial t}$. A la izquierda sale $-ckB_0\sen(k(x-ct))$. A la derecha, $\frac{\partial B_z}{\partial t}=+ckB_0\sen(k(x-ct))$, y con el signo menos queda lo mismo.

**Error común.** Creer que $\mathbf E$ y $\mathbf B$ están desfasados $90^\circ$. De ahí sale el producto $\sen\cdot\cos$ de otras opciones. Eso pasa en una onda estacionaria, no en una que viaja por el vacío.
