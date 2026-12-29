---
title: Qué potencia absorbe la retina
topics: [cuantos]
paper: true
---
# pt
O olho humano é um sensor ótico extremamente sensível a fótons da região do espectro visível. Considere que a retina possa absorver em torno de 50 fótons de comprimento de onda $450\un{nm}$ por segundo. Isso quer dizer que a retina absorve uma potência luminosa de aproximadamente:

- [x] $2{,}2\cdot10^{-17}\un{W}$
- [ ] $2{,}2\cdot10^{-6}\un{W}$
- [ ] $225\un{W}$
- [ ] $4{,}0\cdot10^{-15}\un{W}$
- [ ] $7{,}8\cdot10^{-17}\un{W}$

# es
El ojo humano es un sensor óptico extremadamente sensible a los fotones de la región visible del espectro. Considera que la retina puede absorber alrededor de 50 fotones por segundo con una longitud de onda de $450\un{nm}$. Esto quiere decir que la retina absorbe una potencia luminosa de aproximadamente:

# pistas
1. La potencia es la energía de un fotón por el número de fotones que llegan en cada segundo.
2. Cada fotón lleva $E=\dfrac{hc}{\lambda}$, con $hc\approx2{,}0\times10^{-25}\un{J\,m}$.

# errores

1. Tiene las cifras correctas, pero falla la potencia de diez. Harían falta $5\times10^{12}$ fotones por segundo.
2. Es la potencia de una lámpara muy fuerte. Cincuenta fotones de $4{,}4\times10^{-19}\un{J}$ por segundo suman muchísimo menos.
3. Harían falta unos 9000 fotones por segundo, no 50.
4. Harían falta unos 180 fotones por segundo, no 50.

# solución
La luz se absorbe en fotones enteros, cada uno con la misma energía $E$. Si llegan $n$ fotones por segundo, la potencia absorbida es $P=nE$. Falta hallar $E$.

**Energía de un fotón.** La relación de Planck da $E=hf$, donde $h$ es la constante de Planck y $f$ la frecuencia. La onda viaja a la velocidad de la luz, $c=\lambda f$, así que $f=c/\lambda$ y

$$E=\frac{hc}{\lambda}$$

El producto de las constantes es

$$hc=(6{,}63\times10^{-34}\un{J\,s})(3{,}0\times10^8\un{m/s})$$

$$hc\approx2{,}0\times10^{-25}\un{J\,m}$$

La longitud de onda en metros es $\lambda=450\times10^{-9}\un{m}=4{,}5\times10^{-7}\un{m}$. Entonces

$$E\approx\frac{2{,}0\times10^{-25}\un{J\,m}}{4{,}5\times10^{-7}\un{m}}\approx4{,}4\times10^{-19}\un{J}$$

**Potencia.** En cada segundo llegan 50 de esos fotones:

$$P=nE=(50\un{s^{-1}})(4{,}4\times10^{-19}\un{J})\approx2{,}2\times10^{-17}\un{W}$$

**Comprobación.** Un fotón visible lleva entre 2 y 3 electronvoltios. Aquí $E\approx2{,}8\un{eV}$, y $1\un{eV}=1{,}6\times10^{-19}\un{J}$ da el mismo orden, $10^{-19}\un{J}$.
