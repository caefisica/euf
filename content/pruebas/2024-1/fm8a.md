---
title: Cuántos fotones por segundo absorbe la retina
topics: [cuantos]
paper: true
---
# pt
O olho humano é um sensor ótico extremamente sensível a fótons da região do espectro visível. Tipicamente, a retina pode absorver uma potência luminosa de aproximadamente $4\cdot10^{-17}\un{W}$ em um comprimento de onda de $500\un{nm}$. Isto quer dizer que a retina absorve em torno de:

- [x] 100 fótons por segundo.
- [ ] $10^{13}$ fótons por segundo.
- [ ] $6\cdot10^{20}$ fótons por segundo.
- [ ] 6000 fótons por segundo.
- [ ] 200 fótons por segundo.

# es
El ojo humano es un sensor óptico extremadamente sensible a los fotones de la región visible del espectro. Por lo general, la retina puede absorber una potencia luminosa de aproximadamente $4\cdot10^{-17}\un{W}$ con una longitud de onda de $500\un{nm}$. Esto quiere decir que la retina absorbe alrededor de:

- [x] 100 fotones por segundo.
- [ ] $10^{13}$ fotones por segundo.
- [ ] $6\cdot10^{20}$ fotones por segundo.
- [ ] 6000 fotones por segundo.
- [ ] 200 fotones por segundo.

# pistas
1. La potencia es la energía de un fotón por el número de fotones que llegan en cada segundo.
2. Cada fotón lleva $E=\dfrac{hc}{\lambda}$, con $hc\approx2{,}0\times10^{-25}\un{J\,m}$.

# errores

1. Con $4\times10^{-19}\un{J}$ por fotón, serían $4\times10^{-6}\un{W}$, cien mil millones de veces la potencia dada.
2. Con $4\times10^{-19}\un{J}$ por fotón, serían $240\un{W}$, más que una bombilla.
3. Con $4\times10^{-19}\un{J}$ por fotón, serían $2{,}4\times10^{-15}\un{W}$, 60 veces la potencia dada.
4. Es el doble. Sale si cada fotón tiene la mitad de energía, es decir, con una longitud de onda de $1000\un{nm}$.

# solución
La luz se absorbe en fotones enteros, cada uno con la misma energía $E$. Si llegan $n$ fotones por segundo, la potencia absorbida es $P=nE$. Falta hallar $E$.

**Energía de un fotón.** La relación de Planck da $E=hf$, donde $h$ es la constante de Planck y $f$ la frecuencia. La onda viaja a la velocidad de la luz, $c=\lambda f$, así que $f=c/\lambda$ y

$$E=\frac{hc}{\lambda}$$

El producto de las constantes es

$$hc=(6{,}63\times10^{-34}\un{J\,s})(3{,}0\times10^8\un{m/s})$$

$$hc\approx2{,}0\times10^{-25}\un{J\,m}$$

La longitud de onda en metros es $\lambda=500\times10^{-9}\un{m}=5{,}0\times10^{-7}\un{m}$. Entonces

$$E\approx\frac{2{,}0\times10^{-25}\un{J\,m}}{5{,}0\times10^{-7}\un{m}}=4{,}0\times10^{-19}\un{J}$$

**Número de fotones.** Se despeja $n$ de $P=nE$:

$$n=\frac PE\approx\frac{4\times10^{-17}\un{J/s}}{4{,}0\times10^{-19}\un{J}}=100\un{s^{-1}}$$

La retina absorbe unos 100 fotones por segundo.

**Comprobación.** Un fotón visible lleva entre 1,6 y 3,3 electronvoltios. Como $1\un{eV}=1{,}6\times10^{-19}\un{J}$, aquí $E\approx4{,}0/1{,}6=2{,}5\un{eV}$, dentro de ese rango.
