---
title: Bloque entre dos resortes dentro de un vagón
topics: [oscilaciones-acopladas, oscilaciones]
paper: true
---
# pt
Um vagão de massa $M$ pode mover-se sem atrito ao longo de trilhos horizontais retilíneos. Dentro dele há um bloco de massa $m$ conectado às paredes por molas idênticas de constante $k$ e de massa desprezível (veja a figura). Considerando oscilações de pequenas amplitudes e desprezando o atrito entre o vagão e o bloco, a frequência angular $\omega$ de oscilação do sistema é

![Um vagão de massa M sobre rodas. Dentro dele, um bloco de massa m está preso à parede esquerda e à parede direita por duas molas de constante k.](vagon-dos-resortes.svg)

- [x] $\omega=\sqrt{\left(1+\dfrac mM\right)\dfrac{2k}{m}}$.
- [ ] $\omega=\left(1+\dfrac mM\right)\sqrt{\dfrac{2k}{m}}$.
- [ ] $\omega=\left(1+\dfrac m{2M}\right)\sqrt{\dfrac{2k}{m}}$.
- [ ] $\omega=\sqrt{\left(1+\dfrac m{2M}\right)\dfrac{2k}{m}}$.
- [ ] $\omega=\left(1+\dfrac mM\right)^2\sqrt{\dfrac{2k}{m}}$.

# es
Un vagón de masa $M$ puede moverse sin fricción a lo largo de rieles horizontales rectos. Dentro de él hay un bloque de masa $m$ conectado a las paredes por resortes idénticos de constante $k$ y masa despreciable (mira la figura). Considera oscilaciones de amplitud pequeña y desprecia la fricción entre el vagón y el bloque. La frecuencia angular $\omega$ de oscilación del sistema es

![Un vagón de masa M sobre ruedas. Dentro de él, un bloque de masa m está sujeto a la pared izquierda y a la pared derecha por dos resortes de constante k.](vagon-dos-resortes.svg)

# pistas
1. El vagón no está fijo: cuando el bloque va hacia un lado, el vagón va hacia el otro. Usa dos coordenadas, una para cada cuerpo.
2. Si el bloque se acerca a una pared, se aleja de la otra lo mismo. ¿Con qué constante total actúan los dos resortes?
3. Escribe la ecuación de movimiento de cada cuerpo y réstalas para obtener una sola ecuación para la posición relativa.

# solución
Sean $x$ y $X$ los desplazamientos del bloque y del vagón desde el equilibrio, y $u=x-X$ el desplazamiento relativo. Cuando un resorte se comprime $u$, el otro se estira $u$, y los dos empujan en el mismo sentido. Actúan como un resorte de constante $2k$:

$$m\ddot x=-2ku,\qquad M\ddot X=+2ku$$

Dividimos cada ecuación por su masa y las restamos:

$$\ddot u=-2k\left(\frac1m+\frac1M\right)u$$

Es un oscilador armónico con

$$\omega=\sqrt{2k\left(\frac1m+\frac1M\right)}=\sqrt{\left(1+\frac mM\right)\frac{2k}{m}}$$

**Comprobación.** Si $M\to\infty$, el vagón no se mueve y queda $\sqrt{2k/m}$. Si $m\to\infty$, el que oscila es el vagón y queda $\sqrt{2k/M}$. Las opciones con $1+m/M$ fuera de la raíz no cumplen este segundo límite.
