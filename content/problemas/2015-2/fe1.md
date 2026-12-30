---
title: Paramagneto de espín 1/2
topics: [ensembles]
---

# pt

Considere um sistema de $N$ spins $1/2$ não-interagentes, com momento de dipolo magnético de módulo $\mu$, na presença de um campo magnético uniforme $B$.

(a) Escreva a hamiltoniana do sistema.

(b) Considerando o sistema em equilíbrio térmico a temperatura inversa $\beta=1/k_BT$, calcule a função de partição $Z(\beta,B)$.

(c) Calcule a magnetização $M$ como função de $T$ e $B$.

(d) Obtenha a expressão para $M$ no limite de altas temperaturas e campo magnético fraco.

# es

Considera un sistema de $N$ espines $1/2$ que no interactúan, con momento dipolar magnético de módulo $\mu$, en presencia de un campo magnético uniforme $B$.

(a) Escribe el hamiltoniano del sistema.

(b) Con el sistema en equilibrio térmico a temperatura inversa $\beta=1/k_BT$, calcula la función de partición $Z(\beta,B)$.

(c) Calcula la magnetización $M$ en función de $T$ y $B$.

(d) Obtén la expresión de $M$ en el límite de temperaturas altas y campo magnético débil.

# pistas

(a) La energía de un dipolo es $-\vec\mu\cdot\vec B$, y cada espín $1/2$ tiene dos orientaciones.

(b) Los espines son independientes: $Z$ es el producto de las funciones de partición de cada uno.

(c) $M$ es el valor medio del momento total: $M=k_BT\,\dfrac{\partial\ln Z}{\partial B}$.

(d) Para $x\ll1$, $\tanh x\approx x$.

# resultados

(a) $\mathcal H=-\mu B\displaystyle\sum_{i=1}^Ns_i$, con $s_i=\pm1$

(b) $Z=\big[2\cosh(\beta\mu B)\big]^N$

(c) $M=N\mu\tanh\dfrac{\mu B}{k_BT}$, el momento total

(d) $M\approx\dfrac{N\mu^2B}{k_BT}$

# solución

(a) La energía de un dipolo en el campo es $-\vec\mu\cdot\vec B$. Cada espín $1/2$ apunta a favor o en contra del campo, con $s_i=+1$ o $s_i=-1$:

$$\mathcal H=-\mu B\sum_{i=1}^Ns_i,\qquad s_i=\pm1$$

(b) Los espines no interactúan y están en posiciones fijas, así que $Z$ es un producto de $N$ factores iguales:

$$Z=\prod_{i=1}^N\;\sum_{s_i=\pm1}e^{\beta\mu Bs_i}$$

$$Z=\big(e^{\beta\mu B}+e^{-\beta\mu B}\big)^N$$

$$Z(\beta,B)=\big[2\cosh(\beta\mu B)\big]^N$$

(c) La magnetización es el valor medio del momento total $\mu\sum_is_i$. Al derivar $Z$ respecto de $B$ baja un factor $\beta\mu\sum_is_i$:

$$M=\frac1\beta\frac{\partial\ln Z}{\partial B}$$

Con $\ln Z=N\ln[2\cosh(\beta\mu B)]$:

$$M=N\mu\tanh\frac{\mu B}{k_BT}$$

Si se define $M$ por unidad de volumen, se divide entre $V$.

(d) Con $\mu B\ll k_BT$, $\tanh x\approx x$:

$$M\approx\frac{N\mu^2}{k_BT}\,B$$

Es la ley de Curie: $M$ es proporcional a $B/T$.

**Comprobación.** En el límite opuesto, $\mu B\gg k_BT$, $\tanh x\to1$ y $M\to N\mu$: todos los espines apuntan a favor del campo.
