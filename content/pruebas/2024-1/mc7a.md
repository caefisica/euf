---
title: Onda en la cuerda que sostiene un bloque
topics: [oscilaciones, newton]
paper: true
---
# pt
Um bloco de massa $M$ está em repouso sobre um plano inclinado sem atrito, de inclinação $\theta$, sustentado por uma corda de massa $m$ e comprimento $L$, como mostrado na figura abaixo. A corda está presa nas duas extremidades. Dada essa configuração do sistema e sabendo que $m\ll M$, determine a menor frequência de oscilação $f_1$ de uma onda mecânica na corda. Expresse seu resultado como função de $m$, $M$, $g$, $\theta$ e $L$. Trate a corda como unidimensional.

![Um bloco de massa M sobre um plano inclinado de ângulo θ, com a parte alta à esquerda. Uma corda de comprimento L, paralela ao plano, vai do bloco a um suporte fixo no alto.](mc7a-cuerda-fija.svg)

- [x] $f_1=\dfrac12\sqrt{\dfrac{Mg\sen\theta}{mL}}$
- [ ] $f_1=\sqrt{\dfrac{Mg\sen\theta}{mL}}$
- [ ] $f_1=2\sqrt{\dfrac{Mg\sen\theta}{mL}}$
- [ ] $f_1=\dfrac12\sqrt{\dfrac{Mg\cos\theta}{mL}}$
- [ ] $f_1=\sqrt{\dfrac{Mg\cos\theta}{mL}}$

# es
Un bloque de masa $M$ está en reposo sobre un plano inclinado sin fricción, de inclinación $\theta$, sostenido por una cuerda de masa $m$ y longitud $L$, como muestra la figura. La cuerda está fija en los dos extremos. Con esta configuración del sistema, y sabiendo que $m\ll M$, determina la menor frecuencia de oscilación $f_1$ de una onda mecánica en la cuerda. Expresa el resultado en función de $m$, $M$, $g$, $\theta$ y $L$. Trata la cuerda como unidimensional.

![Un bloque de masa M sobre un plano inclinado de ángulo θ, con la parte alta a la izquierda. Una cuerda de longitud L, paralela al plano, va del bloque a un soporte fijo en lo alto.](mc7a-cuerda-fija.svg)

# pistas
1. La velocidad de una onda en una cuerda depende de la tensión y de la masa por unidad de longitud.
2. La tensión sale del equilibrio del bloque en la dirección del plano.
3. Dibuja el modo más grave de una cuerda con los dos extremos fijos. ¿Qué parte de una longitud de onda cabe en $L$?

# errores

1. Usa $\lambda=L$, que es el segundo modo, con un nodo en el medio. El más grave tiene $\lambda=2L$.
2. Usa $\lambda=L/2$, que es el cuarto modo. El más grave tiene $\lambda=2L$.
3. Toma como tensión $Mg\cos\theta$, que es la fuerza normal. La cuerda sostiene la componente a lo largo del plano, $Mg\sen\theta$.
4. Toma como tensión la fuerza normal, $Mg\cos\theta$, y además usa $\lambda=L$, el segundo modo.

# solución
La frecuencia de una onda es $f=v/\lambda$. La tensión da la velocidad $v$, y los extremos de la cuerda dan la mayor longitud de onda $\lambda$ posible.

**Tensión.** El bloque está en reposo y el plano no tiene fricción. A lo largo del plano, la cuerda equilibra sola la componente $Mg\sen\theta$ del peso. Como $m\ll M$, el peso de la cuerda no cuenta y la tensión es la misma en toda ella:

$$F=Mg\sen\theta$$

**Velocidad de la onda.** En una cuerda, $v=\sqrt{F/\mu}$, donde $\mu$ es la masa por unidad de longitud. Aquí $\mu=m/L$:

$$v=\sqrt{\frac{F}{m/L}}=\sqrt{\frac{MgL\sen\theta}{m}}$$

**Modo más grave.** Los dos extremos están fijos y son nodos. Dos nodos vecinos están a $\lambda/2$. La menor frecuencia corresponde a la mayor $\lambda$: solo hay nodos en los extremos, y en $L$ cabe media longitud de onda. Entonces $L=\lambda/2$, es decir, $\lambda=2L$:

$$f_1=\frac{v}{2L}=\frac{1}{2L}\sqrt{\frac{MgL\sen\theta}{m}}$$

El factor $1/L$ entra en la raíz como $1/L^2$ y se cancela con una $L$:

$$f_1=\frac12\sqrt{\frac{Mg\sen\theta}{mL}}$$

**Comprobación.** Si $\theta=0$, el bloque no jala la cuerda, no hay tensión y $f_1=0$, como da la fórmula. Con $\cos\theta$ saldría la frecuencia mayor justo cuando la cuerda está floja.

**Error común.** Poner $\lambda=L$ en el modo más grave. Ese es el segundo modo, con un nodo en el medio, y da el doble de la frecuencia pedida.
