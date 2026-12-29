---
title: Distancia entre los núcleos a partir de la energía rotacional
topics: [moleculas]
paper: true
---
# pt
Uma molécula diatômica é composta por dois átomos iguais, cada um de massa $m$. A energia necessária para levar a molécula do estado fundamental para o primeiro estado excitado rotacional é $\mathcal E$. Qual é a distância média entre os núcleos dos átomos dessa molécula?

- [x] $\sqrt{\dfrac{2\hbar^2}{m\mathcal E}}$
- [ ] $\sqrt{\dfrac{\hbar^2}{m\mathcal E}}$
- [ ] $\sqrt{\dfrac{\hbar^2}{2m\mathcal E}}$
- [ ] $\sqrt{\dfrac{2\pi^2\hbar^2}{m\mathcal E}}$
- [ ] $\sqrt{\dfrac{4\pi^2\hbar^2}{m\mathcal E}}$

# es
Una molécula diatómica está compuesta por dos átomos iguales, cada uno de masa $m$. La energía necesaria para llevar la molécula del estado fundamental al primer estado excitado rotacional es $\mathcal E$. ¿Cuál es la distancia media entre los núcleos de los átomos de esta molécula?

# pistas
1. La molécula es un rotor rígido: $E=\dfrac{L^2}{2I}$. ¿Qué valores puede tomar $L^2$?
2. Los niveles son $E_\ell=\dfrac{\ell(\ell+1)\hbar^2}{2I}$. La transición va de $\ell=0$ a $\ell=1$.
3. Cada átomo gira alrededor del centro de masa, a una distancia $d/2$.

# errores

1. Toma $I=md^2$, como si un átomo estuviera quieto. Los dos giran alrededor del centro, a $d/2$, y el momento de inercia es $md^2/2$.
2. Toma $I=md^2$ y, además, olvida el factor $l(l+1)=2$ del primer estado excitado.
3. El $\pi^2$ es propio de una partícula encerrada entre paredes. La energía de un rotor es $\hbar^2l(l+1)/2I$, sin $\pi$.
4. También lleva el $\pi^2$ de una partícula encerrada entre paredes, que no aparece en un rotor.

# solución
**Momento de inercia.** Sea $d$ la distancia entre los núcleos. Cada átomo gira a una distancia $d/2$ del centro de masa:

$$I=2m\left(\frac d2\right)^2=\frac{md^2}{2}$$

**Niveles de energía.** La energía de rotación es $L^2/2I$, y el momento angular está cuantizado: $L^2=\ell(\ell+1)\hbar^2$, con $\ell=0,1,2,\dots$ Entonces

$$E_\ell=\frac{\ell(\ell+1)\hbar^2}{2I}$$

**La diferencia.** El estado fundamental tiene $\ell=0$ y energía $E_0=0$. El primer excitado tiene $\ell=1$, con $\ell(\ell+1)=2$:

$$\mathcal E=E_1-E_0=\frac{2\hbar^2}{2I}=\frac{\hbar^2}{I}$$

Reemplazamos $I=md^2/2$:

$$\mathcal E=\frac{2\hbar^2}{md^2}$$

**La distancia.** Despejamos $d^2$ y sacamos la raíz:

$$d^2=\frac{2\hbar^2}{m\mathcal E}$$

$$d=\sqrt{\frac{2\hbar^2}{m\mathcal E}}$$

**Comprobación.** Para el hidrógeno, con $m\approx1{,}67\times10^{-27}\un{kg}$ y $\mathcal E\approx0{,}015\un{eV}$, sale $d\approx0{,}074\un{nm}$, el valor conocido.

**Error común.** Tomar $I=md^2$, como si un átomo estuviera quieto y el otro girara a su alrededor. Así se pierde el factor 2.
