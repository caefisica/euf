---
title: Dos iones en una trampa
topics: [oscilaciones-acopladas]
---

# pt

É possível construir armadilhas capazes de confinar íons de massa $m$ e carga $q$. Em particular, a armadilha pode restringir o movimento dos íons a apenas uma dada direção espacial, $x$. Assim, considere dois íons de cálcio uma vez ionizado (Ca$^+$), submetidos a um potencial confinante externo harmônico $U(x)=m\omega^2x^2/2$. Esses íons interagem adicionalmente através da repulsão coulombiana,

$$F_C=\frac{e^2}{(x_1-x_2)^2}$$

onde $x_1$ e $x_2$ são as posições dos íons de cálcio e, por simplicidade, foi definido: $e^2=q^2/(4\pi\varepsilon_0)$. A figura acima define um sistema de coordenadas conveniente e representa os íons na posição de equilíbrio em que $-x_1=x_2=x_0$. O objetivo deste problema é estudar os modos normais dessa cadeia unidimensional constituida pelos dois íons de cálcio.

![Eixo horizontal com origem 0 e dois íons de carga +e, um a uma distância x₀ à esquerda da origem e outro a uma distância x₀ à direita](mc1-iones.svg)

![Dois gráficos de posição e tempo. a) x₁(t) e x₂(t) oscilam em fase. b) x₁(t) e x₂(t) oscilam em oposição de fase, com frequência maior](mc1-modos.svg)

(a) Obtenha a posição de equilibrio $x_0$ em termos de $e$, $m$ e $\omega$.

(b) Escreva as equações de Newton para o movimento de cada íon e obtenha a frequência de oscilação do sistema quando a separação entre os íons for constante. Este é o primeiro modo normal de oscilação dessa cadeia.

(c) O segundo modo normal corresponde a um movimento antissimétrico dos íons, em cujo caso o centro de massa está parado em $x=0$. Obtenha esse segundo modo normal no limite de pequenas oscilações. Obtenha a razão entre as frequências dos dois modos normais de oscilação do sistema.

(d) As figuras a) e b) abaixo representam os modos normais de oscilação desse sistema de dois íons. Identifique o primeiro e o segundo modo normal obtidos, respectivamente, nos itens b e c acima. Qual deles tem menor energia?

# es

Es posible construir trampas capaces de confinar iones de masa $m$ y carga $q$. En particular, la trampa puede restringir el movimiento de los iones a una sola dirección espacial, $x$. Considera dos iones de calcio ionizados una vez (Ca$^+$), sometidos a un potencial confinante externo armónico $U(x)=m\omega^2x^2/2$. Los iones interactúan además por la repulsión de Coulomb,

$$F_C=\frac{e^2}{(x_1-x_2)^2}$$

donde $x_1$ y $x_2$ son las posiciones de los iones de calcio y, por simplicidad, se define $e^2=q^2/(4\pi\varepsilon_0)$. La primera figura define un sistema de coordenadas conveniente y representa los iones en la posición de equilibrio, donde $-x_1=x_2=x_0$. El objetivo de este problema es estudiar los modos normales de esta cadena unidimensional formada por los dos iones de calcio.

![Eje horizontal con origen 0 y dos iones de carga +e, uno a una distancia x₀ a la izquierda del origen y otro a una distancia x₀ a la derecha](mc1-iones.svg)

![Dos gráficas de posición y tiempo. a) x₁(t) y x₂(t) oscilan en fase. b) x₁(t) y x₂(t) oscilan en oposición de fase, con frecuencia mayor](mc1-modos.svg)

(a) Obtén la posición de equilibrio $x_0$ en términos de $e$, $m$ y $\omega$.

(b) Escribe las ecuaciones de Newton para el movimiento de cada ion y obtén la frecuencia de oscilación del sistema cuando la separación entre los iones es constante. Este es el primer modo normal de oscilación de esta cadena.

(c) El segundo modo normal corresponde a un movimiento antisimétrico de los iones, con el centro de masa quieto en $x=0$. Obtén este segundo modo normal en el límite de pequeñas oscilaciones. Obtén la razón entre las frecuencias de los dos modos normales de oscilación del sistema.

