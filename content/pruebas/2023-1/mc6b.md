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

# solución
Mientras la barra cae se conserva la energía. Su centro de masa baja $l/2$:

$$\frac12I\omega^2=Mg\frac l2,\qquad I=\frac13Ml^2\quad\Rightarrow\quad \omega^2=\frac{3g}{l}$$

En el golpe se conserva el momento angular respecto a $O$, porque la fuerza del pasador actúa en ese punto y no tiene torque. Como la barra queda en reposo,

$$\frac13Ml^2\,\omega=mvl\quad\Rightarrow\quad \frac mM=\frac{l\,\omega}{3v}$$

Reemplazamos $\omega$:

$$\frac mM=\frac{l}{3v}\sqrt{\frac{3g}{l}}=\sqrt{\frac{gl}{3v^2}}$$

**Comprobación.** $gl$ y $v^2$ tienen las mismas unidades, así que la razón no tiene unidades. Una partícula más pesada sale más lenta: $m$ es proporcional a $1/v$.

**Error común.** Igualar la energía de la barra con la de la partícula. El enunciado dice que la colisión es inelástica, y parte de la energía se pierde.
