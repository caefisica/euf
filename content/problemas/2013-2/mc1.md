---
title: Dos partículas unidas por un hilo a través de una mesa
topics: [lagrange, oscilaciones]
---

# pt

Duas partículas, $A$ e $B$, de massas $m$ e $M$ ($m\neq M$), respectivamente, estão conectadas às extremidades de um fio inextensível de comprimento $\ell$ e de massa desprezível que passa por um orifício em uma mesa horizontal, como mostrado na figura abaixo. A partícula $A$ move-se sem atrito sobre a mesa enquanto a outra o faz verticalmente sob a ação conjunta da gravidade, de aceleração $\vec g$, e da tração do fio (desconsidere também o atrito entre o fio e o orifício).

![Mesa com um orifício no centro. A partícula A gira sobre a mesa, a uma distância r do orifício e com ângulo θ. A partícula B pende do fio, debaixo da mesa](mc1-mesa.svg)

(a) Supondo que a posição inicial de $A$ seja $r=r_0$, que velocidade inicial deve ser conferida a ela para que $B$ permaneça em repouso abaixo da superfície da mesa?

(b) Obtenha as equações do movimento, admitindo que a lagrangiana que descreve um movimento arbitrário desse sistema é dada por

$$\begin{aligned}\mathcal L={}&\frac12(m+M)\dot r^2+\frac12mr^2\dot\theta^2\\&-Mg(r-\ell).\end{aligned}$$

(c) Obtenha as grandezas conservadas e dê o significado de cada uma delas.

(d) Se $B$ for ligeiramente e verticalmente deslocada da sua posição, ocorrerão pequenas oscilações no sistema. Obtenha o período dessas oscilações em termos do raio de equilíbrio $r_{eq}$ e das demais grandezas que caracterizam o sistema ($m$, $M$ e $g$).

# es

Dos partículas, $A$ y $B$, de masas $m$ y $M$ ($m\neq M$), respectivamente, están unidas a los extremos de un hilo inextensible de longitud $\ell$ y de masa despreciable que pasa por un orificio en una mesa horizontal, como muestra la figura. La partícula $A$ se mueve sin fricción sobre la mesa, mientras que la otra lo hace verticalmente bajo la acción conjunta de la gravedad, de aceleración $\vec g$, y de la tensión del hilo (ignora también la fricción entre el hilo y el orificio).

![Mesa con un orificio en el centro. La partícula A gira sobre la mesa, a una distancia r del orificio y con ángulo θ. La partícula B cuelga del hilo, debajo de la mesa](mc1-mesa.svg)

(a) Si la posición inicial de $A$ es $r=r_0$, ¿qué velocidad inicial hay que darle para que $B$ permanezca en reposo debajo de la superficie de la mesa?

(b) Obtén las ecuaciones de movimiento, admitiendo que el lagrangiano que describe un movimiento arbitrario de ese sistema es

$$\begin{aligned}\mathcal L={}&\frac12(m+M)\dot r^2+\frac12mr^2\dot\theta^2\\&-Mg(r-\ell).\end{aligned}$$

(c) Obtén las cantidades conservadas y da el significado de cada una.

(d) Si $B$ se desplaza ligeramente en vertical desde su posición, el sistema tendrá pequeñas oscilaciones. Obtén el período de esas oscilaciones en términos del radio de equilibrio $r_{eq}$ y de las demás cantidades que caracterizan el sistema ($m$, $M$ y $g$).

# pistas

(a) Si $B$ está en reposo, $A$ gira en un círculo. La tensión sostiene a $B$ y es la fuerza centrípeta de $A$.

(b) Escribe la ecuación de Euler-Lagrange para $r$ y para $\theta$.

(c) Mira qué coordenada y qué variable no aparecen en $\mathcal L$.

(d) Elimina $\dot\theta$ con el momento angular, y escribe $r=r_{eq}+\delta$ con $\delta$ pequeño.

# resultados

(a) $v_0=\sqrt{\dfrac{Mgr_0}m}$, sobre la mesa y perpendicular al hilo

(b) Las ecuaciones son:

- $(m+M)\ddot r=mr\dot\theta^2-Mg$
- $\dfrac d{dt}\big(mr^2\dot\theta\big)=0$

(c) Se conservan:

- $L=mr^2\dot\theta$, el momento angular de $A$ respecto al orificio
- $E=\dfrac{m+M}2\dot r^2+\dfrac m2r^2\dot\theta^2\allowbreak+Mg(r-\ell)$, la energía mecánica total

(d) $T=2\pi\sqrt{\dfrac{(m+M)\,r_{eq}}{3Mg}}$

# solución

(a) **Partícula $B$.** En reposo, la tensión equilibra su peso:

$$\tau=Mg$$

**Partícula $A$.** Con $B$ quieta, $r=r_0$ es constante y $A$ describe un círculo. La tensión es la fuerza centrípeta:

$$\frac{mv_0^2}{r_0}=Mg$$

$$v_0=\sqrt{\frac{Mgr_0}m}$$

La velocidad debe ser perpendicular al hilo. Una componente radial movería a $B$.

(b) **Ecuación para $r$.**

$$\frac{\partial\mathcal L}{\partial\dot r}=(m+M)\dot r,\quad\frac{\partial\mathcal L}{\partial r}=mr\dot\theta^2-Mg$$

$$(m+M)\ddot r=mr\dot\theta^2-Mg$$

**Ecuación para $\theta$.**

$$\frac{\partial\mathcal L}{\partial\dot\theta}=mr^2\dot\theta,\quad\frac{\partial\mathcal L}{\partial\theta}=0$$

$$\frac d{dt}\big(mr^2\dot\theta\big)=0$$

Al desarrollar la derivada, $r\ddot\theta+2\dot r\dot\theta=0$.

(c) **Momento angular.** $\theta$ no aparece en $\mathcal L$, así que su momento conjugado es constante:

$$L=mr^2\dot\theta$$

Es el momento angular de $A$ respecto al orificio. Se conserva porque la tensión apunta siempre hacia el orificio y no ejerce torque.

**Energía.** El tiempo no aparece de forma explícita en $\mathcal L$. Se conserva:

$$E=\dot r\frac{\partial\mathcal L}{\partial\dot r}+\dot\theta\frac{\partial\mathcal L}{\partial\dot\theta}-\mathcal L$$

$$E=\frac{m+M}2\dot r^2+\frac m2r^2\dot\theta^2+Mg(r-\ell)$$

Es la energía cinética de las dos partículas más la energía potencial de $B$, que está a una altura $-(\ell-r)$ respecto a la mesa.

(d) **Ecuación radial.** Con $\dot\theta=L/mr^2$:

$$(m+M)\ddot r=\frac{L^2}{mr^3}-Mg$$

**Equilibrio.** Con $\ddot r=0$:

$$\frac{L^2}{mr_{eq}^3}=Mg$$

**Perturbación.** El desplazamiento vertical de $B$ no cambia $L$. Con $r=r_{eq}+\delta$ y $\delta\ll r_{eq}$:

$$\frac1{r^3}\approx\frac1{r_{eq}^3}\bigg(1-\frac{3\delta}{r_{eq}}\bigg)$$

$$(m+M)\ddot\delta=Mg\bigg(1-\frac{3\delta}{r_{eq}}\bigg)-Mg$$

$$\ddot\delta=-\frac{3Mg}{(m+M)\,r_{eq}}\,\delta$$

**Período.** Es un movimiento armónico con $\omega^2=3Mg/(m+M)r_{eq}$:

$$T=2\pi\sqrt{\frac{(m+M)\,r_{eq}}{3Mg}}$$
