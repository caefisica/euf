---
title: Péndulo con soporte oscilante
topics: [lagrange, oscilaciones]
---

# pt

Um pêndulo simples é constituído por uma partícula de massa $m$ suspensa por um fio inextensível de comprimento $a$ e massa desprezível. Seu ponto de suspensão é conectado a um suporte que se movimenta horizontalmente sem atrito como mostrado na figura. Suponha que o suporte seja muito pequeno e que o pêndulo se movimente apenas no plano vertical. Usando como coordenadas generalizadas $x$ e $\theta$, onde $x$ é a posição horizontal do suporte e $\theta$ o deslocamento angular do pêndulo, conforme se vê na figura, o movimento do sistema é descrito pela lagrangiana:

$$\mathcal L=\frac m2\dot x^2+\frac m2(a^2\dot\theta^2+2a\dot x\dot\theta\cos\theta)\allowbreak+mga\cos\theta.$$

![Suporte pequeno em um trilho horizontal, na posição x. Dele pende um fio de comprimento a com a massa m, inclinado um ângulo θ em relação à vertical. A gravidade g aponta para baixo](mc1-pendulo.svg)

(a) Obtenha a equação de movimento para a coordenada $\theta$.

(b) Admitindo que os deslocamentos angulares sejam pequenos e que o suporte esteja sujeito a um movimento harmônico forçado de frequência $\omega$, isto é, descrito por $x(t)=x_0\cos\omega t$, obtenha a solução geral $\theta(t)$ da equação do movimento para a coordenada $\theta$.

(c) No caso do item anterior, obtenha a frequência de ressonância $\omega_R$.

(d) Escreva a solução geral para $\theta(t)$, quando as condições iniciais forem $\theta(0)=0$ e $\dot\theta(0)=0$ e o suporte movimentar-se com frequência $\omega<\omega_R$.

# es

Un péndulo simple está formado por una partícula de masa $m$ suspendida de un hilo inextensible de longitud $a$ y masa despreciable. Su punto de suspensión está conectado a un soporte que se mueve horizontalmente sin fricción, como en la figura. Supón que el soporte es muy pequeño y que el péndulo se mueve solo en el plano vertical. Con las coordenadas generalizadas $x$ y $\theta$, donde $x$ es la posición horizontal del soporte y $\theta$ el desplazamiento angular del péndulo, como se ve en la figura, el movimiento del sistema se describe con el lagrangiano:

$$\mathcal L=\frac m2\dot x^2+\frac m2(a^2\dot\theta^2+2a\dot x\dot\theta\cos\theta)\allowbreak+mga\cos\theta.$$

![Soporte pequeño en un riel horizontal, en la posición x. De él cuelga un hilo de longitud a con la masa m, inclinado un ángulo θ respecto de la vertical. La gravedad g apunta hacia abajo](mc1-pendulo.svg)

(a) Obtén la ecuación de movimiento para la coordenada $\theta$.

(b) Los desplazamientos angulares son pequeños y el soporte tiene un movimiento armónico forzado de frecuencia $\omega$, es decir, $x(t)=x_0\cos\omega t$. Obtén la solución general $\theta(t)$ de la ecuación de movimiento para la coordenada $\theta$.

(c) En el caso del ítem anterior, obtén la frecuencia de resonancia $\omega_R$.

(d) Escribe la solución general para $\theta(t)$ cuando las condiciones iniciales son $\theta(0)=0$ y $\dot\theta(0)=0$ y el soporte se mueve con frecuencia $\omega<\omega_R$.

# pistas

(a) Aplica la ecuación de Euler-Lagrange. Al derivar $\dot x\cos\theta$ respecto del tiempo aparecen dos términos, y uno se cancela.

(b) Usa $\cos\theta\approx1$ y $\sin\theta\approx\theta$. Queda un oscilador forzado: prueba una solución particular $C\cos\omega t$.

(c) ¿Para qué $\omega$ diverge la amplitud de la solución particular?

(d) Las dos condiciones iniciales fijan las constantes de la parte homogénea.

# resultados

(a) $a\ddot\theta+\ddot x\cos\theta+g\sin\theta=0$

(b) Con $\omega_0=\sqrt{g/a}$ y $\omega\neq\omega_0$:

$$\theta(t)=A\cos\omega_0t+B\sin\omega_0t\allowbreak+\frac{x_0\omega^2}{a(\omega_0^2-\omega^2)}\cos\omega t$$

$A$ y $B$ dependen de las condiciones iniciales.

(c) $\omega_R=\sqrt{\dfrac ga}$

(d) $\theta(t)=\dfrac{x_0\omega^2}{a(\omega_R^2-\omega^2)}\allowbreak\big(\cos\omega t-\cos\omega_Rt\big)$

# solución

(a) **Derivadas del lagrangiano.**

$$\frac{\partial\mathcal L}{\partial\dot\theta}=ma^2\dot\theta+ma\dot x\cos\theta$$

$$\frac{\partial\mathcal L}{\partial\theta}=-ma\dot x\dot\theta\sin\theta-mga\sin\theta$$

**Derivada temporal.**

$$\frac d{dt}\frac{\partial\mathcal L}{\partial\dot\theta}=ma^2\ddot\theta+ma\ddot x\cos\theta\allowbreak-ma\dot x\dot\theta\sin\theta$$

**Ecuación de Euler-Lagrange.** El término $-ma\dot x\dot\theta\sin\theta$ está en los dos lados y se cancela. Se divide entre $ma$:

$$a\ddot\theta+\ddot x\cos\theta+g\sin\theta=0$$

(b) **Ángulos pequeños.** Con $\cos\theta\approx1$, $\sin\theta\approx\theta$ y $\ddot x=-x_0\omega^2\cos\omega t$:

$$\ddot\theta+\omega_0^2\theta=\frac{x_0\omega^2}a\cos\omega t,\qquad\omega_0^2=\frac ga$$

Es un oscilador forzado sin amortiguamiento.

**Solución particular.** Se prueba $\theta_p=C\cos\omega t$:

$$C(\omega_0^2-\omega^2)=\frac{x_0\omega^2}a$$

$$C=\frac{x_0\omega^2}{a(\omega_0^2-\omega^2)}$$

**Solución general.** Se suma la solución homogénea:

$$\theta(t)=A\cos\omega_0t+B\sin\omega_0t+C\cos\omega t$$

(c) La amplitud $C$ diverge cuando $\omega$ se acerca a $\omega_0$:

$$\omega_R=\omega_0=\sqrt{\frac ga}$$

Es la frecuencia natural del péndulo con el soporte quieto.

(d) **Condiciones iniciales.** En la solución de (b), con $\omega_0=\omega_R$:

$$\theta(0)=A+C=0\;\Rightarrow\;A=-C$$

$$\dot\theta(0)=B\omega_R=0\;\Rightarrow\;B=0$$

**Resultado.**

$$\theta(t)=\frac{x_0\omega^2}{a(\omega_R^2-\omega^2)}\big(\cos\omega t-\cos\omega_Rt\big)$$

Como $\omega<\omega_R$, la amplitud $C$ es positiva: la parte forzada oscila en fase con el soporte.
