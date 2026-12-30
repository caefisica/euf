---
title: Péndulo que cuelga de un bloque deslizante
topics: [lagrange, oscilaciones-acopladas]
---

# pt

Um pêndulo de comprimento $l$ e massa $m$ está preso a um bloco de massa $M$. O bloco é livre para se mover sem atrito ao longo de um trilho horizontal, conforme indicado na figura. Considere a posição $y=0$ ($\theta=\pi/2$) como o zero de energia potencial gravitacional. A aceleração da gravidade é $g$.

![Um bloco de massa M desliza por um trilho horizontal, o eixo x. Dele pende um pêndulo de comprimento l e massa m, que faz um ângulo θ com a vertical.](mc2-pendulo.svg)

(a) Escreva a lagrangiana do sistema em termos das coordenadas generalizadas $x$ (posição do bloco) e $\theta$ (ângulo que o pêndulo faz com a vertical) mostradas na figura. Encontre as equações de movimento.

(b) Além da energia mecânica total, existe alguma outra constante de movimento na dinâmica do sistema? Qual? Justifique.

(c) Considerando o regime de pequenas oscilações ($\theta\ll1$), encontre o modo normal de oscilação do sistema e a sua frequência.

(d) Além do caso trivial no qual o sistema está parado ($\dot x=0$, $\dot\theta=0$), existe algum outro movimento possível em que o pêndulo não oscile? Qual? Justifique.

# es

Un péndulo de longitud $l$ y masa $m$ cuelga de un bloque de masa $M$. El bloque se mueve sin fricción a lo largo de un riel horizontal, como muestra la figura. Toma la posición $y=0$ ($\theta=\pi/2$) como el cero de la energía potencial gravitatoria. La aceleración de la gravedad es $g$.

![Un bloque de masa M desliza por un riel horizontal, el eje x. De él cuelga un péndulo de longitud l y masa m, que forma un ángulo θ con la vertical.](mc2-pendulo.svg)

(a) Escribe la lagrangiana del sistema en términos de las coordenadas generalizadas $x$ (posición del bloque) y $\theta$ (ángulo del péndulo con la vertical) de la figura. Halla las ecuaciones de movimiento.

(b) Además de la energía mecánica total, ¿hay otra constante de movimiento en la dinámica del sistema? ¿Cuál? Justifica.

(c) En el régimen de pequeñas oscilaciones ($\theta\ll1$), halla el modo normal de oscilación del sistema y su frecuencia.

(d) Además del caso trivial en que el sistema está quieto ($\dot x=0$, $\dot\theta=0$), ¿hay otro movimiento posible en que el péndulo no oscile? ¿Cuál? Justifica.

# pistas

(a) La posición horizontal de $m$ es $x+l\sin\theta$. Su velocidad depende de $\dot x$ y de $\dot\theta$.

(b) ¿Aparece $x$ en la lagrangiana, o solo $\dot x$?

(c) Con $\theta$ pequeño, $\cos\theta\approx1$, $\sin\theta\approx\theta$ y $\dot\theta^2\theta$ se desprecia. Despeja $\ddot x$ de una ecuación y ponlo en la otra.

(d) Pon $\theta$ constante en las ecuaciones de movimiento. ¿Qué le pasa a $\ddot x$?

# resultados

(a) $L=\frac12(M+m)\dot x^2\allowbreak+\frac12ml^2\dot\theta^2\allowbreak+ml\dot x\dot\theta\cos\theta\allowbreak+mgl\cos\theta$

Para $x$:

$$(M+m)\ddot x+ml\ddot\theta\cos\theta\allowbreak-ml\dot\theta^2\sin\theta=0$$

Para $\theta$:

$$l\ddot\theta+\ddot x\cos\theta+g\sin\theta=0$$

(b) Sí: el momento lineal horizontal total,

$$p_x=(M+m)\dot x+ml\dot\theta\cos\theta$$

Tu respuesta debe decir que $L$ no depende de $x$, o que no hay fuerzas externas horizontales.

(c) $\omega=\sqrt{\dfrac{(M+m)g}{Ml}}$

En el modo, el bloque y el péndulo oscilan en sentidos opuestos:

$$x=-\frac{ml}{M+m}\theta$$

(d) Sí: todo el sistema se traslada con velocidad constante y el péndulo cuelga vertical, $\theta=0$.

Tu respuesta debe decir que, si $\theta$ es constante, el bloque no puede acelerarse.

# solución

(a) **Posición de $m$.** El péndulo cuelga del bloque, que está en $(x,0)$:

$$x_m=x+l\sin\theta,\quad y_m=-l\cos\theta$$

**Velocidad.** Derivamos respecto al tiempo:

