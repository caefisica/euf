---
title: Los fotones que emite tu cuerpo
topics: [cuantos]
paper: true
---
# pt
A emissão de radiação térmica de um ser humano a uma temperatura normal (cerca de 36 graus Celsius) pode ser analisada aproximando-o como um corpo negro.

Nessas condições, indique entre as alternativas abaixo aquela que melhor aproxima a ordem de grandeza da energia de um fóton correspondente ao comprimento de onda que maximiza essa radiação térmica.

- [x] $10^{-20}\ \mathrm J$
- [ ] $10^{-22}\ \mathrm J$
- [ ] $10^{-18}\ \mathrm J$
- [ ] $10^{-16}\ \mathrm J$
- [ ] $10^{-14}\ \mathrm J$

# es
La emisión de radiación térmica de un ser humano a una temperatura normal (cerca de 36 grados Celsius) se puede analizar tratándolo aproximadamente como un cuerpo negro.

En estas condiciones, indica cuál de las alternativas de abajo aproxima mejor el orden de magnitud de la energía de un fotón que corresponde a la longitud de onda donde esa radiación térmica es máxima.

# pistas
1. La ley de Wien da la longitud de onda del máximo: $\lambda_{\max}T\approx2{,}9\times10^{-3}\ \mathrm{m\,K}$.
2. La energía del fotón es $E=hc/\lambda$, con $hc\approx2{,}0\times10^{-25}\ \mathrm{J\,m}$. Usa la temperatura en kelvin.

# errores

1. Es la energía que corresponde a unos $3\un K$, como la radiación de fondo del universo. Una persona está a unos $309\un K$, cien veces más.
2. Corresponde a unos $200\un{nm}$, luz ultravioleta. Un cuerpo con el máximo ahí estaría a unos $15\,000\un K$.
3. Corresponde a unos $2\un{nm}$, rayos X. La radiación de una persona tiene su máximo en el infrarrojo, cerca de $9\un{\mu m}$.
4. Corresponde a unos $0{,}02\un{nm}$, rayos X muy energéticos. La radiación de una persona tiene su máximo en el infrarrojo, cerca de $9\un{\mu m}$.

# solución
**La longitud de onda del máximo.** La ley de desplazamiento de Wien dice que un cuerpo negro a temperatura $T$ emite con más intensidad en

$$\lambda_{\max}=\frac{2{,}9\times10^{-3}\ \mathrm{m\,K}}T$$

La temperatura va en kelvin, $T\approx36+273=309\ \mathrm K$:

$$\lambda_{\max}=\frac{2{,}9\times10^{-3}\ \mathrm{m\,K}}{309\ \mathrm K}\approx9{,}4\times10^{-6}\ \mathrm m$$

**La energía del fotón.** Es $E=\frac{hc}\lambda$, con

$$hc\approx(6{,}6\times10^{-34})(3{,}0\times10^8)\ \mathrm{J\,m}\approx2{,}0\times10^{-25}\ \mathrm{J\,m}$$

$$E\approx\frac{2{,}0\times10^{-25}}{9{,}4\times10^{-6}}\ \mathrm J\approx2\times10^{-20}\ \mathrm J$$

El orden de magnitud es $10^{-20}\ \mathrm J$.

**Comprobación.** Al juntar las dos fórmulas, $E=\frac{hc}{\lambda_{\max}}\approx5\,\kB T$. Con $\kB=1{,}4\times10^{-23}\ \mathrm{J/K}$, $\kB T\approx4{,}3\times10^{-21}\ \mathrm J$, y cinco veces ese valor da otra vez $2\times10^{-20}\ \mathrm J$. Son fotones infrarrojos, los que ve una cámara térmica.

**Error común.** Poner 36 en lugar de 309 en la ley de Wien. La energía saldría casi nueve veces menor, $2\times10^{-21}\ \mathrm J$.
