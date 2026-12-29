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

# errores
1. Saca de la raíz el factor $1+m/M$. Si $m\to\infty$, la frecuencia crecería sin límite, cuando debe tender a $\sqrt{k/M}$.
2. Es solo la aproximación para $m\ll M$, porque $\sqrt{1+x}\approx1+x/2$. El enunciado no dice que el bloque sea mucho más liviano que el vagón.
3. Trata el vagón como si tuviera masa $2M$. Si $m\to\infty$ daría $\sqrt{k/(2M)}$, y debe salir $\sqrt{k/M}$.
4. Eleva $1+m/M$ al cuadrado, cuando le toca la potencia $\frac12$. Ese factor suma los inversos de las masas y va dentro de la raíz.

# solución
Se mueven los dos cuerpos, el bloque y el vagón. Se escribe la segunda ley para cada uno y se busca una ecuación para la distancia entre ellos.

**Coordenadas.** Sean $x$ y $X$ los desplazamientos del bloque y del vagón desde el equilibrio. El resorte se deforma $u=x-X$.

**Fuerzas.** El resorte ejerce $-ku$ sobre el bloque. Por la tercera ley de Newton, sobre la pared del vagón actúa la fuerza opuesta. No hay fricción, así que

$$m\ddot x=-ku,\qquad M\ddot X=+ku$$

**Movimiento relativo.** Se divide cada ecuación entre su masa y se restan. Como $\ddot u=\ddot x-\ddot X$,

$$\ddot u=-\frac km\,u-\frac kM\,u=-k\left(\frac1m+\frac1M\right)u$$

**Frecuencia.** Es un oscilador armónico, $\ddot u=-\omega^2u$:

$$\omega=\sqrt{k\left(\frac1m+\frac1M\right)}$$

Se saca $1/m$ como factor común, $\frac1m+\frac1M=\frac1m\left(1+\frac mM\right)$:

$$\omega=\sqrt{\left(1+\frac mM\right)\frac km}$$

**Comprobación.** Si $M\to\infty$, el vagón no se mueve y queda $\sqrt{k/m}$. Si $M=m$, queda $\sqrt{2k/m}$: el centro de masa está fijo y cada cuerpo oscila con medio resorte, que es el doble de rígido.

**Error común.** Tratar el vagón como una pared fija da $\sqrt{k/m}$. El vagón también se mueve, y eso siempre aumenta la frecuencia.
