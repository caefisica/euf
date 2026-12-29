---
title: Longitud de onda a partir de la potencia de una muestra
topics: [nuclear, cuantos]
paper: true
---
# pt
Uma amostra é preparada contendo $2{,}0\times10^{20}$ partículas radioativas de vida média igual a 2,0 anos. Em cada decaimento, 6 fótons de comprimento de onda $\lambda$ são emitidos. Após 2,0 anos da amostra ter sido preparada, a taxa de produção de energia eletromagnética é igual a 2,0 W. Qual o valor de $\lambda$?

- [x] 0,70 pm
- [ ] 0,56 pm
- [ ] 0,23 pm
- [ ] 1,1 pm
- [ ] 1,5 pm

# es
Se prepara una muestra con $2{,}0\times10^{20}$ partículas radiactivas de vida media igual a 2,0 años. En cada decaimiento se emiten 6 fotones de longitud de onda $\lambda$. Cuando pasaron 2,0 años desde que se preparó la muestra, la tasa de producción de energía electromagnética es 2,0 W. ¿Cuál es el valor de $\lambda$?

- [x] 0,70 pm
- [ ] 0,56 pm
- [ ] 0,23 pm
- [ ] 1,1 pm
- [ ] 1,5 pm

# pistas
1. La potencia es la actividad por la energía de los 6 fotones de cada decaimiento.
2. Con vida media $\tau$, quedan $N=N_0e^{-t/\tau}$ partículas y la actividad es $N/\tau$. Aquí $t=\tau$.
3. Despeja $\lambda$ de $P=A\cdot6\,\dfrac{hc}{\lambda}$. Un año tiene unos $3{,}15\times10^7\ \mathrm s$, y $hc\approx1{,}99\times10^{-25}\ \mathrm{J\,m}$.

# errores

1. Con esa longitud de onda, cada fotón trae más energía y la tasa sería de $2{,}5\un{W}$, no de $2{,}0\un{W}$.
2. Con esa longitud de onda, la tasa sería de unos $6\un{W}$, el triple de la dada.
3. Con esa longitud de onda, cada fotón trae menos energía y la tasa sería de $1{,}3\un{W}$, no de $2{,}0\un{W}$.
4. Con esa longitud de onda, la tasa sería de $0{,}9\un{W}$, menos de la mitad de la dada.

# solución
La potencia es el número de decaimientos por segundo multiplicado por la energía que emite cada uno.

**Ley de decaimiento.** Cada partícula tiene en todo momento la misma probabilidad por segundo de decaer, $1/\tau$, donde $\tau$ es la vida media. Por eso el número de partículas cae como una exponencial:

$$\frac{\dd N}{\dd t}=-\frac N\tau\quad\Rightarrow\quad N(t)=N_0\,e^{-t/\tau}$$

**Actividad.** Es el número de decaimientos por segundo, $A=-\dd N/\dd t=N/\tau$. El tiempo pasado es justo una vida media, $t=\tau=2{,}0$ años, que son $6{,}3\times10^7\ \mathrm s$:

$$A=\frac{N_0}{\tau}\,e^{-1}=\frac{2{,}0\times10^{20}}{6{,}3\times10^7\ \mathrm s}\,(0{,}368)$$

$$A\approx1{,}17\times10^{12}\ \mathrm{s^{-1}}$$

**Potencia.** Cada decaimiento emite 6 fotones de energía $hc/\lambda$:

$$P=A\cdot6\,\frac{hc}\lambda$$

**Longitud de onda.** Despejamos $\lambda$. En el SI, $hc=(6{,}63\times10^{-34})(3{,}0\times10^8)$, es decir, $1{,}99\times10^{-25}\ \mathrm{J\,m}$:

$$\lambda=\frac{6A\,hc}{P}$$

$$\lambda=\frac{6(1{,}17\times10^{12})(1{,}99\times10^{-25})}{2{,}0}\ \mathrm m$$

$$\lambda\approx7{,}0\times10^{-13}\ \mathrm m=0{,}70\ \mathrm{pm}$$

**Comprobación.** Cada fotón tiene $1240\ \mathrm{eV\,nm}/\lambda\approx1{,}8\ \mathrm{MeV}$, una energía típica de los rayos gamma nucleares.

**Error común.** Tomar la "vida media" como el tiempo en que la muestra se reduce a la mitad. Aquí es el tiempo promedio $\tau$, y al cabo de él queda la fracción $1/e$, no $1/2$.
