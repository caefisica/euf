---
title: Potencia del Sol por unidad de área a una distancia dada
topics: [cuantos]
paper: false
---
# en
Given that the surface temperature of the Sun is $T_\odot$ and that the radius of the Sun is $R_\odot$, and treating the Sun as a black body, indicate the option that corresponds to the best estimate for the radiative power per unit area at a distance $d>R_\odot$ from the center of the Sun. In the expressions below, $\sigma$ is the Stefan–Boltzmann constant.

- [x] $\sigma T_\odot^4\dfrac{R_\odot^2}{d^2}$
- [ ] $\sigma T_\odot^4$
- [ ] $\sigma T_\odot^4\dfrac{R_\odot}{d}$
- [ ] $\sigma T_\odot^4\dfrac{d^2}{R_\odot^2}$
- [ ] $\sigma T_\odot^4\dfrac{d}{R_\odot}$

# es
La temperatura de la superficie del Sol es $T_\odot$ y su radio es $R_\odot$. Si se trata al Sol como un cuerpo negro, indica la opción que da la mejor estimación de la potencia radiada por unidad de área a una distancia $d>R_\odot$ del centro del Sol. En las expresiones, $\sigma$ es la constante de Stefan-Boltzmann.

# pistas
1. $\sigma T^4$ es la potencia por unidad de área en la superficie del Sol.
2. La misma potencia total atraviesa cualquier esfera centrada en el Sol.
3. ¿Qué debe dar tu expresión cuando $d=R_\odot$? ¿Y cuando $d\to\infty$?

# errores
1. Es el valor en la superficie del Sol. Al alejarse, la misma potencia se reparte en un área mayor.
2. Decae como $1/d$, pero el área de una esfera crece como $d^2$. Con esta expresión, la potencia total crecería con la distancia.
3. Tiene el cociente al revés: crece al alejarse del Sol.
4. Crece con la distancia, cuando la intensidad tiene que disminuir.

# solución
La potencia total del Sol se conserva al propagarse. Solo cambia el área en la que se reparte.

**Potencia total.** Por la ley de Stefan-Boltzmann, cada unidad de área de la superficie emite $\sigma T_\odot^4$:

$$P=4\pi R_\odot^2\,\sigma T_\odot^4$$

**A la distancia $d$.** Esa potencia atraviesa una esfera de área $4\pi d^2$:

$$I(d)=\frac{P}{4\pi d^2}=\sigma T_\odot^4\frac{R_\odot^2}{d^2}$$

**Comprobación.** En $d=R_\odot$ da $\sigma T_\odot^4$, el valor de la superficie. Con $T_\odot\approx5800$ K, $R_\odot\approx7\times10^8$ m y $d\approx1{,}5\times10^{11}$ m, da cerca de 1400 W/m², la constante solar que se mide en la Tierra.
