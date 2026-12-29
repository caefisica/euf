---
title: Proyectil que se incrusta en una barra
topics: [cuerpo-rigido, muchas-particulas]
paper: true
---
# pt
Um projétil de massa $m$ e velocidade de módulo $v_0$ move-se em direção a uma barra delgada homogênea de massa $M\gg m$ e comprimento $L$, que está em repouso sobre uma superfície sem atrito, conforme ilustrado na figura (visto de cima). O projétil colide inelasticamente com a barra, ficando alojado a uma distância $L/4$ do seu centro. Com isso, o sistema "barra + projétil" adquire um movimento combinado de translação, com velocidade linear de módulo $V_f$, e de rotação em torno do centro de massa, com velocidade angular $\omega$.

![À esquerda, o projétil de massa m avança com velocidade v0 para a direita, em uma reta que passa a L/4 do centro da barra de massa M e comprimento L. À direita, a barra com o projétil alojado avança com Vf para a direita e gira com ω no sentido horário.](mc6b-barra.svg)

Assumindo que o centro de massa do sistema "barra + projétil" após a colisão está aproximadamente no centro da barra, quais são os valores de $V_f$ e $\omega$? Assuma também que $(M+m)\approx M$ e que o momento de inércia do sistema "barra + projétil" é aproximadamente o momento de inércia de uma barra delgada homogênea em relação ao centro de massa, i.e., $I\approx I_{CM}=\dfrac{ML^2}{12}$.

- [x] $V_f=\dfrac mMv_0$ e $\omega=3\dfrac mM\,\dfrac{v_0}{L}$
- [ ] $V_f=\dfrac mMv_0$ e $\omega=12\dfrac mM\,\dfrac{v_0}{L}$
- [ ] $V_f=\dfrac mMv_0$ e $\omega=6\dfrac mM\,\dfrac{v_0}{L}$
- [ ] $V_f=\dfrac12\,\dfrac mMv_0$ e $\omega=3\dfrac mM\,\dfrac{v_0}{L}$
- [ ] $V_f=\dfrac12\,\dfrac mMv_0$ e $\omega=\sqrt{\dfrac{12m}{M}}\,\dfrac{v_0}{L}$

# es
Un proyectil de masa $m$ y velocidad de módulo $v_0$ se mueve hacia una barra delgada homogénea de masa $M\gg m$ y longitud $L$, que está en reposo sobre una superficie sin fricción, como muestra la figura (vista desde arriba). El proyectil choca de forma inelástica con la barra y queda alojado a una distancia $L/4$ de su centro. Así, el sistema "barra + proyectil" adquiere un movimiento combinado de traslación, con velocidad lineal de módulo $V_f$, y de rotación alrededor del centro de masa, con velocidad angular $\omega$.

![A la izquierda, el proyectil de masa m avanza con velocidad v0 hacia la derecha, sobre una recta que pasa a L/4 del centro de la barra de masa M y longitud L. A la derecha, la barra con el proyectil alojado avanza con Vf hacia la derecha y gira con ω en sentido horario.](mc6b-barra.svg)

Supón que el centro de masa del sistema "barra + proyectil" después del choque está aproximadamente en el centro de la barra. ¿Cuáles son los valores de $V_f$ y $\omega$? Supón también que $(M+m)\approx M$ y que el momento de inercia del sistema "barra + proyectil" es aproximadamente el momento de inercia de una barra delgada homogénea respecto al centro de masa, es decir, $I\approx I_{CM}=\dfrac{ML^2}{12}$.

- [x] $V_f=\dfrac mMv_0$ y $\omega=3\dfrac mM\,\dfrac{v_0}{L}$
- [ ] $V_f=\dfrac mMv_0$ y $\omega=12\dfrac mM\,\dfrac{v_0}{L}$
- [ ] $V_f=\dfrac mMv_0$ y $\omega=6\dfrac mM\,\dfrac{v_0}{L}$
- [ ] $V_f=\dfrac12\,\dfrac mMv_0$ y $\omega=3\dfrac mM\,\dfrac{v_0}{L}$
- [ ] $V_f=\dfrac12\,\dfrac mMv_0$ y $\omega=\sqrt{\dfrac{12m}{M}}\,\dfrac{v_0}{L}$

# pistas
1. La superficie no tiene fricción. ¿Qué cantidades se conservan en el choque, aunque sea inelástico?
2. El momento lineal da $V_f$, sin importar dónde pegue el proyectil.
3. Antes del choque, el momento angular respecto al centro es $mv_0$ por la distancia entre el centro y la recta en que viaja el proyectil.

# errores

1. Toma $L$ como distancia al centro en el momento angular. El proyectil pega a $L/4$.
2. Toma $L/2$ como distancia al centro, como si el proyectil pegara en la punta. Pega a $L/4$.
3. Acierta con $\omega$, pero reduce $V_f$ a la mitad. La conservación del momento, $mv_0=MV_f$, no lleva ese factor.
4. Obtiene $\omega$ igualando energías, $\frac12mv_0^2=\frac12I\omega^2$. El choque es inelástico, así que la energía cinética no se conserva. También sobra el $\frac12$ de $V_f$.

# solución
La superficie no tiene fricción y no hay fuerzas externas en el plano. La fuerza entre el proyectil y la barra es interna. Por eso se conservan el momento lineal y el momento angular del sistema. La energía cinética no, porque el choque es inelástico.

**Traslación.** Antes solo se mueve el proyectil. Después, todo el sistema avanza con $V_f$. Con $M+m\approx M$,

$$mv_0=(M+m)V_f\approx MV_f\quad\Rightarrow\quad V_f=\frac mMv_0$$

**Rotación.** Se toma el momento angular respecto al punto donde está el centro de la barra, que es también el centro de masa del sistema. La recta del proyectil pasa a una distancia $L/4$ de ese punto, así que llega con $mv_0L/4$. Después del choque, el centro de masa avanza sobre una recta que pasa por ese punto y no aporta. Queda solo el giro, $I\omega$:

$$mv_0\frac L4=\frac{ML^2}{12}\,\omega$$

Se multiplica por $12/(ML^2)$, con $12/4=3$:

$$\omega=3\,\frac mM\,\frac{v_0}{L}$$

**Comprobación.** La energía cinética final es

$$\frac12MV_f^2+\frac12I\omega^2=\frac78\,\frac{m^2v_0^2}{M}$$

Es $7m/4M$ veces la inicial, $\frac12mv_0^2$. Como $m\ll M$, es mucho menor, como se espera de un choque inelástico.

**Error común.** Si tomas $L/2$ como distancia al centro, como si el proyectil pegara en la punta, obtienes un 6 en lugar del 3.