(d) Las figuras a) y b) del enunciado representan los modos normales de oscilación de este sistema de dos iones. Identifica el primer y el segundo modo normal obtenidos, respectivamente, en los ítems b y c. ¿Cuál tiene menor energía?

# pistas

(a) En equilibrio, la fuerza de la trampa sobre un ion compensa la repulsión del otro. Están a una distancia $2x_0$.

(b) Suma las dos ecuaciones: la fuerza de Coulomb se cancela.

(c) Escribe $x_2=-x_1=x_0+u$ y desarrolla la fuerza de Coulomb para $u\ll x_0$. Usa (a) para eliminar $e^2$.

(d) Fíjate en si los iones se mueven en el mismo sentido o en sentidos opuestos, y en cuál oscila más rápido.

# resultados

(a) $x_0=\bigg(\dfrac{e^2}{4m\omega^2}\bigg)^{1/3}$

(b) Frecuencia angular $\omega$, con las ecuaciones:

- $m\ddot x_1=-m\omega^2x_1-\dfrac{e^2}{(x_1-x_2)^2}$
- $m\ddot x_2=-m\omega^2x_2+\dfrac{e^2}{(x_1-x_2)^2}$

(c) $\omega_2=\sqrt3\,\omega$, así que $\dfrac{\omega_2}{\omega_1}=\sqrt3$

(d) La figura a) es el primer modo y la b) el segundo. El primero tiene menor energía.

# solución

(a) Sobre el ion de la derecha, en $x_2=x_0$, la trampa ejerce $-m\omega^2x_0$ y el otro ion lo repele desde una distancia $2x_0$:

$$m\omega^2x_0=\frac{e^2}{(2x_0)^2}$$

$$x_0=\bigg(\frac{e^2}{4m\omega^2}\bigg)^{1/3}$$

(b) **Ecuaciones de Newton.** Con $x_1<x_2$, la repulsión empuja al ion 1 hacia la izquierda y al 2 hacia la derecha:

$$m\ddot x_1=-m\omega^2x_1-\frac{e^2}{(x_1-x_2)^2}$$

$$m\ddot x_2=-m\omega^2x_2+\frac{e^2}{(x_1-x_2)^2}$$

**Primer modo.** Con separación constante, los dos iones se mueven igual que el centro de masa, $X=(x_1+x_2)/2$. Al sumar las ecuaciones, la repulsión se cancela:

$$\ddot X=-\omega^2X$$

La frecuencia angular es $\omega_1=\omega$, la de un solo ion en la trampa.

(c) **Movimiento antisimétrico.** Se escribe $x_2=x_0+u$ y $x_1=-x_0-u$. La separación es $2(x_0+u)$ y la ecuación del ion 2 queda:

$$m\ddot u=-m\omega^2(x_0+u)+\frac{e^2}{4(x_0+u)^2}$$

**Pequeñas oscilaciones.** Para $u\ll x_0$:

$$\frac1{(x_0+u)^2}\approx\frac1{x_0^2}\bigg(1-\frac{2u}{x_0}\bigg)$$

De (a), $e^2/4x_0^2=m\omega^2x_0$. Los términos constantes se cancelan:

$$m\ddot u=-m\omega^2u-2m\omega^2u=-3m\omega^2u$$

$$\omega_2=\sqrt3\,\omega$$

**Razón.**

$$\frac{\omega_2}{\omega_1}=\sqrt3\approx1{,}73$$

No depende de la carga ni de la masa.

(d) **Figura a).** Los iones se mueven en el mismo sentido y su separación no cambia: es el primer modo.

**Figura b).** Los iones se mueven en sentidos opuestos y oscilan más rápido: es el segundo modo.

**Energía.** Con la misma amplitud $A$ para los dos iones, la energía de oscilación es:

$$E_i=2\cdot\frac12m\omega_i^2A^2=m\omega_i^2A^2$$

El primer modo tiene menor energía: $E_1=E_2/3$. También es así en mecánica cuántica, donde cada cuanto de vibración vale $\hbar\omega_i$.
