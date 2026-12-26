---
title: Un disco que oscila con un resorte
topics: [oscilaciones, cuerpo-rigido]
paper: true
---
# pt
Uma mola de massa desprezível e constante elástica $k$ está presa, em uma de suas extremidades, a uma parede. A outra extremidade está ligada a um disco de raio $R$ e massa $M$, numa posição que dista $b$ do seu centro. O disco está preso a uma base, mas pode girar livremente em torno de seu eixo de simetria. Na posição de equilíbrio, a mola está relaxada e o ponto de contato faz um ângulo nulo com a vertical, como mostrado na figura. Considerando pequenas oscilações em torno do equilíbrio, determine a frequência angular $\omega_0$ das oscilações do disco. Suponha que o disco seja homogêneo, de modo que o momento de inércia relevante é $I=\frac{MR^2}{2}$.

![Um disco de massa M gira em torno do seu centro, preso a uma base. Uma mola horizontal de constante k liga a parede a um ponto do disco, a uma distância b acima do centro.](mc7a-disco.svg)

- [x] $\sqrt{\dfrac{2kb^2}{MR^2}}$
- [ ] $\sqrt{\dfrac{kb^2}{MR^2}}$
- [ ] $\sqrt{\dfrac{2kb}{MR}}$
- [ ] $\sqrt{\dfrac{kb^2}{2MR^2}}$
- [ ] $\sqrt{\dfrac kM}$

# es
Un resorte de masa despreciable y constante elástica $k$ está sujeto por un extremo a una pared. El otro extremo está unido a un disco de radio $R$ y masa $M$, en un punto a distancia $b$ de su centro. El disco está sujeto a una base, pero puede girar libremente alrededor de su eje de simetría. En la posición de equilibrio, el resorte está relajado y el punto de contacto forma un ángulo nulo con la vertical, como muestra la figura. Para pequeñas oscilaciones alrededor del equilibrio, determina la frecuencia angular $\omega_0$ de las oscilaciones del disco. Supón que el disco es homogéneo, de modo que el momento de inercia relevante es $I=\frac{MR^2}{2}$.

![Un disco de masa M gira alrededor de su centro, sujeto a una base. Un resorte horizontal de constante k une la pared con un punto del disco, a una distancia b por encima del centro.](mc7a-disco.svg)

# pistas
1. El disco solo gira. Plantea la segunda ley para la rotación alrededor de su centro: $\tau=I\ddot\theta$.
2. Si el disco gira un ángulo pequeño $\theta$, el punto de contacto se mueve $b\theta$ en horizontal. Eso es lo que se estira el resorte.
3. La distancia $b$ entra dos veces: en el estiramiento y en el brazo de la fuerza.

# solución
Para un giro pequeño $\theta$, el punto de contacto se desplaza $x\approx b\theta$. La fuerza del resorte es $kb\theta$ y su brazo respecto del centro es $b$:

$$I\ddot\theta=-(kb\theta)\,b=-kb^2\theta$$

El peso y la fuerza de la base actúan en el centro y no producen torque. Con $I=\frac12MR^2$:

$$\ddot\theta=-\frac{2kb^2}{MR^2}\,\theta\quad\Rightarrow\quad\omega_0=\sqrt{\frac{2kb^2}{MR^2}}$$

**Comprobación.** Si $b\to0$, el resorte tira del centro, no produce torque y $\omega_0\to0$. La energía da lo mismo: $\frac12I\dot\theta^2+\frac12k(b\theta)^2$ es un oscilador con $\omega_0^2=kb^2/I$.

**Error común.** Contar $b$ una sola vez. El estiramiento es $b\theta$ y el brazo también es $b$, así que el resultado lleva $b^2$.
