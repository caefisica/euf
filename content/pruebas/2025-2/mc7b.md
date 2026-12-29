---
title: Una barra que oscila con un resorte
topics: [oscilaciones, cuerpo-rigido]
paper: true
---
# pt
Uma mola de massa desprezível e constante elástica $k$ está presa, em uma de suas extremidades, a uma parede. A outra extremidade da mola está ligada a uma das extremidades de uma barra delgada de comprimento $L$ e massa $M$. A barra está presa a uma base, mas pode girar livremente em torno de seu eixo de simetria. Na posição de equilíbrio, a mola está relaxada e o ponto de contato faz um ângulo nulo com a vertical, como mostrado na figura. Considerando pequenas oscilações em torno do equilíbrio, determine a frequência angular $\omega_0$ das oscilações da barra. Suponha que a barra seja homogênea, de modo que o momento de inércia relevante é $I=\frac{ML^2}{12}$.

![Uma barra vertical de comprimento L e massa M gira em torno do seu centro, preso a uma base. Uma mola horizontal de constante k liga a parede à ponta de cima da barra.](mc7b-barra.svg)

- [x] $\sqrt{\dfrac{3k}{M}}$
- [ ] $\sqrt{\dfrac kM}$
- [ ] $\sqrt{\dfrac{12k}{M}}$
- [ ] $\sqrt{\dfrac{4k}{M}}$
- [ ] $\sqrt{\dfrac{k}{4M}}$

# es
Un resorte de masa despreciable y constante elástica $k$ está sujeto por un extremo a una pared. El otro extremo del resorte está unido a uno de los extremos de una barra delgada de longitud $L$ y masa $M$. La barra está sujeta a una base, pero puede girar libremente alrededor de su eje de simetría. En la posición de equilibrio, el resorte está relajado y el punto de contacto forma un ángulo nulo con la vertical, como muestra la figura. Para pequeñas oscilaciones alrededor del equilibrio, determina la frecuencia angular $\omega_0$ de las oscilaciones de la barra. Supón que la barra es homogénea, de modo que el momento de inercia relevante es $I=\frac{ML^2}{12}$.

![Una barra vertical de longitud L y masa M gira alrededor de su centro, sujeto a una base. Un resorte horizontal de constante k une la pared con el extremo superior de la barra.](mc7b-barra.svg)

# pistas
1. La barra solo gira alrededor de su centro. Usa $\tau=I\ddot\theta$.
2. ¿A qué distancia del eje está el extremo donde tira el resorte? No es $L$.
3. Para un giro pequeño $\theta$, esa distancia da a la vez el estiramiento del resorte y el brazo de la fuerza.

# errores

1. Es la frecuencia de un bloque que se traslada sujeto al resorte. La barra gira, y cuentan su momento de inercia y el brazo $L/2$.
2. Toma $L$ como brazo. El eje pasa por el centro, así que el resorte actúa a $L/2$.
3. Con el brazo correcto, $L/2$, exigiría $I=\frac{ML^2}{16}$. El de la barra respecto de su centro es $\frac{ML^2}{12}$.
4. El brazo es correcto, $L/2$, pero usa $I=ML^2$, como si toda la masa estuviera a una distancia $L$ del eje.

# solución
La barra solo puede girar, así que se usa la segunda ley para la rotación alrededor del centro: $I\ddot\theta$ es igual a la suma de los torques.

**Torques.** El peso y la fuerza de la base actúan en el centro y no producen torque. Solo cuenta el resorte.

**Fuerza del resorte.** El eje pasa por el centro de la barra, y el resorte está en un extremo, a una distancia $L/2$. Para un giro $\theta$, ese extremo se mueve en horizontal $\frac L2\sen\theta$. Para ángulos pequeños, $\sen\theta\approx\theta$, y el resorte se deforma $\frac L2\theta$. Su fuerza es $k\frac L2\theta$.

**Brazo.** El resorte es horizontal y el extremo está a una altura $\frac L2\cos\theta\approx\frac L2$ sobre el centro. El torque se opone al giro:

$$I\ddot\theta=-\left(k\,\frac L2\theta\right)\frac L2=-\frac{kL^2}{4}\,\theta$$

**Frecuencia.** Con $I=\frac{1}{12}ML^2$, se divide entre $I$:

$$\ddot\theta=-\frac{12}{ML^2}\cdot\frac{kL^2}{4}\,\theta=-\frac{3k}{M}\,\theta$$

Es la ecuación del oscilador armónico, $\ddot\theta=-\omega_0^2\theta$:

$$\omega_0=\sqrt{\frac{3k}{M}}$$

**Comprobación.** La longitud $L$ se cancela, y $k/M$ tiene unidades $\un{s^{-2}}$. La barra oscila más rápido que una masa $M$ sujeta al resorte, porque casi toda su masa se mueve menos que el extremo.

**Error común.** Tomar $L$ como brazo en lugar de $L/2$. Eso da $\sqrt{12k/M}$.
