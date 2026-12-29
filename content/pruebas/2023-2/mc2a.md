---
title: Masa entre tres resortes
topics: [oscilaciones]
paper: false
---
# pt
Um sistema composto por uma massa $m$ acoplada a três molas ideais de constantes elásticas $k_1$, $k_2$ e $k_3$ está montado como mostrado na figura. A massa pode oscilar (longitudinalmente à direção das molas) em torno de seu ponto de equilíbrio sobre uma superfície de atrito desprezível. Determine a frequência angular $\omega_0$ de oscilação da massa. Assuma que, no equilíbrio, as molas estão relaxadas.

![Uma massa m entre duas paredes. A mola k1 a liga à parede da esquerda. As molas k2 e k3, uma acima da outra, a ligam à parede da direita.](mc2a-resortes.svg)

- [x] $\omega_0=\sqrt{\dfrac{k_1+k_2+k_3}{m}}$
- [ ] $\omega_0=\sqrt{\dfrac{(1/k_1)+k_2+k_3}{m}}$
- [ ] $\omega_0=\sqrt{\dfrac{k_1+(1/k_2)+(1/k_3)}{m}}$
- [ ] $\omega_0=\sqrt{\dfrac{(1/k_1)+(1/k_2)+(1/k_3)}{m}}$
- [ ] $\omega_0=\sqrt{\dfrac{k_1}{m}}$

# es
Un sistema formado por una masa $m$ unida a tres resortes ideales de constantes elásticas $k_1$, $k_2$ y $k_3$ está montado como muestra la figura. La masa puede oscilar (a lo largo de la dirección de los resortes) alrededor de su punto de equilibrio sobre una superficie de roce despreciable. Determina la frecuencia angular $\omega_0$ de oscilación de la masa. Supón que, en el equilibrio, los resortes están relajados.

![Una masa m entre dos paredes. El resorte k1 la une a la pared izquierda. Los resortes k2 y k3, uno encima del otro, la unen a la pared derecha.](mc2a-resortes.svg)

# pistas
1. Mueve la masa una distancia $x$ hacia la derecha. ¿Cuánto se deforma cada resorte?
2. Mira hacia dónde empuja o jala cada resorte. ¿Alguno ayuda a alejar la masa del equilibrio?

# errores

1. Suma $1/k_1$ con $k_2$ y $k_3$, que tienen unidades distintas. Los inversos solo aparecen con resortes en serie, y aquí no hay ninguno.
2. Suma $k_1$ con $1/k_2$ y $1/k_3$, que tienen unidades distintas. Además, $k_2$ y $k_3$ están en paralelo, y sus constantes se suman directamente.
3. Trata los tres resortes como si estuvieran en serie y, aun así, olvida invertir la suma. El resultado no tiene unidades de frecuencia.
4. Olvida los resortes de la derecha. Cuando la masa se mueve, $k_2$ y $k_3$ también la empujan hacia el equilibrio.

# solución
Se desplaza la masa una distancia $x$ desde el equilibrio, se suman las fuerzas de los resortes y se compara con el oscilador armónico.

**Fuerzas.** Sea $x>0$ hacia la derecha. En $x=0$ los resortes están relajados, así que cada uno se deforma justo $x$:

- El resorte $k_1$, a la izquierda, se estira $x$ y jala hacia la izquierda: $-k_1x$.
- Los resortes $k_2$ y $k_3$, a la derecha, se comprimen $x$ y empujan hacia la izquierda: $-k_2x$ y $-k_3x$.

**Segunda ley de Newton.** La superficie no tiene roce. Las tres fuerzas tienen el mismo sentido y se suman:

$$m\ddot x=-k_1x-k_2x-k_3x=-(k_1+k_2+k_3)\,x$$

**Frecuencia.** Se divide entre $m$ y se compara con la ecuación del oscilador armónico, $\ddot x=-\omega_0^2x$:

$$\omega_0^2=\frac{k_1+k_2+k_3}{m}$$

$$\omega_0=\sqrt{\frac{k_1+k_2+k_3}{m}}$$

**Comprobación.** Con $k_2=k_3=0$ queda $\sqrt{k_1/m}$, el caso de un solo resorte.

**Error común.** Tratar como resortes en serie los que están a lados opuestos de la masa. En serie comparten la misma fuerza. Aquí comparten la misma deformación, así que actúan en paralelo.
