---
title: Rapidez de un disco que cuelga de su cuerda
topics: [cuerpo-rigido]
paper: true
---
# pt
Um disco homogêneo de massa $M$ e raio $R$ está acoplado ao teto através de uma corda (de massa desprezível) enrolada nas suas bordas. O disco é abandonado do repouso sob ação da gravidade $g$, tal como ilustrado na figura abaixo. Desprezando eventuais perdas de energia e assumindo que a corda **não** desliza sobre a borda do disco, determine o módulo da velocidade linear $V$ do disco como função da altura $H$ em relação a sua posição inicial. O momento de inércia do disco em torno de um eixo perpendicular contendo seu centro de massa é $MR^2/2$.

![Um disco de raio R e massa M pende do teto por uma corda vertical que sai de sua borda direita. O disco gira no sentido anti-horário enquanto desce. H é medida para baixo a partir do centro do disco.](mc8b-disco.svg)

- [x] $V=\sqrt{\dfrac{4gH}{3}}$
- [ ] $V=\sqrt{gH}$
- [ ] $V=\sqrt{\dfrac{gH}{2}}$
- [ ] $V=\sqrt{2gH}$
- [ ] $V=\sqrt{\dfrac{3gH}{4}}$

# es
Un disco homogéneo de masa $M$ y radio $R$ está unido al techo por una cuerda (de masa despreciable) enrollada en su borde. El disco se suelta desde el reposo bajo la acción de la gravedad $g$, como muestra la figura. Sin considerar pérdidas de energía y suponiendo que la cuerda **no** desliza sobre el borde del disco, determina el módulo de la velocidad lineal $V$ del disco en función de la altura $H$ respecto de su posición inicial. El momento de inercia del disco alrededor de un eje perpendicular que contiene su centro de masa es $MR^2/2$.

![Un disco de radio R y masa M cuelga del techo por una cuerda vertical que sale de su borde derecho. El disco gira en sentido antihorario mientras baja. H se mide hacia abajo desde el centro del disco.](mc8b-disco.svg)

# pistas
1. La cuerda no desliza, así que la tensión no disipa energía. La energía mecánica se conserva.
2. La energía cinética tiene dos partes: la traslación del centro de masa y la rotación alrededor de él.
3. La cuerda está quieta, así que el punto del disco que la toca tiene velocidad cero. De ahí sale la relación entre $V$ y $\omega$.

# errores

1. Usa $I=MR^2$, el momento de inercia de un aro. El del disco es la mitad.
2. Es menor que la velocidad de un aro, $\sqrt{gH}$. El disco tiene menos inercia que el aro y tiene que bajar más rápido.
3. Olvida la energía de rotación, como si el disco cayera libre.
4. Invierte la fracción. De $MgH=\frac34MV^2$ sale $V^2=\frac43gH$.

# solución
Se usa la conservación de la energía, con la condición que une el giro y la bajada.

**Condición de no deslizar.** La cuerda está fija al techo y no se estira, así que su parte recta está quieta. El punto del borde que la toca tampoco se mueve en ese instante. Su velocidad es la del centro, $V$, menos la del giro, $\omega R$:

$$V-\omega R=0\quad\Rightarrow\quad \omega=\frac VR$$

**Energía.** La tensión actúa sobre un punto en reposo y no hace trabajo. Al bajar una altura $H$ desde el reposo, la energía potencial $MgH$ pasa a traslación y rotación:

$$MgH=\frac12MV^2+\frac12I\omega^2$$

**Velocidad.** Con $\omega=V/R$ e $I=\frac12MR^2$, la rotación vale $\frac12\cdot\frac12MR^2\cdot V^2/R^2=\frac14MV^2$:

$$MgH=\frac12MV^2+\frac14MV^2=\frac34MV^2$$

Se cancela $M$, se multiplica por $4/3$ y se saca la raíz:

$$V=\sqrt{\frac{4gH}{3}}$$

**Comprobación.** Por fuerzas: $Mg-F=Ma$ y $FR=I\,a/R$ dan $a=\frac23g$. Entonces $V^2=2aH=\frac43gH$, el mismo resultado.

**Error común.** Olvidar la energía de rotación. Queda $MgH=\frac12MV^2$ y $V=\sqrt{2gH}$, como si el disco cayera libre.
