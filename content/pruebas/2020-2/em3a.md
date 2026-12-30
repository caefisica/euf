---
title: Corriente inducida por un campo no uniforme
topics: [induccion]
paper: false
---
# pt
Considere uma espira quadrada de fio de resistência $R$, localizada no plano $(x,y)$. As posições dos vértices da espira são $(0,0)$, $(0,L)$, $(L,0)$ e $(L,L)$. Nesta região existe um campo magnético não uniforme e dependente do tempo dado por $\vec B(x,t)=-3Ctx^2\hat z$, onde $C$ é uma constante.

Qual é a corrente $i$ induzida na espira num certo instante $t$?

- [x] $i=\dfrac{CL^4}{R}$
- [ ] $i=\dfrac{\mu_0CL^5}{tR^2}$
- [ ] $i=\dfrac{\mu_0CL^5}{4\pi tR^2}$
- [ ] $i=\dfrac{CL^4}{2R}$
- [ ] $i=\dfrac{\mu_0CL^5}{2tR^2}$

# es
Considera una espira cuadrada de alambre de resistencia $R$, ubicada en el plano $(x,y)$. Los vértices de la espira están en $(0,0)$, $(0,L)$, $(L,0)$ y $(L,L)$. En esta región hay un campo magnético no uniforme y dependiente del tiempo dado por $\vec B(x,t)=-3Ctx^2\hat z$, donde $C$ es una constante.

¿Cuál es la corriente $i$ inducida en la espira en un cierto instante $t$?

# pistas
1. La ley de Faraday da la fem: $\varepsilon=-\dfrac{\dd\Phi_B}{\dd t}$. La corriente es $\varepsilon/R$.
2. El campo cambia con $x$, así que el flujo es una integral. Divide el cuadrado en franjas de ancho $\dd x$ y alto $L$.

# errores

1. Depende de $t$. El flujo es proporcional a $t$, así que la fem es constante, y la corriente también.
2. Depende de $t$ y va con $\frac1{R^2}$. El flujo es proporcional a $t$, la fem es constante y la corriente es $\frac\varepsilon R$.
3. Es la mitad. El flujo es $-Ct\,L\int_0^L3x^2\,\dd x=-CL^4t$, sin ningún $\frac12$.
4. Depende de $t$ y va con $\frac1{R^2}$. Tampoco aparece $\mu_0$, porque el campo ya está dado.

# solución
**El flujo.** El campo depende de $x$, así que la espira se divide en franjas verticales de ancho $\dd x$ y altura $L$. En cada franja el campo es uniforme, y su área es $L\,\dd x$. Con la normal en $+\hat z$:

$$\Phi_B=\int_0^L(-3Ctx^2)\,L\,\dd x=-3CtL\left[\frac{x^3}3\right]_0^L$$

$$\Phi_B=-3CtL\cdot\frac{L^3}3=-CtL^4$$

**La fem.** La ley de Faraday da la derivada temporal del flujo, con signo menos:

$$\varepsilon=-\frac{\dd\Phi_B}{\dd t}=CL^4$$

**La corriente.** Por la ley de Ohm,

$$i=\frac\varepsilon R=\frac{CL^4}R$$

No depende de $t$, porque el flujo cambia a ritmo constante.

**Comprobación.** Con $C>0$ el campo apunta hacia $-\hat z$ y crece. La corriente positiva circula en sentido antihorario vista desde $+\hat z$, y su campo dentro de la espira apunta hacia $+\hat z$. Se opone al cambio, como pide la ley de Lenz.

**Error común.** Usar el campo del borde, $B=-3CtL^2$, por el área $L^2$. Eso da $3CL^4/R$. El campo no es uniforme y hay que integrar.
