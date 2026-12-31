---
title: Péndulo invertido con el eje oscilante
topics: [lagrange, oscilaciones]
---

# pt

Considere o pêndulo invertido da figura abaixo, composto por uma barra de massa $M$ e momento de inércia $I_0$ em relação ao seu centro de massa, cujas coordenadas são $(X,Y)$. A barra pode girar livremente no plano $xy$ em torno de um eixo de rotação que passa pela posição $(x_p,y_p)$, a uma distância $\ell$ do centro de massa. A aceleração da gravidade é $g$.

![Barra que sai do eixo de rotação (xp, yp) e forma um ângulo θ com a vertical. O centro de massa (X, Y) está a uma distância ℓ do eixo](mc2-pendulo.svg)

(a) Escreva as equações para a energia cinética e potencial do sistema em termos de $X$, $Y$ e $\theta$.

(b) Para os itens (b), (c) e (d) assuma que um agente externo faz o eixo de rotação oscilar horizontalmente com frequência angular $\omega$, ou seja, tem-se $y_p(t)=0$ e $x_p(t)=A\cos(\omega t)$.

Escreva a lagrangiana do sistema em termos da coordenada generalizada $\theta$.

(c) Escreva a equação de movimento para a lagrangiana do item (b).

(d) Considere que o sistema executa pequenas oscilações ($\theta$ pequeno). Mostre que neste caso, $\theta(t)=\alpha\cos(\omega t)+\beta\,\text{sen}(\omega t)$ é uma solução para o problema. Determine $\alpha$ e $\beta$.

# es

Considera el péndulo invertido de la figura, compuesto por una barra de masa $M$ y momento de inercia $I_0$ respecto a su centro de masa, cuyas coordenadas son $(X,Y)$. La barra puede girar libremente en el plano $xy$ alrededor de un eje de rotación que pasa por la posición $(x_p,y_p)$, a una distancia $\ell$ del centro de masa. La aceleración de la gravedad es $g$.

![Barra que sale del eje de rotación (xp, yp) y forma un ángulo θ con la vertical. El centro de masa (X, Y) está a una distancia ℓ del eje](mc2-pendulo.svg)

(a) Escribe las ecuaciones de la energía cinética y potencial del sistema en términos de $X$, $Y$ y $\theta$.

(b) Para (b), (c) y (d) supón que un agente externo hace oscilar el eje de rotación horizontalmente con frecuencia angular $\omega$, es decir, $y_p(t)=0$ y $x_p(t)=A\cos(\omega t)$.

Escribe el lagrangiano del sistema en términos de la coordenada generalizada $\theta$.

(c) Escribe la ecuación de movimiento para el lagrangiano de (b).

(d) Considera que el sistema hace pequeñas oscilaciones ($\theta$ pequeño). Muestra que en este caso $\theta(t)=\alpha\cos(\omega t)+\beta\sin(\omega t)$ es una solución del problema. Determina $\alpha$ y $\beta$.

# pistas

(a) La energía cinética es la del centro de masa más la de rotación alrededor de él.

(b) Escribe $X$ e $Y$ con $x_p$, $\ell$ y $\theta$, y deriva.

(c) Al derivar $\partial L/\partial\dot\theta$ respecto al tiempo, recuerda que también dependen de $t$ el $\cos\theta$ y el $\sin\omega t$.

(d) Usa $\sin\theta\approx\theta$ y $\cos\theta\approx1$. Iguala los coeficientes de $\cos\omega t$ y de $\sin\omega t$.

# resultados

(a) $T=\dfrac M2\big(\dot X^2+\dot Y^2\big)+\dfrac12I_0\dot\theta^2$ y $U=MgY$

(b) Con $J=I_0+M\ell^2$:

$$\begin{aligned}L={}&\frac J2\dot\theta^2-MA\omega\ell\,\dot\theta\cos\theta\sin\omega t\\&+\frac M2A^2\omega^2\sin^2\omega t-Mg\ell\cos\theta\end{aligned}$$

