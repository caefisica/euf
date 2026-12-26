---
title: Masa entre cuatro resortes
topics: [oscilaciones]
paper: false
---
# pt
Um sistema composto por uma massa $m$ acoplada a quatro molas ideais, duas de constantes elásticas $k_1$ e as outras duas de constante elástica $k_2$, está montado como mostrado na figura. A massa pode oscilar (longitudinalmente à direção das molas) em torno de seu ponto de equilíbrio sobre uma superfície de atrito desprezível. Determine a frequência angular $\omega_0$ de oscilação da massa. Assuma que, no equilíbrio, as molas estão relaxadas.

![Uma massa m entre duas paredes. De cada lado, uma mola k1 em cima e uma mola k2 embaixo a ligam à parede.](mc2b-resortes.svg)

- [x] $\omega_0=\sqrt{\dfrac{2(k_1+k_2)}{m}}$
- [ ] $\omega_0=\sqrt{\dfrac{\left(\frac{1}{k_1+k_2}+\frac{1}{k_1+k_2}\right)}{m}}$
- [ ] $\omega_0=\sqrt{\dfrac{2(1/k_1)+2(1/k_2)}{m}}$
- [ ] $\omega_0=\sqrt{\dfrac{k_1+k_2}{m}}$
- [ ] $\omega_0=\sqrt{\dfrac{\left(\frac{1}{2k_1+2k_2}\right)}{m}}$

# es
Un sistema formado por una masa $m$ unida a cuatro resortes ideales, dos de constante elástica $k_1$ y los otros dos de constante elástica $k_2$, está montado como muestra la figura. La masa puede oscilar (a lo largo de la dirección de los resortes) alrededor de su punto de equilibrio sobre una superficie de roce despreciable. Determina la frecuencia angular $\omega_0$ de oscilación de la masa. Supón que, en el equilibrio, los resortes están relajados.

![Una masa m entre dos paredes. A cada lado, un resorte k1 arriba y un resorte k2 abajo la unen a la pared.](mc2b-resortes.svg)

# pistas
1. Mueve la masa una distancia $x$ hacia la derecha. ¿Cuánto se deforma cada uno de los cuatro resortes?
2. Los de la izquierda se estiran y los de la derecha se comprimen. Mira hacia dónde apunta la fuerza de cada par.

# solución
Si la masa se mueve $x$ hacia la derecha, los dos resortes de la izquierda se estiran $x$ y jalan hacia la izquierda. Los dos de la derecha se comprimen $x$ y empujan hacia la izquierda. Las cuatro fuerzas se suman:

$$m\ddot x=-(k_1+k_2)\,x-(k_1+k_2)\,x=-2(k_1+k_2)\,x$$

Por lo tanto

$$\omega_0=\sqrt{\frac{2(k_1+k_2)}{m}}$$

**Comprobación.** Con $k_1=k_2=k$ hay cuatro resortes iguales y queda $\sqrt{4k/m}$, como se espera de cuatro resortes en paralelo.

**Error común.** Contar solo los resortes de un lado y perder el factor 2, o creer que los dos lados se compensan. En el equilibrio no hay fuerzas, y fuera de él los dos lados empujan en el mismo sentido.
