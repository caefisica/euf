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

# errores

1. Es el momento de un péndulo con el punto de suspensión fijo. Aquí el bloque se mueve y agrega un término con $\dot x$.
2. El término con $\dot x$ se anula en $\theta=0$, justo donde el giro mueve la masa en la misma dirección que el bloque. Ahí tiene que ser máximo.
3. Pone la masa del lado de $x$ negativo, con $x_m=x-L\sen\theta$. En la figura, $\theta$ crece hacia $x$ positivo.
4. Sale de escribir $x_m=x+L\cos\theta$, como si $\theta$ se midiera desde la horizontal. Se mide desde la vertical.

# solución
Se escribe la velocidad de la partícula respecto al riel, con ella el lagrangiano $\mathcal L=T-U$, y se deriva.

**Posición.** La partícula cuelga del bloque, y $\theta$ se mide desde la vertical:

$$x_m=x+L\sen\theta,\qquad y_m=-L\cos\theta$$

**Velocidad.** Se deriva en el tiempo:

$$\dot x_m=\dot x+L\dot\theta\cos\theta,\qquad\dot y_m=L\dot\theta\sen\theta$$

Se elevan al cuadrado:

$$\dot x_m^2=\dot x^2+2L\dot x\dot\theta\cos\theta+L^2\dot\theta^2\cos^2\theta$$

$$\dot y_m^2=L^2\dot\theta^2\sen^2\theta$$

Al sumar, $\sen^2\theta+\cos^2\theta=1$:

$$v_m^2=\dot x^2+2L\dot x\dot\theta\cos\theta+L^2\dot\theta^2$$

**Energías.** El bloque se mueve con $\dot x$ y no cambia de altura:

$$T=\frac12M\dot x^2+\frac12mv_m^2$$

$$U=mgy_m=-mgL\cos\theta$$

**Lagrangiano.** Se juntan los términos con $\dot x^2$:

$$\mathcal L=\frac12(M+m)\dot x^2+\frac12mL^2\dot\theta^2$$
$$\qquad+\,mL\dot x\dot\theta\cos\theta+mgL\cos\theta$$

**Momento canónico.** Se deriva respecto a $\dot\theta$ con $\theta$ y $\dot x$ fijos. Solo cuentan el término con $\dot\theta^2$ y el que tiene $\dot x\dot\theta$:

$$p_\theta=\frac{\partial\mathcal L}{\partial\dot\theta}=mL^2\dot\theta+mL\dot x\cos\theta$$

**Comprobación.** Es el momento angular de $m$ respecto al punto de suspensión: la distancia $L$ por $m$ veces la velocidad perpendicular a la varilla, $L\dot\theta+\dot x\cos\theta$. Con el bloque quieto queda $mL^2\dot\theta$, el del péndulo simple.

**Error común.** Si olvidas que el punto de suspensión se mueve, pierdes el término con $\dot x$.
