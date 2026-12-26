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

# solución
**Actividad.** Pasó justo una vida media, $t=\tau=6{,}3\times10^7\ \mathrm s$:

$$A=\frac{N_0}{\tau}\,e^{-1}=\frac{2{,}0\times10^{20}}{6{,}3\times10^7\ \mathrm s}\,(0{,}368)$$

$$A\approx1{,}17\times10^{12}\ \mathrm{s^{-1}}$$

**Longitud de onda.** Cada decaimiento emite 6 fotones de energía $hc/\lambda$, así que $P=6A\,hc/\lambda$:

$$\lambda=\frac{6A\,hc}{P}=\frac{6(1{,}17\times10^{12})(1{,}99\times10^{-25})}{2{,}0}\ \mathrm m$$

$$\lambda\approx7{,}0\times10^{-13}\ \mathrm m=0{,}70\ \mathrm{pm}$$

**Comprobación.** Cada fotón tiene $1240\ \mathrm{eV\,nm}/\lambda\approx1{,}8\ \mathrm{MeV}$, una energía típica de los rayos gamma nucleares.

**Error común.** Tomar la "vida media" como el tiempo en que la muestra se reduce a la mitad. Aquí es el tiempo promedio $\tau$, y al cabo de él queda la fracción $1/e$, no $1/2$.
