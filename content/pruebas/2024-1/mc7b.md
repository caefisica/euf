---
title: Cuerda con un extremo libre que sostiene un bloque
topics: [oscilaciones, newton]
paper: true
---
# pt
Um bloco de massa $M$ está em repouso sobre um plano inclinado sem atrito, de inclinação $\theta$, sustentado por uma corda de massa $m$ e comprimento $L$, como mostrado na figura abaixo. A corda está presa ao bloco, porém está livre para se movimentar ao longo do eixo do suporte, na extremidade oposta. Dada essa configuração do sistema e sabendo que $m\ll M$, determine a menor frequência de oscilação $f_1$ de uma onda mecânica na corda. Expresse seu resultado como função de $m$, $M$, $g$, $\theta$ e $L$. Trate a corda como unidimensional.

![Um bloco de massa M sobre um plano inclinado de ângulo θ, com a parte alta à esquerda. Uma corda de comprimento L, paralela ao plano, vai do bloco a um anel que desliza em uma haste perpendicular ao plano.](mc7b-cuerda-aro.svg)

- [x] $f_1=\dfrac14\sqrt{\dfrac{Mg\sen\theta}{mL}}$
- [ ] $f_1=\dfrac12\sqrt{\dfrac{Mg\sen\theta}{mL}}$
- [ ] $f_1=\dfrac32\sqrt{\dfrac{Mg\sen\theta}{mL}}$
- [ ] $f_1=\dfrac34\sqrt{\dfrac{Mg\cos\theta}{mL}}$
- [ ] $f_1=\sqrt{\dfrac{Mg\cos\theta}{mL}}$

# es
Un bloque de masa $M$ está en reposo sobre un plano inclinado sin fricción, de inclinación $\theta$, sostenido por una cuerda de masa $m$ y longitud $L$, como muestra la figura. La cuerda está fija al bloque, pero en el extremo opuesto puede moverse libremente a lo largo del eje del soporte. Con esta configuración del sistema, y sabiendo que $m\ll M$, determina la menor frecuencia de oscilación $f_1$ de una onda mecánica en la cuerda. Expresa el resultado en función de $m$, $M$, $g$, $\theta$ y $L$. Trata la cuerda como unidimensional.

![Un bloque de masa M sobre un plano inclinado de ángulo θ, con la parte alta a la izquierda. Una cuerda de longitud L, paralela al plano, va del bloque a un anillo que desliza en una varilla perpendicular al plano.](mc7b-cuerda-aro.svg)

# pistas
1. La velocidad de una onda en una cuerda depende de la tensión y de la masa por unidad de longitud.
2. La tensión sale del equilibrio del bloque en la dirección del plano.
3. El extremo fijo es un nodo y el extremo libre es un vientre. ¿Qué parte de una longitud de onda hay entre un nodo y el vientre más cercano?

# errores

1. Usa $\lambda=2L$, que vale para dos extremos fijos. Con un extremo libre, la cuerda contiene un cuarto de onda y $\lambda=4L$.
2. Es el tercer modo de una cuerda con los dos extremos fijos. Aquí un extremo es libre, y se pide el modo más grave.
3. Es el segundo modo de esta cuerda, no el más grave. Además, toma como tensión la fuerza normal, $Mg\cos\theta$.
4. Usa $\lambda=L$, que exige dos extremos iguales, y toma como tensión la fuerza normal, $Mg\cos\theta$.

# solución
La frecuencia de una onda es $f=v/\lambda$. La tensión da la velocidad $v$, y los extremos de la cuerda dan la mayor longitud de onda $\lambda$ posible.

**Tensión.** El bloque está en reposo y el plano no tiene fricción. A lo largo del plano, la cuerda equilibra sola la componente $Mg\sen\theta$ del peso. Como $m\ll M$, el peso de la cuerda no cuenta y la tensión es la misma en toda ella:

$$F=Mg\sen\theta$$

**Velocidad de la onda.** En una cuerda, $v=\sqrt{F/\mu}$, donde $\mu$ es la masa por unidad de longitud. Aquí $\mu=m/L$:

$$v=\sqrt{\frac{F}{m/L}}=\sqrt{\frac{MgL\sen\theta}{m}}$$

**Modo más grave.** El bloque es mucho más pesado que la cuerda y casi no se mueve: en ese extremo hay un nodo. El anillo desliza libre, sin fuerza transversal, y en ese extremo hay un vientre. Un nodo y el vientre vecino están a $\lambda/4$. La menor frecuencia corresponde a la mayor $\lambda$: en $L$ cabe solo un cuarto de longitud de onda. Entonces $L=\lambda/4$, es decir, $\lambda=4L$:

$$f_1=\frac{v}{4L}=\frac{1}{4L}\sqrt{\frac{MgL\sen\theta}{m}}$$

El factor $1/L$ entra en la raíz como $1/L^2$ y se cancela con una $L$:

$$f_1=\frac14\sqrt{\frac{Mg\sen\theta}{mL}}$$

**Comprobación.** Si $\theta=0$, el bloque no jala la cuerda, no hay tensión y $f_1=0$, como da la fórmula. Además, el resultado es la mitad del que daría la misma cuerda fija en los dos extremos: soltar un extremo duplica la longitud de onda.

**Error común.** Usar $\lambda=2L$, que vale para una cuerda con los dos extremos fijos. Aquí un extremo es libre.
