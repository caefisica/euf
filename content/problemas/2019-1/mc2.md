---
title: Un péndulo con un resorte en lugar de cuerda
topics: [lagrange, oscilaciones]
---

# pt

Considere um pêndulo constituído por um pequeno corpo de massa $m$ suspenso por uma mola de massa desprezível e constante elástica $k$. O comprimento de equilíbrio da mola (sem nenhuma massa pendurada) é $l$. Considere que o movimento do pêndulo esteja sempre contido num plano vertical fixo. Utilize coordenadas generalizadas tais que o comprimento da mola seja $l+r(t)$ e o ângulo desta com a vertical seja $\theta(t)$.

(a) Escreva a energia cinética do sistema em termos de $r$, $\theta$ e suas derivadas temporais.

(b) Escreva a energia potencial do sistema em termos de $r$, $\theta$ e suas derivadas temporais.

(c) Escreva a lagrangiana do sistema.

(d) Escreva as equações de Euler-Lagrange para $r$ e $\theta$.

(e) Considere agora o movimento puramente vertical do pêndulo, ou seja, $\theta(t)=0$ para todo $t$. Encontre a solução geral (em termos de duas constantes arbitrárias) da equação de Euler-Lagrange para $r$.

# es

Un péndulo está formado por un cuerpo pequeño de masa $m$ que cuelga de un resorte de masa despreciable y constante elástica $k$. La longitud de equilibrio del resorte, sin ninguna masa colgada, es $l$. El péndulo se mueve siempre en un plano vertical fijo. Usa como coordenadas generalizadas $r(t)$ y $\theta(t)$: la longitud del resorte es $l+r(t)$ y su ángulo con la vertical es $\theta(t)$.

(a) Escribe la energía cinética del sistema en términos de $r$, $\theta$ y sus derivadas temporales.

(b) Escribe la energía potencial del sistema en términos de $r$, $\theta$ y sus derivadas temporales.

(c) Escribe la lagrangiana del sistema.

(d) Escribe las ecuaciones de Euler-Lagrange para $r$ y $\theta$.

(e) Considera ahora el movimiento puramente vertical del péndulo, es decir, $\theta(t)=0$ para todo $t$. Halla la solución general (con dos constantes arbitrarias) de la ecuación de Euler-Lagrange para $r$.

# pistas

(a) Son coordenadas polares con radio $l+r$. La velocidad tiene una parte radial y una angular.

(b) Hay dos energías potenciales: la del resorte, estirado una longitud $r$, y la de la gravedad.

(c) $L=T-V$.

(d) Al derivar $(l+r)^2\dot\theta$ respecto al tiempo, recuerda que $r$ también cambia.

(e) Con $\theta=0$ queda un oscilador armónico con una fuerza constante. ¿Dónde está su equilibrio?

# resultados

(a) $T=\dfrac m2\left[\dot r^2+(l+r)^2\dot\theta^2\right]$

(b) $V=\dfrac12kr^2-mg(l+r)\cos\theta$, con el cero de la gravedad en el punto de suspensión.

(c) $L=\dfrac m2\left[\dot r^2+(l+r)^2\dot\theta^2\right]\allowbreak-\dfrac12kr^2+mg(l+r)\cos\theta$

(d) Las ecuaciones son:

$$\ddot r-(l+r)\dot\theta^2+\frac kmr-g\cos\theta=0$$

$$(l+r)\ddot\theta+2\dot r\dot\theta+g\sin\theta=0$$

(e) $r(t)=\dfrac{mg}k+A\cos\omega t+B\sin\omega t$, con $\omega=\sqrt{k/m}$.

# solución

(a) **Posición.** Medimos desde el punto de suspensión, con $y$ hacia arriba:

$$x=(l+r)\sin\theta,\quad y=-(l+r)\cos\theta$$

**Velocidad.** Derivamos respecto al tiempo:

$$\dot x=\dot r\sin\theta+(l+r)\dot\theta\cos\theta$$

$$\dot y=-\dot r\cos\theta+(l+r)\dot\theta\sin\theta$$

Al sumar los cuadrados, los productos cruzados se cancelan y $\sin^2\theta+\cos^2\theta=1$:

$$\dot x^2+\dot y^2=\dot r^2+(l+r)^2\dot\theta^2$$

$$T=\frac m2\left[\dot r^2+(l+r)^2\dot\theta^2\right]$$

(b) **Resorte.** Su longitud natural es $l$, así que está estirado una longitud $r$: $V_e=\frac12kr^2$.

**Gravedad.** $V_g=mgy=-mg(l+r)\cos\theta$. Sumamos:

$$V=\frac12kr^2-mg(l+r)\cos\theta$$

No depende de las velocidades.

(c) Restamos, $L=T-V$:

$$\begin{aligned}L={}&\frac m2\left[\dot r^2+(l+r)^2\dot\theta^2\right]\\&-\frac12kr^2+mg(l+r)\cos\theta\end{aligned}$$

(d) **Para $r$.** Las derivadas son:

$$\frac{\partial L}{\partial\dot r}=m\dot r$$

$$\frac{\partial L}{\partial r}=m(l+r)\dot\theta^2-kr+mg\cos\theta$$

Ponemos $\frac d{dt}\frac{\partial L}{\partial\dot r}=\frac{\partial L}{\partial r}$ y dividimos entre $m$:

$$\ddot r-(l+r)\dot\theta^2+\frac kmr-g\cos\theta=0$$

**Para $\theta$.** Las derivadas son:

$$\frac{\partial L}{\partial\dot\theta}=m(l+r)^2\dot\theta$$

$$\frac{\partial L}{\partial\theta}=-mg(l+r)\sin\theta$$

La derivada temporal de la primera tiene dos términos, porque $r$ depende de $t$:

$$\begin{aligned}&m(l+r)^2\ddot\theta+2m(l+r)\dot r\dot\theta\\&\quad=-mg(l+r)\sin\theta\end{aligned}$$

Dividimos entre $m(l+r)$:

$$(l+r)\ddot\theta+2\dot r\dot\theta+g\sin\theta=0$$

(e) Con $\theta=0$ para todo $t$, la ecuación de $\theta$ se cumple sola. La de $r$ queda:

$$\ddot r+\frac kmr=g$$

**Equilibrio.** Una solución constante cumple $\frac kmr=g$, es decir, $r_0=mg/k$.

**Oscilación.** Con $u=r-r_0$, la ecuación es la del oscilador armónico, $\ddot u+\omega^2u=0$, con $\omega=\sqrt{k/m}$. Su solución general es $u=A\cos\omega t+B\sin\omega t$. Entonces:

$$r(t)=\frac{mg}k+A\cos\omega t+B\sin\omega t$$

El peso mueve el centro de la oscilación, pero no cambia su frecuencia.
