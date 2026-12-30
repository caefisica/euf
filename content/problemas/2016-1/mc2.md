---
title: Péndulo con varilla rígida
topics: [lagrange, oscilaciones]
---

# pt

Considere uma massa $m$ presa à extremidade de uma haste inextensível de massa desprezível e comprimento $l$. A outra extremidade da haste está presa a um ponto fixo e o sistema haste-massa move-se em um plano vertical num local onde a aceleração da gravidade é $g$.

(a) Escreva a Lagrangiana do sistema.

(b) Obtenha a equação de movimento que descreve o sistema.

(c) Determine os pontos de equilíbrio do sistema e classifique-os quanto à estabilidade, justificando suas respostas.

(d) Encontre a frequência de pequenas oscilações em torno do ponto de equilíbrio estável.

# es

Considera una masa $m$ sujeta al extremo de una varilla inextensible de masa despreciable y longitud $l$. El otro extremo de la varilla está sujeto a un punto fijo, y el sistema varilla-masa se mueve en un plano vertical en un lugar donde la aceleración de la gravedad es $g$.

(a) Escribe la lagrangiana del sistema.

(b) Obtén la ecuación de movimiento que describe el sistema.

(c) Determina los puntos de equilibrio del sistema y clasifícalos según su estabilidad. Justifica tus respuestas.

(d) Encuentra la frecuencia de las oscilaciones pequeñas alrededor del punto de equilibrio estable.

# pistas

(a) Un solo ángulo describe el sistema. Escribe la rapidez y la altura de la masa con ese ángulo.

(b) Usa la ecuación de Euler-Lagrange para el ángulo.

(c) En el equilibrio, la derivada de la energía potencial es cero. El signo de la segunda derivada dice si es estable.

(d) Para ángulos pequeños, $\sin\theta\approx\theta$. Compara con el oscilador armónico.

# resultados

(a) Con $\theta$ medido desde la vertical, hacia abajo: $L=\dfrac12ml^2\dot\theta^2-mgl(1-\cos\theta)$

Puede cambiar en una constante, según dónde pongas el cero de la energía potencial.

(b) $\ddot\theta+\dfrac gl\sin\theta=0$

(c) $\theta=0$ es estable, porque la energía potencial es mínima. $\theta=\pi$ es inestable, porque es máxima.

(d) $\omega=\sqrt{\dfrac gl}$

# solución

(a) Sea $\theta$ el ángulo entre la varilla y la vertical, con $\theta=0$ cuando la masa cuelga hacia abajo. Es la única coordenada, porque la longitud $l$ no cambia.

**Energía cinética.** La masa se mueve en un círculo de radio $l$, con rapidez $v=l\dot\theta$:

$$T=\frac12mv^2=\frac12ml^2\dot\theta^2$$

**Energía potencial.** La masa está a una distancia $l\cos\theta$ por debajo del punto fijo. Medida desde el punto más bajo, su altura es $l-l\cos\theta$:

$$V=mgl(1-\cos\theta)$$

**Lagrangiana.**

$$L=T-V=\frac12ml^2\dot\theta^2-mgl(1-\cos\theta)$$

(b) La ecuación de Euler-Lagrange para $\theta$ es:

$$\frac{d}{dt}\frac{\partial L}{\partial\dot\theta}-\frac{\partial L}{\partial\theta}=0$$

Las dos derivadas son:

$$\frac{\partial L}{\partial\dot\theta}=ml^2\dot\theta,\quad\frac{\partial L}{\partial\theta}=-mgl\sin\theta$$

Al reemplazarlas:

$$ml^2\ddot\theta+mgl\sin\theta=0$$

Dividimos entre $ml^2$:

$$\ddot\theta+\frac gl\sin\theta=0$$

(c) En un punto de equilibrio la masa puede quedarse en reposo, así que la fuerza es cero:

$$\frac{dV}{d\theta}=mgl\sin\theta=0\Rightarrow\theta=0\ \text{ o }\ \theta=\pi$$

La varilla es rígida, así que la masa también puede quedar en equilibrio arriba, en $\theta=\pi$.

La segunda derivada dice si la energía potencial es mínima o máxima en cada punto:

$$\frac{d^2V}{d\theta^2}=mgl\cos\theta$$

- **En $\theta=0$** vale $mgl>0$. Es un mínimo: si la masa se aparta un poco, la fuerza la devuelve. El equilibrio es **estable**.
- **En $\theta=\pi$** vale $-mgl<0$. Es un máximo: si la masa se aparta un poco, la fuerza la aleja más. El equilibrio es **inestable**.

(d) Cerca de $\theta=0$ usamos $\sin\theta\approx\theta$, porque el siguiente término, $\theta^3/6$, es mucho menor. La ecuación de (b) queda:

$$\ddot\theta+\frac gl\theta=0$$

Es la ecuación de un oscilador armónico, $\ddot\theta+\omega^2\theta=0$. Al comparar los coeficientes:

$$\omega=\sqrt{\frac gl}$$

Es la frecuencia angular. En ciclos por segundo es $\omega/2\pi$.
