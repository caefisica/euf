---
title: Átomo de Bohr y pozo de Bohr-Sommerfeld
topics: [atomos]
---

# pt

Em 1913, Niels Bohr introduziu seu modelo atômico através da adaptação do modelo de Rutherford às ideias de quantização propostas na época. Em homenagem a esse evento, aborde os itens abaixo em termos de grandezas fundamentais.

(a) Use a regra de quantização para o momento angular, $L=\hbar n$, para encontrar uma expressão para os raios das órbitas permitidas de um elétron ao redor de um átomo de número atômico $Z$.

(b) Segundo o modelo de Bohr, a transição entre diferentes órbitas é acompanhada pela emissão/absorção de um fóton. Determine a energia do fóton emitido como resultado da transição entre o primeiro estado excitado e o estado fundamental de um átomo de hidrogênio.

(c) Considere um elétron preso em um poço unidimensional quadrado infinito de largura $a$. Determine uma expressão para os níveis de energia eletrônicos usando a regra de quantização de Bohr-Sommerfeld $\oint p\,dx=hn$.

(d) Determine a largura $a$ desse poço, em termos do raio de Bohr, para que a energia de um fóton emitido devido à transição entre o primeiro estado excitado e o estado fundamental seja igual àquela obtida no item (b).

# es

En 1913, Niels Bohr presentó su modelo atómico, que adaptaba el modelo de Rutherford a las ideas de cuantización propuestas en la época. En homenaje a ese acontecimiento, resuelve los apartados siguientes en términos de magnitudes fundamentales.

(a) Usa la regla de cuantización del momento angular, $L=\hbar n$, para encontrar una expresión para los radios de las órbitas permitidas de un electrón alrededor de un átomo de número atómico $Z$.

(b) Según el modelo de Bohr, la transición entre órbitas distintas va acompañada de la emisión o absorción de un fotón. Determina la energía del fotón emitido en la transición entre el primer estado excitado y el estado fundamental de un átomo de hidrógeno.

(c) Considera un electrón atrapado en un pozo cuadrado infinito unidimensional de ancho $a$. Determina una expresión para los niveles de energía del electrón con la regla de cuantización de Bohr-Sommerfeld $\oint p\,dx=hn$.

(d) Determina el ancho $a$ de ese pozo, en términos del radio de Bohr, para que la energía de un fotón emitido en la transición entre el primer estado excitado y el estado fundamental sea igual a la obtenida en (b).

# pistas

(a) La fuerza de Coulomb es la fuerza centrípeta. Elimina $v$ con $mvr=n\hbar$.

(b) Escribe la energía total de cada órbita. La energía del fotón es $E_2-E_1$.

(c) En un ciclo, el electrón recorre el pozo dos veces con $|p|$ constante.

(d) Escribe la energía de (b) en términos de $\hbar$, $m$ y $a_0$.

# resultados

(a) $r_n=\dfrac{4\pi\epsilon_0\hbar^2}{me^2}\,\dfrac{n^2}Z$

(b) $h\nu=\dfrac{3me^4}{8(4\pi\epsilon_0)^2\hbar^2}\approx10{,}2\text{ eV}$

(c) $E_n=\dfrac{n^2h^2}{8ma^2}$, con $n=1,2,3,\ldots$

(d) $a=2\pi a_0$

# solución

(a) **Fuerza centrípeta.** El núcleo tiene carga $Ze$ y se toma fijo:

$$\frac{mv^2}r=\frac{Ze^2}{4\pi\epsilon_0r^2}\;\Rightarrow\;mv^2r=\frac{Ze^2}{4\pi\epsilon_0}$$

**Cuantización.** De $mvr=n\hbar$, $v=n\hbar/mr$:

$$\frac{n^2\hbar^2}{mr}=\frac{Ze^2}{4\pi\epsilon_0}$$

$$r_n=\frac{4\pi\epsilon_0\hbar^2}{me^2}\,\frac{n^2}Z=\frac{n^2a_0}Z$$

$a_0=4\pi\epsilon_0\hbar^2/me^2\approx0{,}53$ Å es el radio de Bohr.

(b) **Energía de una órbita.** Con $Z=1$, la condición de fuerza da $mv^2=e^2/4\pi\epsilon_0r$:

$$E=\frac12mv^2-\frac{e^2}{4\pi\epsilon_0r}=-\frac{e^2}{8\pi\epsilon_0r}$$

Con $r_n=n^2a_0$:

$$E_n=-\frac{e^2}{8\pi\epsilon_0a_0}\,\frac1{n^2}=-\frac{me^4}{2(4\pi\epsilon_0)^2\hbar^2}\,\frac1{n^2}$$

**Fotón.** El primer estado excitado es $n=2$:

$$h\nu=E_2-E_1=\frac{me^4}{2(4\pi\epsilon_0)^2\hbar^2}\bigg(1-\frac14\bigg)$$

$$h\nu=\frac{3me^4}{8(4\pi\epsilon_0)^2\hbar^2}$$

Como $E_1=-13{,}6$ eV, $h\nu=\dfrac34\cdot13{,}6\approx10{,}2$ eV.

(c) **Integral en un ciclo.** Dentro del pozo la energía es solo cinética y $|p|$ es constante. El electrón va de una pared a la otra y vuelve:

$$\oint p\,dx=2pa=nh\;\Rightarrow\;p_n=\frac{nh}{2a}$$

**Energía.**

$$E_n=\frac{p_n^2}{2m}=\frac{n^2h^2}{8ma^2}$$

Coincide con el resultado exacto de la ecuación de Schrödinger.

(d) **Fotón del pozo.**

$$E_2-E_1=\frac{(4-1)h^2}{8ma^2}=\frac{3h^2}{8ma^2}$$

**Fotón del hidrógeno.** Con $e^2/4\pi\epsilon_0=\hbar^2/ma_0$, el resultado de (b) queda:

$$h\nu=\frac{3\hbar^2}{8ma_0^2}$$

**Igualdad.** Con $h=2\pi\hbar$:

$$\frac{3(2\pi\hbar)^2}{8ma^2}=\frac{3\hbar^2}{8ma_0^2}\;\Rightarrow\;a^2=4\pi^2a_0^2$$

$$a=2\pi a_0\approx3{,}3\text{ Å}$$

Es la longitud de la primera órbita de Bohr.
