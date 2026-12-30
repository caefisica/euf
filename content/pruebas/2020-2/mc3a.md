---
title: Cuerpo en un alambre parabólico que gira
topics: [lagrange]
paper: true
---
# pt
Um corpo de massa $m$ está preso a um arame de aço de formato parabólico que gira em torno do eixo $z$ com frequência angular constante $\omega$ conforme indicado na figura. O corpo pode deslizar sem atrito ao longo do arame. Sabe-se também que a parábola descrita pelo arame segue a equação $z=k\rho^2$, onde $k>0$ é uma constante.

![Arame em forma de parábola, com o vértice na origem e o eixo z vertical como eixo de simetria. O arame gira em torno de z com frequência ω. O corpo m está no arame, à distância ρ do eixo z.](parabola.svg)

A lagrangiana para o corpo pode ser escrita como:

- [x] $L=\frac12m\left(\dot\rho^2+\rho^2\omega^2+4k^2\rho^2\dot\rho^2\right)$ $-\,mgk\rho^2$
- [ ] $L=\frac12m\left(\dot\rho^2+\rho^2\omega^2+4k^2\rho^2\dot\rho^2\right)$ $+\,mgk\rho^2$
- [ ] $L=\frac12m\left(\dot\rho^2+\rho^2\omega^2\right)-mgk\rho^2$
- [ ] $L=\frac12m\left(\dot\rho^2+\rho^2\omega^2+k^2\rho^2\dot\rho^2\right)$ $-\,mgk\rho^2$
- [ ] $L=\frac12m\left(\dot\rho^2+\rho^2\omega^2+k^2\rho^2\dot\rho^2\right)$ $+\,mgk\rho^2$

# es
Un cuerpo de masa $m$ está sujeto a un alambre de acero de forma parabólica que gira alrededor del eje $z$ con frecuencia angular constante $\omega$, como indica la figura. El cuerpo puede deslizar sin fricción a lo largo del alambre. Se sabe también que la parábola del alambre sigue la ecuación $z=k\rho^2$, donde $k>0$ es una constante.

![Alambre en forma de parábola, con el vértice en el origen y el eje z vertical como eje de simetría. El alambre gira alrededor de z con frecuencia ω. El cuerpo m está en el alambre, a la distancia ρ del eje z.](parabola.svg)

La lagrangiana del cuerpo se puede escribir como:

# pistas
1. $L=T-U$. En coordenadas cilíndricas, $v^2=\dot\rho^2+\rho^2\dot\varphi^2+\dot z^2$.
2. Hay dos ligaduras: el giro fija $\dot\varphi=\omega$ y el alambre fija $z=k\rho^2$. Deriva la segunda respecto del tiempo.

# errores

1. Suma la energía potencial. La lagrangiana es $T-U$, con $U=mgk\rho^2$.
2. Olvida la velocidad vertical. Al moverse por el alambre $z$ también cambia, y $\dot z=2k\rho\dot\rho$.
3. Olvida el $2$ al derivar $z=k\rho^2$. $\dot z=2k\rho\dot\rho$, y su cuadrado lleva $4k^2$.
4. Tiene dos errores: olvida el $2$ de $\dot z=2k\rho\dot\rho$ y suma la energía potencial en lugar de restarla.

# solución
**Coordenadas.** En cilíndricas, la velocidad al cuadrado es

$$v^2=\dot\rho^2+\rho^2\dot\varphi^2+\dot z^2$$

El alambre impone dos ligaduras: gira con $\dot\varphi=\omega$, y su forma es $z=k\rho^2$. Queda una sola coordenada libre, $\rho$.

**La velocidad vertical.** Se deriva $z=k\rho^2$ respecto del tiempo con la regla de la cadena:

$$\dot z=2k\rho\,\dot\rho\quad\Rightarrow\quad\dot z^2=4k^2\rho^2\dot\rho^2$$

**Energía cinética.** Con las dos ligaduras,

$$T=\frac12m\left(\dot\rho^2+\rho^2\omega^2+4k^2\rho^2\dot\rho^2\right)$$

**Energía potencial.** La gravedad apunta hacia $-z$:

$$U=mgz=mgk\rho^2$$

**Lagrangiana.** Es $L=T-U$:

$$L=\frac12m\left(\dot\rho^2+\rho^2\omega^2+4k^2\rho^2\dot\rho^2\right)\allowbreak-mgk\rho^2$$

**Comprobación.** De $z=k\rho^2$, la constante $k$ tiene unidades de 1/longitud. Entonces $k\rho$ no tiene unidades y $k^2\rho^2\dot\rho^2$ es una velocidad al cuadrado. Otra prueba: los términos sin $\dot\rho$ son $\frac12m(\omega^2-2gk)\rho^2$, y se anulan si $\omega^2=2gk$. El cuerpo queda entonces en equilibrio en cualquier punto. Es la parábola que forma la superficie de un líquido que gira.

**Error común.** Olvidar el 2 de la derivada de $\rho^2$. Deja $k^2$ en lugar de $4k^2$.
