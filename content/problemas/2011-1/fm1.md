---
title: Dos moléculas y el electrón 1s del hidrógeno
topics: [moleculas, atomos]
---

# pt

**Parte I.** A figura abaixo apresenta curvas de energia em função da distância $r$ entre os núcleos para duas moléculas diatômicas denominadas $A$ e $B$. Em cada um dos gráficos são apresentados dois estados de energia: o estado fundamental, $U_0(r)$, e o primeiro estado eletrônico excitado, $U_1(r)$.

![Dois gráficos de energia E contra r. Em A, U0 e U1 têm um mínimo, em r0 e r1. Em B, U0 tem um mínimo e U1 só decresce até zero](fm1-moleculas.svg)

(a) No caso da molécula $A$, o que significam $r_0$ e $r_1$, indicados nos gráficos?

(b) Suponha que a molécula $B$ esteja inicialmente no estado fundamental, mas absorva então um fóton e passe para o primeiro estado eletrônico excitado. O que você espera que aconteça com esta molécula depois disto?

(c) **Parte II.** A função de onda de um elétron do átomo de hidrogênio no estado 1s é dada por

$$\psi(r)=\frac1{\sqrt{\pi a_0^3}}\,e^{-r/a_0},$$

onde $a_0$ é o raio de Bohr e $r$ é a distância do elétron ao núcleo.

Calcule a distância $r$ mais provável de se encontrar um elétron no estado 1s.

(d) Calcule $\langle r\rangle$, o valor médio de $r$ neste estado.

# es

**Parte I.** La figura presenta curvas de energía en función de la distancia $r$ entre los núcleos para dos moléculas diatómicas llamadas $A$ y $B$. En cada gráfico hay dos estados de energía: el estado fundamental, $U_0(r)$, y el primer estado electrónico excitado, $U_1(r)$.

![Dos gráficos de energía E contra r. En A, U0 y U1 tienen un mínimo, en r0 y r1. En B, U0 tiene un mínimo y U1 solo decrece hasta cero](fm1-moleculas.svg)

(a) En el caso de la molécula $A$, ¿qué significan $r_0$ y $r_1$, indicados en los gráficos?

(b) Supón que la molécula $B$ está inicialmente en el estado fundamental, pero absorbe un fotón y pasa al primer estado electrónico excitado. ¿Qué esperas que le pase a esta molécula después?

(c) **Parte II.** La función de onda de un electrón del átomo de hidrógeno en el estado 1s es

$$\psi(r)=\frac1{\sqrt{\pi a_0^3}}\,e^{-r/a_0},$$

donde $a_0$ es el radio de Bohr y $r$ es la distancia del electrón al núcleo.

Calcula la distancia $r$ más probable para encontrar un electrón en el estado 1s.

(d) Calcula $\langle r\rangle$, el valor medio de $r$ en este estado.

# pistas

(a) La fuerza entre los núcleos es $-dU/dr$. ¿Cuánto vale en un mínimo?

(b) ¿Tiene $U_1$ algún mínimo en la molécula $B$? ¿Hacia dónde empuja la fuerza?

(c) Maximiza la densidad radial $4\pi r^2|\psi|^2$, no $|\psi|^2$.

(d) $\displaystyle\int_0^\infty r^ne^{-br}dr=\dfrac{n!}{b^{n+1}}$.

# resultados

(a) Tu respuesta debe decir que son las distancias de equilibrio entre los núcleos: $r_0$ en el estado fundamental y $r_1$ en el excitado.

(b) Se disocia. Tu respuesta debe decir que $U_1$ no tiene mínimo y que la fuerza entre los átomos es siempre repulsiva.

(c) $r=a_0$

(d) $\langle r\rangle=\dfrac32a_0$

# solución

(a) **Mínimos.** La fuerza entre los núcleos es $F=-dU/dr$. En $r_0$ y $r_1$ es cero, y alrededor empuja de vuelta al mínimo. Son las distancias de equilibrio, la longitud del enlace:

- $r_0$: en el estado fundamental
- $r_1$: en el primer estado excitado

$r_1>r_0$ y el pozo de $U_1$ es menos profundo: el enlace excitado es más largo y más débil.

(b) **Sin mínimo.** $U_1$ decrece siempre con $r$, así que $F=-dU_1/dr>0$ a cualquier distancia. Los átomos se repelen y no hay estado ligado.

**Resultado.** La molécula se disocia. La energía $U_1$ que tenía al absorber el fotón pasa a energía cinética de los dos átomos.

(c) **Densidad radial.** La probabilidad de estar entre $r$ y $r+dr$ es:

$$P(r)\,dr=4\pi r^2|\psi|^2dr=\frac{4r^2}{a_0^3}\,e^{-2r/a_0}dr$$

**Máximo.**

$$\frac{dP}{dr}=\frac{8r}{a_0^3}\bigg(1-\frac r{a_0}\bigg)e^{-2r/a_0}=0$$

$r=0$ es un mínimo, con $P=0$. El máximo está en $r=a_0$.

(d) **Valor medio.**

$$\langle r\rangle=\int_0^\infty rP(r)\,dr=\frac4{a_0^3}\int_0^\infty r^3e^{-2r/a_0}dr$$

**Integral.** Con $n=3$ y $b=2/a_0$, vale $3!\,(a_0/2)^4$:

$$\langle r\rangle=\frac4{a_0^3}\cdot\frac{6a_0^4}{16}=\frac32a_0$$

Es mayor que el valor más probable porque la densidad tiene una cola larga hacia $r$ grandes.
