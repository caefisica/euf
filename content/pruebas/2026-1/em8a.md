---
title: Ángulo entre dos polarizadores, salen tres octavos
topics: [ondas]
paper: false
---
# pt
Um feixe de luz não polarizada, correspondente a uma onda plana de intensidade $I_0$, viaja ao longo da direção $\hat z$ e incide sobre um conjunto de dois polarizadores lineares. O eixo de transmissão do primeiro polarizador está ao longo do eixo $x$ enquanto que o eixo de transmissão do segundo polarizador faz um ângulo $\theta$ com o eixo $x$. A intensidade final do feixe é $3I_0/8$. O ângulo $\theta$ é:

![Um feixe de intensidade I0 atravessa dois polarizadores em sequência. O eixo do primeiro está ao longo de x e o do segundo forma um ângulo θ com x.](dos-polarizadores.svg)

- [x] $30^\circ$.
- [ ] $90^\circ$.
- [ ] $45^\circ$.
- [ ] $60^\circ$.
- [ ] $15^\circ$.

# es
Un haz de luz no polarizada, que corresponde a una onda plana de intensidad $I_0$, viaja a lo largo de la dirección $\hat z$ e incide sobre un conjunto de dos polarizadores lineales. El eje de transmisión del primer polarizador está a lo largo del eje $x$, mientras que el eje de transmisión del segundo forma un ángulo $\theta$ con el eje $x$. La intensidad final del haz es $3I_0/8$. El ángulo $\theta$ es:

![Un haz de intensidad I0 atraviesa dos polarizadores en secuencia. El eje del primero está a lo largo de x y el del segundo forma un ángulo θ con x.](dos-polarizadores.svg)

# pistas
1. Sigue la intensidad paso a paso. ¿Qué le hace el primer polarizador a una luz no polarizada?
2. Del primer polarizador sale la mitad de la intensidad, ya polarizada a lo largo de $x$.
3. En el segundo vale la ley de Malus, $I=I_1\cos^2\theta$, donde $I_1$ es la intensidad que llega a él.

# errores
1. Con los ejes perpendiculares no pasa nada de luz.
2. Con $45^\circ$ pasa la mitad de $I_0/2$, es decir, $I_0/4$.
3. Confunde el seno con el coseno. Con $60^\circ$ solo pasaría $I_0/8$.
4. Con $15^\circ$ pasaría casi todo lo que deja el primer polarizador: cerca de $0{,}47I_0$, no $0{,}375I_0$.

# solución
Un polarizador deja pasar solo la componente del campo a lo largo de su eje, $E\cos\alpha$, donde $\alpha$ es el ángulo entre el campo y el eje. La intensidad va con el cuadrado del campo, y eso da la ley de Malus: $I'=I\cos^2\alpha$.

**Primer polarizador.** La luz no polarizada tiene todas las direcciones por igual, y el promedio de $\cos^2\alpha$ es $\dfrac12$. Sale luz polarizada en $x$ con intensidad

$$I_1=\frac{I_0}2$$

**Segundo polarizador.** La luz llega polarizada en $x$ y el eje forma un ángulo $\theta$ con esa dirección. Por la ley de Malus,

$$I=\frac{I_0}2\cos^2\theta=\frac{3I_0}8$$

Multiplicamos por $2/I_0$ y tomamos la raíz positiva, porque el ángulo entre dos ejes no pasa de $90^\circ$:

$$\cos^2\theta=\frac34\quad\Rightarrow\quad\cos\theta=\frac{\sqrt3}2$$

Entonces $\theta=30^\circ$.

**Comprobación.** La mayor intensidad posible es $\dfrac{I_0}2=\dfrac{4I_0}8$, con los ejes paralelos. Salen $\dfrac{3I_0}8$, cerca del máximo, así que el ángulo debe ser pequeño.

**Error común.** Confundir el seno con el coseno lleva a $60^\circ$. Con ese ángulo solo saldría $\dfrac{I_0}8$.
