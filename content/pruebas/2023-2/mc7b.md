---
title: Partícula en una barra que gira, con fuerza en y
topics: [lagrange]
paper: false
---
# pt
Uma barra muito longa e de massa desprezível se movimenta no plano $xy$. A barra está conectada à origem $O$ e gira com uma velocidade angular constante $\boldsymbol\omega=\omega\hat z$, como indicado na figura abaixo. Uma partícula de massa $m$ pode se movimentar sem atrito ao longo da barra sob a ação da força $\mathbf F=b\hat y$, onde $b$ é uma constante positiva. Determine a lagrangiana da partícula em termos da coordenada polar $r$.

![Uma barra sai da origem O e forma um ângulo θ com o eixo x. A partícula de massa m está sobre a barra, à distância r da origem.](mc7a-barra.svg)

- [x] $L=\frac12m\left(\dot r^2+r^2\omega^2\right)$ $+\,br\sen(\omega t)$
- [ ] $L=\frac12m\left(\dot r^2+r^2\omega^2\right)$ $-\,br\cos(\omega t)$
- [ ] $L=\frac12m\left(\dot r^2+r^2\omega^2\right)$ $-\,br\sen(\omega t)$
- [ ] $L=\frac12m\dot r^2+br\cos(\omega t)$
- [ ] $L=\frac12m\dot r^2+br\sen(\omega t)$

# es
Una barra muy larga y de masa despreciable se mueve en el plano $xy$. La barra está unida al origen $O$ y gira con velocidad angular constante $\boldsymbol\omega=\omega\hat z$, como indica la figura. Una partícula de masa $m$ puede moverse sin roce a lo largo de la barra bajo la acción de la fuerza $\mathbf F=b\hat y$, donde $b$ es una constante positiva. Determina el lagrangiano de la partícula en términos de la coordenada polar $r$.

![Una barra sale del origen O y forma un ángulo θ con el eje x. La partícula de masa m está sobre la barra, a una distancia r del origen.](mc7a-barra.svg)

# pistas
1. La barra impone $\theta=\omega t$. Solo queda una coordenada libre, $r$.
2. La partícula también se mueve de lado, arrastrada por la barra. La energía cinética debe incluir esa velocidad.
3. La fuerza es constante, así que viene de una energía potencial. Usa $F_y=-\dfrac{\partial U}{\partial y}$ y cuida el signo.

# errores

1. Es el lagrangiano de una fuerza $-b\hat x$. El coseno da la coordenada $x$, y esta fuerza actúa a lo largo de $y$.
2. Toma $U=+by$, como con el peso, y eso corresponde a una fuerza $-b\hat y$. Con $\mathbf F=b\hat y$, la energía potencial es $-by$.
3. Olvida el término $r^2\omega^2$, la energía cinética de girar con la barra. Además, usa $x$ en lugar de $y$.
4. Olvida el término $r^2\omega^2$. La partícula también se mueve de lado, porque la barra la arrastra al girar.

# solución
El lagrangiano es $L=T-U$. Se escriben las dos energías con la única coordenada libre, $r$.

**Ligadura.** La barra fija el ángulo: $\theta=\omega t$, si está sobre el eje $x$ en $t=0$. La posición de la partícula es

$$x=r\cos(\omega t),\qquad y=r\sen(\omega t)$$

**Energía cinética.** Se derivan las dos en el tiempo:

$$\dot x=\dot r\cos(\omega t)-r\omega\sen(\omega t)$$

$$\dot y=\dot r\sen(\omega t)+r\omega\cos(\omega t)$$

Al sumar los cuadrados, los términos cruzados se cancelan y $\cos^2+\sen^2=1$:

$$\dot x^2+\dot y^2=\dot r^2+r^2\omega^2$$

$$T=\frac12m\left(\dot r^2+r^2\omega^2\right)$$

**Energía potencial.** La fuerza es constante y cumple $F_y=-\partial U/\partial y=b$. Al integrar, con $U=0$ en el origen,

$$U=-by=-br\sen(\omega t)$$

La fuerza de la barra es perpendicular a ella. Mantiene la ligadura y no entra en $L$.

**Lagrangiano.**

$$L=\frac12m\left(\dot r^2+r^2\omega^2\right)+br\sen(\omega t)$$

**Comprobación.** La ecuación de Lagrange da $m\ddot r=mr\omega^2+b\sen(\omega t)$. Son la fuerza centrífuga y la componente de $\mathbf F$ a lo largo de la barra.

**Error común.** Copiar el signo del peso, $U=+mgy$. El peso apunta hacia $-\hat y$, pero esta fuerza apunta hacia $+\hat y$ y su energía potencial es $-by$.
