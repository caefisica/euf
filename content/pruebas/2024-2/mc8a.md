---
title: Momento canónico del bloque con un péndulo colgado
topics: [lagrange]
paper: true
---
# pt
Um bloco de massa $M$ é confinado a se movimentar sobre um trilho de ar com atrito desprezível, sua posição sendo descrita pela coordenada $x$ ($y=0$). Preso a esse bloco, há uma haste de massa desprezível e comprimento $L$, com uma partícula de massa $m$ presa na outra extremidade, sob a ação da força gravitacional. A massa $m$ pode oscilar no plano $xy$, fazendo um ângulo $\theta$ com a vertical, como ilustrado na figura. Expressando a lagrangiana $\mathcal L$ do sistema em termos de $(x,\theta,\dot x,\dot\theta)$, encontre o momento canônico $p_x=\dfrac{\partial\mathcal L}{\partial\dot x}$.

![Um bloco de massa M sobre um trilho horizontal. Dele pende uma haste de comprimento L com a massa m na ponta, inclinada para o lado de x positivo com ângulo θ em relação à vertical. O eixo x aponta para a direita e o eixo y para cima.](mc8a-carro.svg)

- [x] $p_x=(m+M)\dot x+mL\dot\theta\cos\theta$
- [ ] $p_x=(m+M)\dot x$
- [ ] $p_x=(m+M)\dot x+mL\dot\theta\sen\theta$
- [ ] $p_x=(m+M)\dot x-mL\dot\theta\sen\theta$
- [ ] $p_x=(m+M)\dot x-mL\dot\theta\cos\theta$

# es
Un bloque de masa $M$ solo puede moverse sobre un riel de aire con fricción despreciable, y su posición se describe con la coordenada $x$ ($y=0$). Del bloque cuelga una varilla de masa despreciable y longitud $L$, con una partícula de masa $m$ en el otro extremo, bajo la acción de la gravedad. La masa $m$ puede oscilar en el plano $xy$ y forma un ángulo $\theta$ con la vertical, como muestra la figura. Expresa el lagrangiano $\mathcal L$ del sistema en función de $(x,\theta,\dot x,\dot\theta)$ y halla el momento canónico $p_x=\dfrac{\partial\mathcal L}{\partial\dot x}$.

![Un bloque de masa M sobre un riel horizontal. De él cuelga una varilla de longitud L con la masa m en la punta, inclinada hacia el lado de x positivo con ángulo θ respecto a la vertical. El eje x apunta a la derecha y el eje y hacia arriba.](mc8a-carro.svg)

# pistas
1. Escribe la posición de la masa $m$ en función de $x$ y $\theta$, y derívala respecto al tiempo.
2. La velocidad horizontal de $m$ es la suma de la del bloque y la del péndulo. Al elevarla al cuadrado aparece un término cruzado.
3. La energía potencial no depende de las velocidades, así que no aporta al momento canónico.

# errores

1. Solo vale si la varilla no gira. Cuando $\dot\theta\neq0$, la masa $m$ también se mueve respecto al bloque.
2. El término con $\dot\theta$ se anula en $\theta=0$, justo donde la masa se mueve en horizontal respecto al bloque. Ahí tiene que ser máximo.
3. Sale de escribir $x_m=x+L\cos\theta$, como si $\theta$ se midiera desde la horizontal. Se mide desde la vertical.
4. Pone la masa del lado de $x$ negativo, con $x_m=x-L\sen\theta$. En la figura, $\theta$ crece hacia $x$ positivo.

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

**Momento canónico.** Se deriva respecto a $\dot x$ con $\theta$ y $\dot\theta$ fijos. Solo cuentan el primer término y el que tiene $\dot x\dot\theta$:

$$p_x=\frac{\partial\mathcal L}{\partial\dot x}=(m+M)\dot x+mL\dot\theta\cos\theta$$

**Comprobación.** Es el momento lineal horizontal total, $M\dot x+m\dot x_m$. Como $\mathcal L$ no depende de $x$, se conserva, igual que en un sistema sin fuerzas externas horizontales.

**Error común.** Escribir $x_m=x+L\cos\theta$ cambia el coseno por un seno. Aquí $\theta$ se mide desde la vertical.
