---
title: Un disco cae sobre otro que gira, con I₂ = I/2
topics: [cuerpo-rigido]
paper: false
---
# pt
Um disco uniforme de momento de inércia $I_1=I$ é montado sobre um eixo vertical de massa desprezível e gira livremente com velocidade angular $\omega_0$. Em um dado instante, deixa-se cair sobre esse disco girante (de uma altura desprezível) um outro disco uniforme de momento de inércia $I_2=I/2$ e velocidade angular nula, como mostrado na figura. Devido ao atrito entre as superfícies dos discos, eles passam a girar juntos com velocidade angular $\omega_f$. Determine a velocidade angular final $\omega_f$ do conjunto dos dois discos, assumindo que o eixo de rotação do sistema passa pelo seu centro de simetria. A energia cinética (de rotação) se conserva no processo?

![Um disco grande gira com velocidade angular ω0 sobre um eixo vertical. Acima dele, no mesmo eixo, há um disco menor.](mc4a-discos.svg)

- [x] $\omega_f=\frac23\omega_0$. A energia cinética de rotação não se conserva.
- [ ] $\omega_f=\frac23\omega_0$. A energia cinética de rotação se conserva.
- [ ] $\omega_f=\frac32\omega_0$. A energia cinética de rotação não se conserva.
- [ ] $\omega_f=\frac32\omega_0$. A energia cinética de rotação se conserva.
- [ ] $\omega_f=\frac{\sqrt2}{\sqrt3}\omega_0$. A energia cinética de rotação se conserva.

# es
Un disco uniforme de momento de inercia $I_1=I$ está montado sobre un eje vertical de masa despreciable y gira libremente con velocidad angular $\omega_0$. En cierto instante se deja caer sobre él (desde una altura despreciable) otro disco uniforme, de momento de inercia $I_2=I/2$ y velocidad angular nula, como muestra la figura. Por el roce entre las superficies de los discos, terminan girando juntos con velocidad angular $\omega_f$. Determina la velocidad angular final $\omega_f$ del conjunto de los dos discos, si el eje de rotación del sistema pasa por su centro de simetría. ¿Se conserva la energía cinética (de rotación) en el proceso?

![Un disco grande gira con velocidad angular ω0 sobre un eje vertical. Encima de él, en el mismo eje, hay un disco más pequeño.](mc4a-discos.svg)

- [x] $\omega_f=\frac23\omega_0$. La energía cinética de rotación no se conserva.
- [ ] $\omega_f=\frac23\omega_0$. La energía cinética de rotación se conserva.
- [ ] $\omega_f=\frac32\omega_0$. La energía cinética de rotación no se conserva.
- [ ] $\omega_f=\frac32\omega_0$. La energía cinética de rotación se conserva.
- [ ] $\omega_f=\frac{\sqrt2}{\sqrt3}\omega_0$. La energía cinética de rotación se conserva.

# pistas
1. El roce entre los discos es una fuerza interna. ¿Qué magnitud no puede cambiar?
2. Los discos resbalan uno sobre otro hasta que igualan sus velocidades. Piensa en un choque totalmente inelástico.
3. Al final los dos giran juntos, con momento de inercia $I_1+I_2$.

# errores

1. La velocidad es correcta, pero con ella la energía final es $\frac23$ de la inicial. El roce entre los discos disipa el resto.
2. Invierte el cociente de los momentos de inercia. Al sumarse un disco en reposo, el conjunto gira más despacio, no más rápido.
3. Invierte el cociente de los momentos de inercia. Con esa velocidad, la energía ni siquiera se conservaría: aumentaría.
4. Sale de igualar las energías inicial y final. El roce disipa energía, y lo que se conserva es el momento angular.

# solución
Es una colisión inelástica de rotación. El momento angular da $\omega_f$, y con ella se compara la energía antes y después.

**Momento angular.** El roce entre los discos es interno: el torque que frena a uno acelera al otro. El eje no tiene roce y los pesos son paralelos a él, así que no hay torque externo a lo largo del eje. El momento angular se conserva.

Al inicio solo gira el primer disco. Al final los dos giran juntos, y sus momentos de inercia se suman:

$$I\omega_0=\left(I+\frac I2\right)\omega_f=\frac{3I}{2}\,\omega_f$$

Se multiplica por $2/(3I)$:

$$\omega_f=\frac23\omega_0$$

**Energía cinética.** Antes era $K_0=\frac12I\omega_0^2$. Después,

$$K_f=\frac12\cdot\frac{3I}{2}\cdot\omega_f^2=\frac12\cdot\frac{3I}{2}\cdot\frac49\omega_0^2$$

$$K_f=\frac13I\omega_0^2=\frac23K_0$$

No se conserva. El roce convierte en calor un tercio de la energía mientras los discos resbalan.

**Comprobación.** Con $L$ fijo, $K=L^2/(2I_{\text{total}})$. Si el momento de inercia crece en un factor $3/2$, la energía baja en un factor $2/3$.

**Error común.** Suponer que la energía se conserva. Eso da $\omega_f=\sqrt{2/3}\omega_0$, pero entonces el momento angular aumentaría sin ningún torque externo.
