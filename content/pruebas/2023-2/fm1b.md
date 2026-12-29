---
title: Energía de un fonón con 200 cm⁻¹
topics: [cuantos, moleculas]
paper: true
---
# pt
A espectroscopia Raman baseia-se no espalhamento de fótons por vibrações (fônons) da rede cristalina. A energia dos fônons é obtida através da medida da diferença entre as energias dos fótons incidente e espalhados. Na prática, esta diferença é aferida em termos da diferença entre os inversos dos comprimentos de onda $\Delta\left(\frac1\lambda\right)$, em unidades de $\mathrm{cm^{-1}}$.

Se um determinado processo de espalhamento é detectado com $\Delta\left(\frac1\lambda\right)=200\ \mathrm{cm^{-1}}$, a energia do fônon associado é, aproximadamente

- [x] 25 meV.
- [ ] 25 eV.
- [ ] 6,2 eV.
- [ ] 6,2 meV.
- [ ] 161 meV.

# es
La espectroscopía Raman se basa en la dispersión de fotones por las vibraciones (fonones) de la red cristalina. La energía de los fonones se obtiene al medir la diferencia entre las energías de los fotones incidente y dispersado. En la práctica, esta diferencia se expresa con la diferencia entre los inversos de las longitudes de onda, $\Delta\left(\frac1\lambda\right)$, en unidades de $\mathrm{cm^{-1}}$.

Si un proceso de dispersión se detecta con $\Delta\left(\frac1\lambda\right)=200\ \mathrm{cm^{-1}}$, la energía del fonón asociado es, aproximadamente,

- [x] 25 meV.
- [ ] 25 eV.
- [ ] 6,2 eV.
- [ ] 6,2 meV.
- [ ] 161 meV.

# pistas
1. El fonón se lleva la energía que pierde el fotón.
2. La energía de un fotón es $E=\dfrac{hc}{\lambda}$. ¿Cómo queda $\Delta E$ en función de $\Delta\left(\frac1\lambda\right)$?
3. Usa $hc\approx1240\ \mathrm{eV\,nm}$ y pasa los nanómetros a centímetros: $1\ \mathrm{nm}=10^{-7}\ \mathrm{cm}$.

# errores

1. Tiene las cifras correctas, pero es 1000 veces mayor. El producto da $24{,}8\times10^{-3}\un{eV}$, es decir, milielectronvoltios.
2. Toma 200 como una longitud de onda en nanómetros: $1240/200\approx6{,}2\un{eV}$. El dato es un inverso de longitud.
3. Toma 200 como una longitud de onda en nanómetros, $1240/200\approx6{,}2$, y además pone milielectronvoltios en vez de electronvoltios.
4. Invierte la conversión. Un electronvoltio equivale a $8065\ \mathrm{cm^{-1}}$, y hay que dividir 200 entre ese número, no multiplicar.

# solución
La energía se conserva: lo que el fotón pierde al dispersarse se lo lleva la vibración de la red.

**La energía del fonón.** Un fotón de longitud de onda $\lambda$ tiene energía $hc/\lambda$. Si $\lambda_i$ es la del fotón incidente y $\lambda_d$ la del dispersado,

$$E=\frac{hc}{\lambda_i}-\frac{hc}{\lambda_d}=hc\left(\frac1{\lambda_i}-\frac1{\lambda_d}\right)$$

El paréntesis es justo el dato del problema:

$$E=hc\,\Delta\left(\frac1\lambda\right)$$

**Las unidades.** El dato está en $\mathrm{cm^{-1}}$, así que pasamos $hc$ a eV por centímetro con $1\ \mathrm{nm}=10^{-7}\ \mathrm{cm}$:

$$hc=1240\ \mathrm{eV\,nm}=1{,}24\times10^{-4}\ \mathrm{eV\,cm}$$

**Los números.**

$$E=(1{,}24\times10^{-4})(200)\ \mathrm{eV}$$

$$E\approx24{,}8\times10^{-3}\ \mathrm{eV}\approx25\ \mathrm{meV}$$

**Comprobación.** Las vibraciones de una red tienen energías de decenas de meV, parecidas a $\kB T\approx25\ \mathrm{meV}$ a temperatura ambiente. Un fonón de 25 eV rompería el cristal.

**Error común.** Tomar $200$ como una longitud de onda en nanómetros da $1240/200\approx6{,}2\ \mathrm{eV}$. El dato es un inverso de longitud, y multiplica a $hc$.
