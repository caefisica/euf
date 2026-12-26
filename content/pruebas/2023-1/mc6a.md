---
title: Una barra que cae y golpea una partícula
topics: [cuerpo-rigido]
paper: true
---
# pt
Uma barra delgada homogênea e uniforme, de massa $M$ e comprimento $l$, é articulada em um pino $O$ que passa por uma de suas extremidades, podendo girar sem atrito num plano vertical. Liberada a partir do repouso na posição horizontal, a extremidade livre da barra sofre uma colisão inelástica com uma partícula de massa $m$, inicialmente em repouso sobre uma superfície horizontal lisa, como mostrado na figura abaixo. Essa colisão ocorre no ponto em que a barra está na sua posição vertical, com a barra permanecendo em repouso imediatamente após a colisão. Em vista disso, determine a velocidade linear da partícula após a colisão.

![Uma barra horizontal de massa M e comprimento l, articulada em O no extremo direito. O extremo esquerdo desce por um arco tracejado até o chão, onde está a partícula de massa m, logo abaixo de O.](mc6a-barra.svg)

- [x] $v=\dfrac Mm\sqrt{\dfrac{gl}{3}}$
- [ ] $v=\dfrac Mm\sqrt{\dfrac{gl}{6}}$
- [ ] $v=\dfrac Mm\sqrt{\dfrac{gl}{9}}$
- [ ] $v=\dfrac Mm\sqrt{\dfrac{4gl}{3}}$
- [ ] $v=\dfrac Mm\sqrt{\dfrac{4gl}{6}}$

# es
Una barra delgada, homogénea y uniforme, de masa $M$ y longitud $l$, está articulada en un pasador $O$ que pasa por uno de sus extremos, y puede girar sin fricción en un plano vertical. Se suelta desde el reposo en la posición horizontal, y su extremo libre sufre una colisión inelástica con una partícula de masa $m$, inicialmente en reposo sobre una superficie horizontal lisa, como muestra la figura. La colisión ocurre cuando la barra está en su posición vertical, y la barra queda en reposo inmediatamente después. Determina la velocidad lineal de la partícula después de la colisión.

![Una barra horizontal de masa M y longitud l, articulada en O en el extremo derecho. El extremo izquierdo baja por un arco punteado hasta el piso, donde está la partícula de masa m, justo debajo de O.](mc6a-barra.svg)

# pistas
1. Separa el problema en dos: la caída, donde se conserva la energía, y la colisión, donde no.
2. En la caída, el centro de masa baja $l/2$. El momento de inercia de la barra respecto a su extremo es $\frac13Ml^2$.
3. En la colisión, el pasador ejerce una fuerza. ¿Respecto a qué punto no produce torque?

# solución
**La caída.** El centro de masa baja $l/2$ y esa energía pasa a la rotación alrededor de $O$:

$$Mg\frac l2=\frac12\left(\frac13Ml^2\right)\omega^2\quad\Rightarrow\quad \omega=\sqrt{\frac{3g}{l}}$$

**La colisión.** La fuerza del pasador no tiene torque respecto a $O$, así que se conserva el momento angular respecto a ese punto. La barra queda quieta y toda su parte pasa a la partícula:

$$\frac13Ml^2\,\omega=mvl$$

$$v=\frac{Ml}{3m}\sqrt{\frac{3g}{l}}=\frac Mm\sqrt{\frac{gl}{3}}$$

**Comprobación.** La energía final entre la inicial es $\dfrac{mv^2/2}{Mgl/2}=\dfrac{M}{3m}$. En una colisión inelástica tiene que ser menor que 1, así que hace falta $m>M/3$.

**Error común.** Conservar el momento lineal. El pasador empuja a la barra durante el golpe, y ese impulso cambia el momento lineal total.
