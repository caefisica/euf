---
title: Una partícula sobre una barra que gira
topics: [lagrange, no-inerciales]
---

# pt

Uma barra longa e de massa desprezível movimenta-se no plano $xy$ girando em torno do eixo $z$ com velocidade angular constante $\omega$, como mostrado na figura abaixo. Uma partícula de massa $m$ pode deslizar sem atrito ao longo da barra, e sofre a ação de uma força externa $\vec F=m\gamma\hat x$, sendo $\gamma$ uma constante positiva.

![Barra que parte da origem O e forma um ângulo θ com o eixo x. A partícula m está a uma distância r de O e a força F aponta no sentido de x.](mc2-barra.svg)

(a) Determine a energia potencial $V(\vec r)$ associada à força $\vec F$. Considere a origem O como sendo o ponto de energia potencial nula.

(b) Determine a equação do vínculo em termos das coordenadas polares, $r$ e $\theta$, e do tempo $t$. Qual é a origem física da correspondente força de vínculo?

(c) Escreva a Lagrangiana da partícula em termos da coordenada $r$, da sua derivada temporal $\dot r$, e do tempo $t$. Em seguida, determine a correspondente equação de movimento.

(d) Considere o caso em que $\gamma=0$ e determine a solução geral da equação de movimento calculada no item (c). Em seguida, determine a componente radial $r(t)$ da posição da partícula em função do tempo. Inicialmente, $r(t=0)=a$ e $\dot r(t=0)=0$.

# es

Una barra larga y de masa despreciable gira en el plano $xy$ alrededor del eje $z$ con velocidad angular constante $\omega$, como muestra la figura. Una partícula de masa $m$ puede deslizarse sin fricción a lo largo de la barra, y sobre ella actúa una fuerza externa $\vec F=m\gamma\hat x$, donde $\gamma$ es una constante positiva.

![Barra que sale del origen O y forma un ángulo θ con el eje x. La partícula m está a una distancia r de O y la fuerza F apunta en el sentido de x.](mc2-barra.svg)

(a) Determina la energía potencial $V(\vec r)$ asociada a la fuerza $\vec F$. Toma el origen O como punto de energía potencial nula.

(b) Determina la ecuación de la ligadura en términos de las coordenadas polares, $r$ y $\theta$, y del tiempo $t$. ¿Cuál es el origen físico de la fuerza de ligadura correspondiente?

(c) Escribe la lagrangiana de la partícula en términos de la coordenada $r$, de su derivada temporal $\dot r$ y del tiempo $t$. Luego determina la ecuación de movimiento correspondiente.

(d) Considera el caso $\gamma=0$ y determina la solución general de la ecuación de movimiento de la parte (c). Luego determina la componente radial $r(t)$ de la posición de la partícula en función del tiempo. Inicialmente, $r(t=0)=a$ y $\dot r(t=0)=0$.

# pistas

(a) $\vec F=-\nabla V$, y la fuerza es constante.

(b) La barra gira con velocidad angular constante: ¿cuánto vale $\theta$ en el instante $t$?

(c) En polares, $v^2=\dot r^2+r^2\dot\theta^2$. La ligadura fija $\dot\theta$.

(d) Prueba $r=e^{\lambda t}$. ¿Qué valores de $\lambda$ sirven?

# resultados

(a) $V=-m\gamma x=-m\gamma r\cos\theta$

(b) $\theta-\omega t=0$, si la barra está sobre el eje $x$ en $t=0$. Tu respuesta debe decir que la fuerza de ligadura es la normal que la barra ejerce sobre la partícula, perpendicular a la barra.

(c) $L=\dfrac m2\left(\dot r^2+\omega^2r^2\right)+m\gamma r\cos\omega t$

$$\ddot r-\omega^2r=\gamma\cos\omega t$$

(d) $r(t)=Ae^{\omega t}+Be^{-\omega t}$ y, con las condiciones iniciales, $r(t)=a\cosh\omega t$.

# solución

(a) La fuerza solo tiene componente $x$ y es constante:

$$-\frac{\partial V}{\partial x}=m\gamma$$

$$V=-m\gamma x+C$$

Como $V=0$ en el origen, $C=0$. En polares, $x=r\cos\theta$:

$$V(\vec r)=-m\gamma r\cos\theta$$

(b) **Ecuación.** La barra gira con $\dot\theta=\omega$ constante. Medimos el tiempo desde que la barra está sobre el eje $x$:

$$\theta-\omega t=0$$

Si empezara en otro ángulo $\theta_0$, sería $\theta-\omega t-\theta_0=0$.

**Fuerza.** Es la normal: el contacto con la barra empuja a la partícula para que gire con ella. Como no hay fricción, es perpendicular a la barra. Hace trabajo sobre la partícula, porque la barra se mueve.

(c) **Lagrangiana.** Con $\dot\theta=\omega$, la energía cinética es

$$K=\frac m2\left(\dot r^2+r^2\dot\theta^2\right)=\frac m2\left(\dot r^2+\omega^2r^2\right)$$

Restamos $V$, con $\theta=\omega t$:

$$L=\frac m2\left(\dot r^2+\omega^2r^2\right)+m\gamma r\cos\omega t$$

**Ecuación de movimiento.** Calculamos las dos derivadas:

$$\frac d{dt}\frac{\partial L}{\partial\dot r}=m\ddot r$$

$$\frac{\partial L}{\partial r}=m\omega^2r+m\gamma\cos\omega t$$

Las igualamos y dividimos entre $m$:

$$\ddot r-\omega^2r=\gamma\cos\omega t$$

El término $\omega^2r$ es la aceleración centrífuga que se ve desde la barra.

(d) **Solución general.** Con $\gamma=0$ queda $\ddot r=\omega^2r$. Probamos $r=e^{\lambda t}$:

$$\lambda^2=\omega^2\;\Rightarrow\;\lambda=\pm\omega$$

$$r(t)=Ae^{\omega t}+Be^{-\omega t}$$

**Condiciones iniciales.**

$$r(0)=A+B=a$$

$$\dot r(0)=\omega(A-B)=0$$

Entonces $A=B=a/2$:

$$r(t)=\frac a2\left(e^{\omega t}+e^{-\omega t}\right)=a\cosh\omega t$$

La partícula se aleja cada vez más rápido: ninguna fuerza a lo largo de la barra la retiene.
