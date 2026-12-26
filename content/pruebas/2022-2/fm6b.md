---
title: Una pelota lanzada de costado en una nave a 0,80c
topics: [relatividad]
paper: false
---
# pt
Uma espaçonave se move ao longo de um eixo $x$ fixo à Terra com velocidade constante de módulo $0{,}80c$, onde $c$ é a velocidade da luz. Considere também um eixo $y$ fixo à Terra e perpendicular ao eixo $x$, além de eixos $x'$ e $y'$ fixos à espaçonave e paralelos aos eixos $x$ e $y$, respectivamente. Na espaçonave, um astronauta lança uma bola com velocidade de módulo $15\un{m/s}$ na direção de $y'$ medida no referencial da espaçonave. Desprezando quaisquer efeitos gravitacionais, o módulo da componente $y$ da velocidade da bola em relação à Terra é

- [x] $9{,}0\un{m/s}$
- [ ] $12\un{m/s}$
- [ ] $15\un{m/s}$
- [ ] $0{,}80c$
- [ ] $0{,}60c$

# es
Una nave espacial se mueve a lo largo de un eje $x$ fijo a la Tierra con velocidad constante de módulo $0{,}80c$, donde $c$ es la velocidad de la luz. Considera también un eje $y$ fijo a la Tierra y perpendicular al eje $x$, además de ejes $x'$ e $y'$ fijos a la nave y paralelos a los ejes $x$ e $y$, respectivamente. En la nave, un astronauta lanza una pelota con velocidad de módulo $15\un{m/s}$ en la dirección de $y'$, medida en el sistema de referencia de la nave. Si se desprecian los efectos gravitatorios, el módulo de la componente $y$ de la velocidad de la pelota respecto de la Tierra es

# pistas
1. Las distancias perpendiculares al movimiento no se contraen: $\Delta y=\Delta y'$.
2. Aunque la distancia sea la misma, el tiempo no lo es. En la nave, la pelota no se mueve a lo largo de $x'$.
3. Halla $\gamma$ para la velocidad de la nave y compara $\Delta t$ con $\Delta t'$.

# solución
La distancia perpendicular es la misma en los dos sistemas, $\Delta y=\Delta y'$. En la nave la pelota no avanza en $x'$, así que el tiempo se dilata de forma simple, $\Delta t=\gamma\Delta t'$. Entonces

$$u_y=\frac{\Delta y}{\Delta t}=\frac{\Delta y'}{\gamma\,\Delta t'}=\frac{u'_y}{\gamma}$$

Con $v=0{,}80c$:

$$\frac1\gamma=\sqrt{1-0{,}80^2}=0{,}60$$

$$u_y=0{,}60\cdot15\un{m/s}=9{,}0\un{m/s}$$

**Comprobación.** Es el caso $u'_x=0$ de la fórmula general

$$u_y=\frac{u'_y}{\gamma\left(1+vu'_x/c^2\right)}$$

Si $v\to0$, queda $u_y=u'_y$, como en la mecánica clásica.

**Error común.** Creer que la componente perpendicular no cambia y contestar $15\un{m/s}$. Las longitudes perpendiculares no cambian, pero el tiempo sí.
