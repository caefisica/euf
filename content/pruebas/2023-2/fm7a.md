---
title: Potencia de una muestra radiactiva al cabo de un año
topics: [nuclear, cuantos]
paper: true
---
# pt
Uma amostra é preparada contendo $1{,}0\times10^{20}$ partículas radioativas de vida média igual a 1,0 ano. Em cada decaimento, 10 fótons de comprimento de onda $1{,}0\ \mathrm{pm}$ são emitidos. Qual a taxa de produção de energia eletromagnética após 1,0 ano da amostra ter sido preparada?

- [x] 2,3 W
- [ ] 4,4 W
- [ ] 0,3 W
- [ ] 0,9 W
- [ ] 6,3 W

# es
Se prepara una muestra con $1{,}0\times10^{20}$ partículas radiactivas de vida media igual a 1,0 año. En cada decaimiento se emiten 10 fotones de longitud de onda $1{,}0\ \mathrm{pm}$. ¿Cuál es la tasa de producción de energía electromagnética 1,0 año después de preparar la muestra?

- [x] 2,3 W
- [ ] 4,4 W
- [ ] 0,3 W
- [ ] 0,9 W
- [ ] 6,3 W

# pistas
1. La potencia es el número de decaimientos por segundo por la energía de los fotones de cada decaimiento.
2. Con vida media $\tau$, quedan $N=N_0e^{-t/\tau}$ partículas y la actividad es $N/\tau$.
3. Un año tiene unos $3{,}15\times10^7\ \mathrm s$, y $hc\approx1{,}99\times10^{-25}\ \mathrm{J\,m}$.

# errores

1. Es la tasa inicial si 1,0 año fuera el tiempo en que la muestra se reduce a la mitad: $6{,}3\ln2\approx4{,}4\un{W}$. Tampoco tiene en cuenta el año que pasó.
2. Es la tasa después de 3 vidas medias, $6{,}3\,e^{-3}\approx0{,}3\un{W}$. Solo pasó una.
3. Es la tasa después de 2 vidas medias, $6{,}3\,e^{-2}\approx0{,}9\un{W}$. Solo pasó una.
4. Es la tasa en el instante inicial. Después de una vida media queda la fracción $e^{-1}$.

# solución
La potencia es el número de decaimientos por segundo multiplicado por la energía que emite cada uno.

**Ley de decaimiento.** Cada partícula tiene en todo momento la misma probabilidad por segundo de decaer, $1/\tau$, donde $\tau$ es la vida media. Por eso el número de partículas cae como una exponencial:

$$\frac{\dd N}{\dd t}=-\frac N\tau\quad\Rightarrow\quad N(t)=N_0\,e^{-t/\tau}$$

**Actividad.** Es el número de decaimientos por segundo, $A=-\dd N/\dd t=N/\tau$. El tiempo pasado es justo una vida media, $t=\tau=1{,}0$ año, que son $3{,}15\times10^7\ \mathrm s$:

$$A=\frac{N_0}{\tau}\,e^{-1}=\frac{1{,}0\times10^{20}}{3{,}15\times10^7\ \mathrm s}\,(0{,}368)$$

$$A\approx1{,}17\times10^{12}\ \mathrm{s^{-1}}$$

**Energía por decaimiento.** Son 10 fotones de energía $hc/\lambda$ cada uno. En el SI, $hc=(6{,}63\times10^{-34})(3{,}0\times10^8)$, es decir, $1{,}99\times10^{-25}\ \mathrm{J\,m}$:

$$10\,\frac{hc}{\lambda}=10\cdot\frac{1{,}99\times10^{-25}}{1{,}0\times10^{-12}}\ \mathrm J=1{,}99\times10^{-12}\ \mathrm J$$

**Potencia.**

$$P=(1{,}17\times10^{12})(1{,}99\times10^{-12})\ \mathrm W\approx2{,}3\ \mathrm W$$

**Comprobación.** Recién preparada, la muestra emitía $e$ veces más: unos $6{,}3\ \mathrm W$. Al cabo de una vida media es razonable que quede cerca de un tercio.

**Error común.** Responder $6{,}3\ \mathrm W$ es olvidar el factor $e^{-1}$. Además, "vida media" es aquí el tiempo promedio $\tau$, no el tiempo en que la muestra se reduce a la mitad, que es $\tau\ln2$.
