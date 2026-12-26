---
title: Radiación que absorbe una persona en un sauna
topics: [cuantos]
paper: true
---
# pt
Em uma sauna, a temperatura do ambiente é de $45°\mathrm C$. Qual é a ordem de grandeza da potência de calor absorvida por irradiação por uma pessoa cuja área superficial é de $2{,}1\ \mathrm{m^2}$? Considere o ambiente e a pessoa como corpos negros perfeitos.

- [x] $10^{3}\ \mathrm W$
- [ ] $10^{2}\ \mathrm W$
- [ ] $10^{1}\ \mathrm W$
- [ ] $10^{0}\ \mathrm W$
- [ ] $10^{-1}\ \mathrm W$

# es
En un sauna, la temperatura del ambiente es de $45°\mathrm C$. ¿Cuál es el orden de magnitud de la potencia de calor que absorbe por radiación una persona con un área superficial de $2{,}1\ \mathrm{m^2}$? Considera el ambiente y la persona como cuerpos negros perfectos.

# pistas
1. Un cuerpo negro absorbe toda la radiación que le llega. ¿Qué temperatura fija cuánta radiación llega, la del ambiente o la de la persona?
2. Usa la ley de Stefan-Boltzmann, $P=\sigma AT^4$, con la temperatura en kelvin.
3. Para estimar, $T\approx3{,}2\times10^2\ \mathrm K$ y $\sigma\approx5{,}7\times10^{-8}\ \mathrm{W/(m^2K^4)}$.

# solución
La persona está rodeada por paredes a temperatura $T$, y absorbe toda la radiación que le llega. La potencia absorbida es

$$P=\sigma AT^4$$

Con $T=45+273=318\ \mathrm K$, $T^4\approx1{,}0\times10^{10}\ \mathrm{K^4}$. El flujo que llega es

$$\sigma T^4\approx580\ \mathrm{W/m^2}$$

y la potencia

$$P\approx(580)(2{,}1)\ \mathrm W\approx1200\ \mathrm W\sim10^3\ \mathrm W$$

**Comprobación.** El Sol directo entrega unos $1000\ \mathrm{W/m^2}$, y a temperatura ambiente un cuerpo negro emite unos $450\ \mathrm{W/m^2}$. Un flujo de $580\ \mathrm{W/m^2}$ a $45\ °\mathrm C$ es razonable.

**Error común.** Calcular el balance neto. La persona también emite, a unos $310\ \mathrm K$:

$$P_{\text{neta}}=\sigma A\left(T^4-T_p^4\right)\approx120\ \mathrm W\sim10^2\ \mathrm W$$

La pregunta pide la potencia **absorbida**, no la neta. Otro tropiezo es usar la temperatura en grados Celsius, que da menos de $1\ \mathrm W$.
