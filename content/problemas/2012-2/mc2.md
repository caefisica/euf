---
title: Partícula en un tubo que gira
topics: [lagrange]
---

# pt

Uma partícula de massa $m$ se encontra no interior de um cano oco, liso, estreito e longo que gira num plano horizontal com velocidade angular $\omega$ constante. O eixo fixo de rotação passa por uma das extremidades do cano, como mostra a figura.

![Cano horizontal que gira ao redor do eixo vertical z, com uma extremidade no eixo](mc2-cano.svg)

(a) Escreva a Lagrangiana da partícula.

(b) Obtenha as equações de Lagrange do movimento da partícula.

(c) Determine o movimento da partícula, considerando que inicialmente ela é lançada do centro de rotação com velocidade $\vec v_0$.

(d) Obtenha a função Hamiltoniana ($H$) do movimento dessa partícula e as equações de Hamilton do movimento.

(e) Dentre as grandezas físicas $H$ e $E$ (energia), quais são conservadas? Justifique sua resposta.

# es

Una partícula de masa $m$ se encuentra en el interior de un tubo hueco, liso, estrecho y largo que gira en un plano horizontal con velocidad angular $\omega$ constante. El eje fijo de rotación pasa por uno de los extremos del tubo, como muestra la figura.

![Tubo horizontal que gira alrededor del eje vertical z, con un extremo en el eje](mc2-cano.svg)

(a) Escribe la lagrangiana de la partícula.

(b) Obtén las ecuaciones de Lagrange del movimiento de la partícula.

(c) Determina el movimiento de la partícula, si inicialmente se lanza desde el centro de rotación con velocidad $\vec v_0$.

(d) Obtén la función hamiltoniana ($H$) del movimiento de esa partícula y las ecuaciones de Hamilton del movimiento.

(e) De las magnitudes físicas $H$ y $E$ (energía), ¿cuáles se conservan? Justifica tu respuesta.

# pistas

(a) En polares, el ángulo está fijado por el tubo: $\varphi=\omega t$. Solo queda la coordenada $r$.

(b) $\dfrac d{dt}\dfrac{\partial\mathcal L}{\partial\dot r}=\dfrac{\partial\mathcal L}{\partial r}$.

(c) Las soluciones de $\ddot r=\omega^2r$ son exponenciales. Usa $r(0)=0$ y $\dot r(0)=v_0$.

(d) $H=p\dot r-\mathcal L$, escrita con $p$ en lugar de $\dot r$.

(e) ¿Depende $H$ del tiempo de forma explícita? ¿Hace trabajo la pared del tubo?

# resultados

(a) $\mathcal L=\dfrac m2\big(\dot r^2+\omega^2r^2\big)$

(b) $\ddot r=\omega^2r$

(c) $r(t)=\dfrac{v_0}\omega\sinh(\omega t)$, con el ángulo $\varphi=\omega t$

(d) $H=\dfrac{p^2}{2m}-\dfrac12m\omega^2r^2$, con $\dot r=\dfrac pm$ y $\dot p=m\omega^2r$

(e) Tu respuesta debe decir:

- $H$ se conserva, porque no depende explícitamente del tiempo.
- $E=H+m\omega^2r^2$ no se conserva, porque la pared del tubo hace trabajo sobre la partícula.

# solución

(a) **Coordenada.** El tubo fija el ángulo, $\varphi=\omega t$, y queda libre la distancia $r$ al eje. La velocidad tiene una parte radial $\dot r$ y una tangencial $\omega r$. El movimiento es horizontal, así que la energía potencial es constante y se toma nula:

$$\mathcal L=\frac m2\big(\dot r^2+\omega^2r^2\big)$$

(b) **Derivadas.**

$$\frac{\partial\mathcal L}{\partial\dot r}=m\dot r,\qquad\frac{\partial\mathcal L}{\partial r}=m\omega^2r$$

$$m\ddot r=m\omega^2r\;\Rightarrow\;\ddot r=\omega^2r$$

(c) **Solución general.**

$$r(t)=A\,e^{\omega t}+B\,e^{-\omega t}$$

**Condiciones iniciales.** $r(0)=0$ da $B=-A$. $\dot r(0)=v_0$ da $\omega(A-B)=v_0$:

$$A=\frac{v_0}{2\omega},\qquad B=-\frac{v_0}{2\omega}$$

$$r(t)=\frac{v_0}\omega\,\frac{e^{\omega t}-e^{-\omega t}}2=\frac{v_0}\omega\sinh(\omega t)$$

Con $\varphi=\omega t$, la trayectoria es una espiral que se abre, $r=(v_0/\omega)\sinh\varphi$. Vale hasta que la partícula sale del tubo.

(d) **Momento.** $p=m\dot r$, así que $\dot r=p/m$:

$$H=p\dot r-\mathcal L=\frac{p^2}m-\frac{p^2}{2m}-\frac{m\omega^2r^2}2$$

$$H=\frac{p^2}{2m}-\frac12m\omega^2r^2$$

**Ecuaciones de Hamilton.**

$$\dot r=\frac{\partial H}{\partial p}=\frac pm$$

$$\dot p=-\frac{\partial H}{\partial r}=m\omega^2r$$

Juntas dan de nuevo $\ddot r=\omega^2r$.

(e) **$H$ se conserva.** No depende explícitamente del tiempo:

$$\frac{dH}{dt}=\frac{\partial H}{\partial t}=0\;\Rightarrow\;H=\frac12mv_0^2$$

**$E$ no se conserva.** La energía es toda cinética:

$$E=\frac{p^2}{2m}+\frac12m\omega^2r^2=H+m\omega^2r^2$$

$H$ es constante y $r$ crece, así que $E$ crece:

$$\frac{dE}{dt}=2m\omega^2r\dot r$$

**Por qué son distintas.** El tubo es una ligadura que depende del tiempo. Su pared empuja a la partícula en la dirección en que gira y hace trabajo. La fuerza es $2m\omega\dot r$ y la velocidad en esa dirección es $\omega r$: su producto es justo $dE/dt$.
