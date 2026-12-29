---
title: Proyectil que se incrusta en el borde de un disco
topics: [cuerpo-rigido, muchas-particulas]
paper: true
---
# pt
Um projétil de massa $m$ e velocidade de módulo $v_0$ move-se em direção a um disco homogêneo de massa $M\gg m$ e raio $R$, que está em repouso sobre uma superfície sem atrito, conforme ilustrado na figura (visto de cima). O projétil colide inelasticamente com o disco, ficando alojado na sua periferia a uma distância $r\approx R$ do centro do disco. Com isso, o sistema "disco + projétil" adquire um movimento combinado de translação, com velocidade linear de módulo $V_f$, e de rotação em torno do centro de massa, com velocidade angular $\omega$.

![À esquerda, o projétil de massa m avança com velocidade v0 para a direita, perto da borda superior do disco de massa M e raio R. À direita, o disco com o projétil alojado avança com Vf para a direita e gira com ω no sentido horário.](mc6a-disco.svg)

Assumindo que o centro de massa do sistema "disco + projétil" após a colisão está aproximadamente no centro do disco, quais são os valores de $V_f$ e $\omega$? Assuma também que $(M+m)\approx M$ e que o momento de inércia do sistema "disco + projétil" é aproximadamente o momento de inércia do disco em relação ao centro de massa, i.e., $I\approx I_{CM}=\dfrac{MR^2}{2}$.

- [x] $V_f=\dfrac mMv_0$ e $\omega=2\dfrac mM\,\dfrac{v_0}{R}$
- [ ] $V_f=\dfrac mMv_0$ e $\omega=\dfrac12\,\dfrac mM\,\dfrac{v_0}{R}$
- [ ] $V_f=\dfrac mMv_0$ e $\omega=\dfrac mM\,\dfrac{v_0}{R}$
- [ ] $V_f=\dfrac12\,\dfrac mMv_0$ e $\omega=\dfrac mM\,\dfrac{v_0}{R}$
- [ ] $V_f=\sqrt{\dfrac mM}v_0$ e $\omega=\dfrac mM\,\dfrac{v_0}{R}$

# es
Un proyectil de masa $m$ y velocidad de módulo $v_0$ se mueve hacia un disco homogéneo de masa $M\gg m$ y radio $R$, que está en reposo sobre una superficie sin fricción, como muestra la figura (vista desde arriba). El proyectil choca de forma inelástica con el disco y queda alojado en su borde, a una distancia $r\approx R$ del centro del disco. Así, el sistema "disco + proyectil" adquiere un movimiento combinado de traslación, con velocidad lineal de módulo $V_f$, y de rotación alrededor del centro de masa, con velocidad angular $\omega$.

![A la izquierda, el proyectil de masa m avanza con velocidad v0 hacia la derecha, cerca del borde superior del disco de masa M y radio R. A la derecha, el disco con el proyectil alojado avanza con Vf hacia la derecha y gira con ω en sentido horario.](mc6a-disco.svg)

Supón que el centro de masa del sistema "disco + proyectil" después del choque está aproximadamente en el centro del disco. ¿Cuáles son los valores de $V_f$ y $\omega$? Supón también que $(M+m)\approx M$ y que el momento de inercia del sistema "disco + proyectil" es aproximadamente el momento de inercia del disco respecto al centro de masa, es decir, $I\approx I_{CM}=\dfrac{MR^2}{2}$.

- [x] $V_f=\dfrac mMv_0$ y $\omega=2\dfrac mM\,\dfrac{v_0}{R}$
- [ ] $V_f=\dfrac mMv_0$ y $\omega=\dfrac12\,\dfrac mM\,\dfrac{v_0}{R}$
- [ ] $V_f=\dfrac mMv_0$ y $\omega=\dfrac mM\,\dfrac{v_0}{R}$
- [ ] $V_f=\dfrac12\,\dfrac mMv_0$ y $\omega=\dfrac mM\,\dfrac{v_0}{R}$
- [ ] $V_f=\sqrt{\dfrac mM}v_0$ y $\omega=\dfrac mM\,\dfrac{v_0}{R}$

# pistas
1. La superficie no tiene fricción. ¿Qué cantidades se conservan en el choque, aunque sea inelástico?
2. El momento lineal da $V_f$, sin importar dónde pegue el proyectil.
3. Antes del choque, el momento angular respecto al centro es $mv_0$ por la distancia entre el centro y la recta en que viaja el proyectil.

# errores

1. Multiplica por el $\frac12$ del momento de inercia. Al despejar $\omega$ de $mv_0R=\frac12MR^2\omega$, ese factor pasa dividiendo y da un 2.
2. Usa $I=MR^2$, el momento de inercia de un aro. El del disco es la mitad.
3. El $\frac12$ del momento de inercia no entra en la traslación: $mv_0=MV_f$ da $V_f=\frac mMv_0$. Además, $\omega$ sale con la inercia de un aro.
4. Obtiene $V_f$ igualando energías cinéticas, $\frac12mv_0^2=\frac12MV_f^2$. El choque es inelástico: se conserva el momento, no la energía cinética.

# solución
La superficie no tiene fricción y no hay fuerzas externas en el plano. La fuerza entre el proyectil y el disco es interna. Por eso se conservan el momento lineal y el momento angular del sistema. La energía cinética no, porque el choque es inelástico.

**Traslación.** Antes solo se mueve el proyectil. Después, todo el sistema avanza con $V_f$. Con $M+m\approx M$,

$$mv_0=(M+m)V_f\approx MV_f\quad\Rightarrow\quad V_f=\frac mMv_0$$

**Rotación.** Se toma el momento angular respecto al punto donde está el centro del disco, que es también el centro de masa del sistema. La recta del proyectil pasa a una distancia $r\approx R$ de ese punto, así que llega con $mv_0R$. Después del choque, el centro de masa avanza sobre una recta que pasa por ese punto y no aporta. Queda solo el giro, $I\omega$:

$$mv_0R=\frac{MR^2}{2}\,\omega$$

Se multiplica por $2/(MR^2)$:

$$\omega=2\,\frac mM\,\frac{v_0}{R}$$

**Comprobación.** La energía cinética final es

$$\frac12MV_f^2+\frac12I\omega^2=\frac32\,\frac{m^2v_0^2}{M}$$

Es $3m/M$ veces la inicial, $\frac12mv_0^2$. Como $m\ll M$, es mucho menor, como se espera de un choque inelástico.

**Error común.** Si usas $I=MR^2$, el de un aro, pierdes el factor 2 de $\omega$.