(c) $J\ddot\theta-Mg\ell\sin\theta\allowbreak=MA\omega^2\ell\cos\theta\cos\omega t$

(d) $\alpha=-\dfrac{MA\omega^2\ell}{(I_0+M\ell^2)\omega^2+Mg\ell}$ y $\beta=0$

# solución

(a) **Energía cinética.** Traslación del centro de masa más rotación alrededor de él:

$$T=\frac M2\big(\dot X^2+\dot Y^2\big)+\frac12I_0\dot\theta^2$$

**Energía potencial.**

$$U=MgY$$

(b) **Posición del centro de masa.** $\theta$ se mide desde la vertical:

$$X=A\cos\omega t+\ell\sin\theta,\qquad Y=\ell\cos\theta$$

**Velocidades.**

$$\dot X=-A\omega\sin\omega t+\ell\dot\theta\cos\theta$$

$$\dot Y=-\ell\dot\theta\sin\theta$$

**Suma de cuadrados.** $\cos^2\theta+\sin^2\theta=1$ une los términos en $\ell^2\dot\theta^2$:

$$\begin{aligned}\dot X^2+\dot Y^2={}&\ell^2\dot\theta^2+A^2\omega^2\sin^2\omega t\\&-2A\omega\ell\,\dot\theta\cos\theta\sin\omega t\end{aligned}$$

**Lagrangiano.** Con $J=I_0+M\ell^2$:

$$\begin{aligned}L={}&\frac J2\dot\theta^2-MA\omega\ell\,\dot\theta\cos\theta\sin\omega t\\&+\frac M2A^2\omega^2\sin^2\omega t-Mg\ell\cos\theta\end{aligned}$$

El término en $\sin^2\omega t$ no depende de $\theta$ y no afecta el movimiento.

(c) **Derivada respecto a $\dot\theta$.**

$$\frac{\partial L}{\partial\dot\theta}=J\dot\theta-MA\omega\ell\cos\theta\sin\omega t$$

$$\begin{aligned}\frac d{dt}\frac{\partial L}{\partial\dot\theta}={}&J\ddot\theta+MA\omega\ell\,\dot\theta\sin\theta\sin\omega t\\&-MA\omega^2\ell\cos\theta\cos\omega t\end{aligned}$$

**Derivada respecto a $\theta$.**

$$\frac{\partial L}{\partial\theta}=MA\omega\ell\,\dot\theta\sin\theta\sin\omega t+Mg\ell\sin\theta$$

**Ecuación.** Al igualarlas se cancela el término en $\dot\theta$:

$$J\ddot\theta-Mg\ell\sin\theta=MA\omega^2\ell\cos\theta\cos\omega t$$

(d) **Ángulos pequeños.**

$$J\ddot\theta-Mg\ell\,\theta=MA\omega^2\ell\cos\omega t$$

**Sustitución.** Para $\theta=\alpha\cos\omega t+\beta\sin\omega t$, $\ddot\theta=-\omega^2\theta$:

$$-\big(J\omega^2+Mg\ell\big)\theta=MA\omega^2\ell\cos\omega t$$

Debe valer para todo $t$, así que se igualan los coeficientes.

**Coeficiente de $\sin\omega t$.**

$$-\big(J\omega^2+Mg\ell\big)\beta=0\;\Rightarrow\;\beta=0$$

**Coeficiente de $\cos\omega t$.**

$$\alpha=-\frac{MA\omega^2\ell}{(I_0+M\ell^2)\omega^2+Mg\ell}$$

El signo menos indica que la barra se inclina hacia el lado contrario al desplazamiento del eje.

**Alcance.** Es una solución particular. La general suma exponenciales $e^{\pm\sqrt{Mg\ell/J}\,t}$: la que crece hace caer la barra, salvo con condiciones iniciales exactas.
