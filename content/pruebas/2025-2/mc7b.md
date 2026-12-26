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

# solución
El eje pasa por el centro de la barra, así que el resorte tira a una distancia $L/2$. Para un giro pequeño $\theta$, se estira $\frac L2\theta$:

$$I\ddot\theta=-\left(k\,\frac L2\theta\right)\frac L2=-\frac{kL^2}{4}\,\theta$$

El peso actúa en el centro y no produce torque. Con $I=\frac{1}{12}ML^2$:

$$\ddot\theta=-\frac{12}{ML^2}\cdot\frac{kL^2}{4}\,\theta=-\frac{3k}{M}\,\theta$$

$$\omega_0=\sqrt{\frac{3k}{M}}$$

**Comprobación.** La longitud $L$ se cancela, y $k/M$ tiene unidades $\un{s^{-2}}$. La barra oscila más rápido que una masa $M$ sujeta al resorte, porque casi toda su masa se mueve menos que el extremo.

**Error común.** Tomar $L$ como brazo en lugar de $L/2$. Eso da $\sqrt{12k/M}$.
