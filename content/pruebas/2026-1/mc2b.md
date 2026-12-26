---
title: Bloque y un resorte dentro de un vagón
topics: [oscilaciones-acopladas, oscilaciones]
paper: true
---
# pt
Um vagão de massa $M$ pode mover-se sem atrito ao longo de trilhos horizontais retilíneos. Dentro dele há um bloco de massa $m$ conectado a uma das paredes por uma mola de constante $k$ e de massa desprezível (veja a figura). Considerando oscilações de pequenas amplitudes e desprezando o atrito entre o vagão e o bloco, a frequência angular $\omega$ de oscilação do sistema é

![Um vagão de massa M sobre rodas. Dentro dele, um bloco de massa m está preso à parede esquerda por uma mola de constante k.](vagon-un-resorte.svg)

- [x] $\omega=\sqrt{\left(1+\dfrac mM\right)\dfrac{k}{m}}$.
- [ ] $\omega=\left(1+\dfrac mM\right)\sqrt{\dfrac{k}{m}}$.
- [ ] $\omega=\left(1+\dfrac m{2M}\right)\sqrt{\dfrac{k}{m}}$.
- [ ] $\omega=\sqrt{\left(1+\dfrac m{2M}\right)\dfrac{k}{m}}$.
- [ ] $\omega=\left(1+\dfrac mM\right)^2\sqrt{\dfrac{k}{m}}$.

# es
Un vagón de masa $M$ puede moverse sin fricción a lo largo de rieles horizontales rectos. Dentro de él hay un bloque de masa $m$ conectado a una de las paredes por un resorte de constante $k$ y masa despreciable (mira la figura). Considera oscilaciones de amplitud pequeña y desprecia la fricción entre el vagón y el bloque. La frecuencia angular $\omega$ de oscilación del sistema es

![Un vagón de masa M sobre ruedas. Dentro de él, un bloque de masa m está sujeto a la pared izquierda por un resorte de constante k.](vagon-un-resorte.svg)

# pistas
1. El vagón no está fijo. Por la tercera ley, el resorte empuja al bloque y al vagón con fuerzas opuestas.
2. La fuerza del resorte depende solo del desplazamiento relativo $u=x-X$.
3. Escribe la ecuación de movimiento de cada cuerpo y réstalas. Aparece $\dfrac1m+\dfrac1M$, el inverso de la masa reducida.

# solución
Sean $x$ y $X$ los desplazamientos del bloque y del vagón desde el equilibrio, y $u=x-X$ lo que se deforma el resorte. Las fuerzas sobre los dos cuerpos son opuestas:

$$m\ddot x=-ku,\qquad M\ddot X=+ku$$

Dividimos cada ecuación por su masa y las restamos:

$$\ddot u=-k\left(\frac1m+\frac1M\right)u$$

Es un oscilador armónico con

$$\omega=\sqrt{k\left(\frac1m+\frac1M\right)}=\sqrt{\left(1+\frac mM\right)\frac km}$$

**Comprobación.** Si $M\to\infty$, el vagón no se mueve y queda $\sqrt{k/m}$. Si $M=m$, queda $\sqrt{2k/m}$: el centro de masa está fijo y cada cuerpo oscila con medio resorte, que es el doble de rígido.

**Error común.** Tratar el vagón como una pared fija da $\sqrt{k/m}$. El vagón también se mueve, y eso siempre aumenta la frecuencia.
