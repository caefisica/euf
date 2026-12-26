---
title: Momento canónico del ángulo de un péndulo en un bloque móvil
topics: [lagrange]
paper: true
---
# pt
Um bloco de massa $M$ é confinado a se movimentar sobre um trilho de ar com atrito desprezível, sua posição sendo descrita pela coordenada $x$ ($y=0$). Preso a esse bloco, há uma haste de massa desprezível e comprimento $L$, com uma partícula de massa $m$ presa na outra extremidade, sob a ação da força gravitacional. A massa $m$ pode oscilar no plano $xy$, fazendo um ângulo $\theta$ com a vertical, como ilustrado na figura. Expressando a lagrangiana $\mathcal L$ do sistema em termos de $(x,\theta,\dot x,\dot\theta)$, encontre o momento canônico $p_\theta=\dfrac{\partial\mathcal L}{\partial\dot\theta}$.

![Um bloco de massa M sobre um trilho horizontal. Dele pende uma haste de comprimento L com a massa m na ponta, inclinada para o lado de x positivo com ângulo θ em relação à vertical. O eixo x aponta para a direita e o eixo y para cima.](mc8a-carro.svg)

- [x] $p_\theta=mL^2\dot\theta+mL\dot x\cos\theta$
- [ ] $p_\theta=mL^2\dot\theta$
- [ ] $p_\theta=mL^2\dot\theta+mL\dot x\sen\theta$
- [ ] $p_\theta=mL^2\dot\theta-mL\dot x\cos\theta$
- [ ] $p_\theta=mL^2\dot\theta-mL\dot x\sen\theta$

# es
Un bloque de masa $M$ solo puede moverse sobre un riel de aire con fricción despreciable, y su posición se describe con la coordenada $x$ ($y=0$). Del bloque cuelga una varilla de masa despreciable y longitud $L$, con una partícula de masa $m$ en el otro extremo, bajo la acción de la gravedad. La masa $m$ puede oscilar en el plano $xy$ y forma un ángulo $\theta$ con la vertical, como muestra la figura. Expresa el lagrangiano $\mathcal L$ del sistema en función de $(x,\theta,\dot x,\dot\theta)$ y halla el momento canónico $p_\theta=\dfrac{\partial\mathcal L}{\partial\dot\theta}$.

![Un bloque de masa M sobre un riel horizontal. De él cuelga una varilla de longitud L con la masa m en la punta, inclinada hacia el lado de x positivo con ángulo θ respecto a la vertical. El eje x apunta a la derecha y el eje y hacia arriba.](mc8a-carro.svg)

# pistas
1. Escribe la posición de la masa $m$ en función de $x$ y $\theta$, y derívala respecto al tiempo.
2. La velocidad horizontal de $m$ es la suma de la del bloque y la del péndulo. Al elevarla al cuadrado aparece un término cruzado.
3. La energía potencial no depende de las velocidades, así que no aporta al momento canónico.

# solución
La posición de la partícula es

$$x_m=x+L\sen\theta,\qquad y_m=-L\cos\theta$$

Sus velocidades son

$$\dot x_m=\dot x+L\dot\theta\cos\theta,\qquad\dot y_m=L\dot\theta\sen\theta$$

Al elevar al cuadrado y sumar, con $\sen^2\theta+\cos^2\theta=1$, el lagrangiano queda

$$\mathcal L=\frac12(M+m)\dot x^2+\frac12mL^2\dot\theta^2$$
$$\qquad+\,mL\dot x\dot\theta\cos\theta+mgL\cos\theta$$

Derivamos respecto a $\dot\theta$:

$$p_\theta=\frac{\partial\mathcal L}{\partial\dot\theta}=mL^2\dot\theta+mL\dot x\cos\theta$$

**Comprobación.** Es el momento angular de $m$ respecto al punto de suspensión: la distancia $L$ por $m$ veces la velocidad perpendicular a la varilla, $L\dot\theta+\dot x\cos\theta$. Con el bloque quieto queda $mL^2\dot\theta$, el del péndulo simple.

**Error común.** Si olvidas que el punto de suspensión se mueve, pierdes el término con $\dot x$.
