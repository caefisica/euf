---
title: Fotón de 50 keV que rebota en un electrón
topics: [cuantos]
paper: true
---
# pt
Um fóton de energia $50\un{keV}$ colide com um elétron estacionário. Após a colisão, o fóton é espalhado no sentido oposto àquele do seu movimento antes da colisão. Adotando $h/mc=2{,}4\un{pm}$, sendo $m$ a massa do elétron, o comprimento de onda do fóton espalhado é

- [x] $30\un{pm}$
- [ ] $27\un{pm}$
- [ ] $24\un{pm}$
- [ ] $21\un{pm}$
- [ ] $18\un{pm}$

# es
Un fotón de energía $50\un{keV}$ choca con un electrón en reposo. Después del choque, el fotón sale en sentido opuesto al que tenía antes. Con $h/mc=2{,}4\un{pm}$, donde $m$ es la masa del electrón, la longitud de onda del fotón dispersado es

# pistas
1. Es dispersión de Compton. ¿Cuánto vale el ángulo si el fotón rebota hacia atrás?
2. El cambio es $\lambda'-\lambda=\dfrac{h}{mc}(1-\cos\theta)$.
3. La longitud de onda inicial sale de $\lambda=hc/E$, con $hc\approx1240\un{eV\,nm}$.

# errores

1. Olvida el factor 2 del rebote y suma un solo $h/mc$. Eso corresponde a $\theta=90^\circ$.
2. Es casi la longitud de onda inicial, $24{,}8\un{pm}$. Al rebotar, el fotón pierde energía y su longitud de onda crece $4{,}8\un{pm}$.
3. Es menor que la inicial, $24{,}8\un{pm}$. El fotón habría ganado energía al chocar con un electrón en reposo.
4. Es menor que la inicial, $24{,}8\un{pm}$. El corrimiento de Compton siempre alarga la onda, nunca la acorta.

# solución
El choque de un fotón con un electrón en reposo es el efecto Compton. La conservación de la energía y del momento relaciona las longitudes de onda de antes y después con el ángulo $\theta$ en que se desvía el fotón:

$$\lambda'-\lambda=\frac h{mc}\,(1-\cos\theta)$$

**Longitud de onda inicial.** Un fotón cumple $E=hc/\lambda$. Usamos $hc=1240\un{eV\,nm}$ y $1\un{nm}=1000\un{pm}$:

$$\lambda=\frac{hc}{E}=\frac{1240\un{eV\,nm}}{50\times10^3\un{eV}}=24{,}8\un{pm}$$

**El ángulo.** El fotón vuelve hacia atrás, así que $\theta=180^\circ$. Como $\cos180^\circ=-1$, queda $1-\cos\theta=2$.

**Longitud de onda final.** Con $h/mc=2{,}4\un{pm}$:

$$\lambda'=\lambda+\frac{2h}{mc}=24{,}8\un{pm}+2\cdot2{,}4\un{pm}$$

$$\lambda'=29{,}6\un{pm}\approx30\un{pm}$$

**Comprobación.** El fotón le entrega energía al electrón, así que su longitud de onda debe crecer. La energía final es $1240/0{,}0296\approx42\un{keV}$, menor que $50\un{keV}$.

**Error común.** Si olvidas el factor 2 del rebote, obtienes $24{,}8+2{,}4\approx27\un{pm}$, que corresponde a $\theta=90^\circ$.
