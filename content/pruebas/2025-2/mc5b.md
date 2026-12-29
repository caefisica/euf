---
title: Con qué ángulo llega al suelo
topics: [newton]
paper: true
flawed: true
---
# pt
Um bloco de massa $M$ é liberado do repouso no ponto $A$, localizado no topo de uma plataforma com altura $H$. Sob ação da gravidade, o bloco desliza sem atrito ao longo da superfície da plataforma até ser lançado horizontalmente a partir do ponto $B$, situado a uma altura $h$, conforme ilustrado na figura. O bloco então atinge o solo no ponto $C$, com o vetor velocidade fazendo um ângulo $\theta$ com a horizontal. Despreze o atrito com o ar. Com base nessas informações, determine o ângulo $\theta$ como função de $H$ e $h$.

![Um bloco no ponto A, no topo de uma plataforma de altura H. A superfície desce em curva até o ponto B, horizontal, a uma altura h do solo. De B, o bloco cai até C, onde sua velocidade v aponta para baixo da horizontal, com um ângulo θ.](mc5b-plataforma.svg)

- [x] $\theta=\operatorname{arctg}\left(\dfrac{h}{H-h}\right)$
- [ ] $\theta=\operatorname{arctg}\left(\dfrac hH\right)$
- [ ] $\theta=\operatorname{arctg}\left(\dfrac{H-h}{h}\right)$
- [ ] $\theta=\operatorname{arctg}\left(\dfrac Hh\right)$
- [ ] $\theta=\operatorname{arctg}\left(\dfrac{h}{H+h}\right)$

# es
Un bloque de masa $M$ se suelta del reposo en el punto $A$, en lo alto de una plataforma de altura $H$. Por acción de la gravedad, el bloque se desliza sin fricción por la superficie de la plataforma hasta salir lanzado horizontalmente desde el punto $B$, situado a una altura $h$, como muestra la figura. El bloque llega al suelo en el punto $C$, donde el vector velocidad forma un ángulo $\theta$ con la horizontal. Desprecia la resistencia del aire. Con esta información, determina el ángulo $\theta$ en función de $H$ y $h$.

![Un bloque en el punto A, en lo alto de una plataforma de altura H. La superficie baja en curva hasta el punto B, horizontal, a una altura h del suelo. Desde B, el bloque cae hasta C, donde su velocidad v apunta por debajo de la horizontal, con un ángulo θ.](mc5b-plataforma.svg)

# pistas
1. La tangente de $\theta$ es la velocidad vertical en $C$ dividida entre la horizontal.
2. La velocidad horizontal es la que el bloque ganó al bajar de $A$ a $B$. La vertical es la que gana al caer de $B$ a $C$.
3. Mira qué pasa con el ángulo cuando $h$ es casi cero y cuando $h$ es casi $H$. Eso descarta casi todas las opciones.

# errores

1. Usa toda la altura $H$ para la velocidad horizontal. Con $h=H$ el bloque cae casi en vertical y el ángulo debería ser $90°$, pero esta opción da $45°$.
2. Invierte la fracción. Con $h\to0$ el bloque sale casi a ras del suelo y el ángulo debería ser cero, pero esta opción da $90°$.
3. Invierte la fracción y usa toda la altura $H$. Con $h\to0$ da $90°$ en lugar de cero.
4. Suma las alturas en lugar de restarlas. Con $h=H$ el ángulo debería ser $90°$, y esta opción da unos $27°$.

# solución
El ángulo de la velocidad en $C$ sale de sus dos componentes. Cada una se gana en una etapa distinta.

**Componente horizontal.** De $A$ a $B$ no hay fricción y se conserva la energía mecánica. El bloque parte del reposo, baja $H-h$ y sale de $B$ en horizontal:

$$\frac12Mv_x^2=Mg(H-h)\quad\Rightarrow\quad v_x^2=2g(H-h)$$

Desde $B$ solo actúa el peso, que es vertical, y $v_x$ no cambia hasta $C$.

**Componente vertical.** En $B$ es cero. El bloque cae una altura $h$ con aceleración $g$:

$$v_y^2=2gh$$

**Cociente.** Se dividen los cuadrados, y $2g$ se cancela:

$$\frac{v_y^2}{v_x^2}=\frac{h}{H-h}$$

La opción oficial tiene justo este cociente:

$$\theta=\operatorname{arctg}\left(\frac{h}{H-h}\right)$$

**Un detalle del enunciado.** La opción oficial olvida una raíz. El ángulo cumple $\operatorname{tg}\theta=v_y/v_x$, sin cuadrados, así que el resultado correcto es

$$\theta=\operatorname{arctg}\sqrt{\frac{h}{H-h}}$$

Ninguna de las cinco opciones lo tiene. Aquí marcamos la respuesta oficial, que es la que más se le parece: solo coincide con el valor correcto cuando $h=H/2$, donde las dos dan $45°$.

**Comprobación.** Si $h\to0$, el bloque sale casi a ras del suelo y $\theta\to0$. Si $h\to H$, casi no tiene velocidad horizontal y $\theta\to90°$. La opción oficial es la única de las cinco que cumple los dos límites.
