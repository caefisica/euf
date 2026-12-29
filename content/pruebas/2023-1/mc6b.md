---
title: Las masas de una barra y una partícula que chocan
topics: [cuerpo-rigido]
paper: true
---
# pt
Uma barra delgada homogênea e uniforme, de massa $M$ e comprimento $l$, é articulada em um pino $O$ que passa por uma de suas extremidades, podendo girar sem atrito num plano vertical. Liberada a partir do repouso na posição horizontal, a extremidade livre da barra sofre uma colisão inelástica com uma partícula de massa $m$, inicialmente em repouso sobre uma superfície horizontal lisa, como mostrado na figura abaixo. Essa colisão ocorre no ponto em que a barra está na sua posição vertical, com a barra permanecendo em repouso imediatamente após a colisão. Sabendo que a partícula adquire uma velocidade linear $v$ após a colisão, determine a razão $m/M$ entre as massas.

![Uma barra horizontal de massa M e comprimento l, articulada em O no extremo direito. O extremo esquerdo desce por um arco tracejado até o chão, onde está a partícula de massa m, logo abaixo de O.](mc6b-barra.svg)

- [x] $\dfrac mM=\sqrt{\dfrac{gl}{3v^2}}$
- [ ] $\dfrac mM=\sqrt{\dfrac{gl}{6v^2}}$
- [ ] $\dfrac mM=\sqrt{\dfrac{gl}{9v^2}}$
- [ ] $\dfrac mM=\sqrt{\dfrac{4gl}{3v^2}}$
- [ ] $\dfrac mM=\sqrt{\dfrac{4gl}{6v^2}}$

# es
Una barra delgada, homogénea y uniforme, de masa $M$ y longitud $l$, está articulada en un pasador $O$ que pasa por uno de sus extremos, y puede girar sin fricción en un plano vertical. Se suelta desde el reposo en la posición horizontal, y su extremo libre sufre una colisión inelástica con una partícula de masa $m$, inicialmente en reposo sobre una superficie horizontal lisa, como muestra la figura. La colisión ocurre cuando la barra está en su posición vertical, y la barra queda en reposo inmediatamente después. Si la partícula adquiere una velocidad lineal $v$ después de la colisión, determina la razón $m/M$ entre las masas.

![Una barra horizontal de masa M y longitud l, articulada en O en el extremo derecho. El extremo izquierdo baja por un arco punteado hasta el piso, donde está la partícula de masa m, justo debajo de O.](mc6b-barra.svg)

# pistas
1. Primero halla la velocidad angular de la barra justo antes del golpe, con la energía.
2. La colisión es inelástica: ahí la energía no se conserva. Busca una cantidad que sí se conserve aunque el pasador empuje a la barra.
3. El momento angular respecto a $O$ es $I\omega$ para la barra, con $I=\frac13Ml^2$, y $mvl$ para la partícula.

# errores

1. Olvida el $\frac12$ de la energía de rotación. Al igualar $I\omega^2$ con $\frac12Mgl$ sale $\omega^2=\dfrac{3g}{2l}$, la mitad de lo correcto.
2. Corresponde a $\omega^2=g/l$ al llegar abajo. La energía de la barra da el triple, $3g/l$.
3. Usa el momento de inercia respecto al centro, $\frac1{12}Ml^2$, en la energía. La barra gira alrededor del extremo, y le toca $\frac13Ml^2$.
4. Hace bajar el centro de masa una distancia $l$. Solo baja $l/2$.

# solución
Hay dos etapas con leyes distintas. En la caída se conserva la energía. En la colisión se pierde energía, pero se conserva el momento angular respecto a $O$.

**Momento de inercia.** Para una barra uniforme que gira alrededor de un extremo, con $M/l$ de masa por unidad de longitud,

$$I=\int_0^l\frac Ml\,s^2\,\dd s=\frac13Ml^2$$

**La caída.** No hay fricción y el pasador no hace trabajo. El centro de masa está a $l/2$ de $O$ y baja $l/2$:

$$\frac12\left(\frac13Ml^2\right)\omega^2=Mg\frac l2$$

Se cancela $M$ y se despeja la velocidad angular justo antes del golpe:

$$\omega^2=\frac{3g}{l}$$

**La colisión.** Es muy breve. La fuerza del pasador actúa en $O$ y no tiene torque respecto a ese punto. Los pesos y la normal tampoco: en ese instante la barra está vertical y la partícula está justo debajo de $O$. Entonces el momento angular respecto a $O$ se conserva.

Antes solo gira la barra. Después solo se mueve la partícula, a una distancia $l$ de $O$ y con velocidad perpendicular a la barra:

$$\frac13Ml^2\,\omega=mvl$$

**Razón.** Se divide entre $Mvl$:

$$\frac mM=\frac{l\,\omega}{3v}=\frac{l}{3v}\sqrt{\frac{3g}{l}}$$

El factor $l/(3v)$ entra en la raíz como $l^2/(9v^2)$:

$$\frac mM=\sqrt{\frac{l^2}{9v^2}\cdot\frac{3g}{l}}=\sqrt{\frac{gl}{3v^2}}$$

**Comprobación.** $gl$ y $v^2$ tienen las mismas unidades, así que la razón no tiene unidades. Una partícula más pesada sale más lenta: $m$ es proporcional a $1/v$.

**Error común.** Igualar la energía de la barra con la de la partícula. El enunciado dice que la colisión es inelástica, y parte de la energía se pierde.