$$\dot x_m=\dot x+l\dot\theta\cos\theta,\quad\dot y_m=l\dot\theta\sin\theta$$

$$\dot x_m^2+\dot y_m^2=\dot x^2+l^2\dot\theta^2\allowbreak+2l\dot x\dot\theta\cos\theta$$

**Energías.** El bloque se mueve en $y=0$ y no tiene energía potencial:

$$T=\frac12M\dot x^2+\frac12m(\dot x^2+l^2\dot\theta^2\allowbreak+2l\dot x\dot\theta\cos\theta)$$

$$V=mgy_m=-mgl\cos\theta$$

**Lagrangiana.** Restamos, $L=T-V$:

$$\begin{aligned}L={}&\frac12(M+m)\dot x^2+\frac12ml^2\dot\theta^2\\&+ml\dot x\dot\theta\cos\theta+mgl\cos\theta\end{aligned}$$

**Ecuación de $x$.** Como $\partial L/\partial x=0$, solo queda la derivada de $\partial L/\partial\dot x$:

$$\frac{\partial L}{\partial\dot x}=(M+m)\dot x+ml\dot\theta\cos\theta$$

$$(M+m)\ddot x+ml\ddot\theta\cos\theta\allowbreak-ml\dot\theta^2\sin\theta=0$$

**Ecuación de $\theta$.** Las dos derivadas son:

$$\frac{\partial L}{\partial\dot\theta}=ml^2\dot\theta+ml\dot x\cos\theta$$

$$\frac{\partial L}{\partial\theta}=-ml\dot x\dot\theta\sin\theta-mgl\sin\theta$$

Al derivar la primera respecto al tiempo sale $-ml\dot x\dot\theta\sin\theta$, que se cancela con el mismo término de la segunda:

$$ml^2\ddot\theta+ml\ddot x\cos\theta+mgl\sin\theta=0$$

Dividimos entre $ml$:

$$l\ddot\theta+\ddot x\cos\theta+g\sin\theta=0$$

(b) La lagrangiana no depende de $x$, solo de $\dot x$. Entonces $x$ es una coordenada cíclica y su momento conjugado se conserva:

$$\frac{d}{dt}\frac{\partial L}{\partial\dot x}=\frac{\partial L}{\partial x}=0$$

$$p_x=(M+m)\dot x+ml\dot\theta\cos\theta$$

Es el momento lineal horizontal del bloque más el del péndulo. Se conserva porque el peso y la fuerza del riel son verticales: ninguna fuerza externa empuja al sistema en horizontal.

(c) **Ecuaciones lineales.** Con $\theta\ll1$ usamos $\cos\theta\approx1$ y $\sin\theta\approx\theta$. El término $\dot\theta^2\sin\theta$ es de tercer orden y se desprecia:

$$(M+m)\ddot x+ml\ddot\theta=0$$

$$l\ddot\theta+\ddot x+g\theta=0$$

**Frecuencia.** De la primera, $\ddot x=-\dfrac{ml}{M+m}\ddot\theta$. La ponemos en la segunda:

$$l\left(1-\frac m{M+m}\right)\ddot\theta+g\theta=0$$

El paréntesis vale $M/(M+m)$:

$$\ddot\theta=-\frac{(M+m)g}{Ml}\theta$$

$$\omega=\sqrt{\frac{(M+m)g}{Ml}}$$

**Modo.** En una oscilación de frecuencia $\omega$, $\ddot x=-\omega^2x$ y $\ddot\theta=-\omega^2\theta$. La primera ecuación da:

$$x=-\frac{ml}{M+m}\theta$$

El signo menos dice que el bloque va hacia un lado cuando el péndulo va hacia el otro. Así el centro de masa no se mueve en horizontal.

**Comprobación.** Si $M\gg m$, el bloque casi no se mueve y $\omega\to\sqrt{g/l}$, la del péndulo simple.

(d) **Péndulo sin oscilar.** Si $\theta$ es constante, $\dot\theta=\ddot\theta=0$ y las ecuaciones completas quedan:

$$(M+m)\ddot x=0$$

$$\ddot x\cos\theta+g\sin\theta=0$$

La primera da $\ddot x=0$. Entonces la segunda exige $\sin\theta=0$, y el péndulo cuelga vertical, con $\theta=0$.

**Movimiento.** La velocidad $\dot x$ puede tener cualquier valor constante. Todo el sistema se traslada con movimiento rectilíneo uniforme. Es el mismo caso trivial, visto desde otro sistema inercial.

**Otro equilibrio.** También cumple $\theta=\pi$, con el péndulo hacia arriba. Requiere una varilla rígida, y es inestable.
