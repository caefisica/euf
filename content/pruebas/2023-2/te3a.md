---
title: Un kilo de agua y un reservorio a 100 °C
topics: [entropia]
paper: true
---
# pt
Uma quantidade de água com massa de $1{,}0\ \mathrm{kg}$ a $0\,^\circ\mathrm C$ é aquecida até $100\,^\circ\mathrm C$ ao ser posta em contato com um reservatório térmico a $100\,^\circ\mathrm C$ em um processo irreversível. Considere que o calor específico da água é $c=4\ \mathrm{J/g}$, que $\ln\left(\frac{373}{273}\right)\approx\frac{3}{10}$ e que $\frac{100}{373}\approx\frac14$. Quais são as variações de entropia da água, do reservatório e do universo no processo, respectivamente, em unidades de $\mathrm{J/K}$? Dica: considere um processo reversível com os mesmos estados inicial e final para calcular as variações de entropia.

- [x] $1200,\ -1000,\ 200$
- [ ] $1000,\ -1000,\ 0$
- [ ] $1200,\ -1000,\ 0$
- [ ] $1200,\ -1000,\ -2200$
- [ ] $1200,\ 0,\ 0$

# es
Una cantidad de agua de masa $1{,}0\ \mathrm{kg}$ a $0\,^\circ\mathrm C$ se calienta hasta $100\,^\circ\mathrm C$ al ponerla en contacto con un reservorio térmico a $100\,^\circ\mathrm C$, en un proceso irreversible. Considera que el calor específico del agua es $c=4\ \mathrm{J/g}$, que $\ln\left(\frac{373}{273}\right)\approx\frac{3}{10}$ y que $\frac{100}{373}\approx\frac14$. ¿Cuáles son las variaciones de entropía del agua, del reservorio y del universo en el proceso, respectivamente, en unidades de $\mathrm{J/K}$? Pista: considera un proceso reversible con los mismos estados inicial y final para calcular las variaciones de entropía.

# pistas
1. La entropía es función de estado. Para cada cuerpo, usa $\dd S=\dfrac{\dd Q}{T}$ en un proceso reversible que una sus estados inicial y final.
2. La temperatura del agua cambia, así que hay que integrar. La del reservorio no cambia.
3. El calor que gana el agua es el que pierde el reservorio.

# solución
El calor específico es por gramo y por kelvin, y la masa es $1000\ \mathrm g$. La capacidad térmica del agua es $mc=1000\cdot4=4000\ \mathrm{J/K}$.

**Agua.** Su temperatura sube de 273 K a 373 K:

$$\Delta S_a=\int_{273}^{373}\frac{mc\,\dd T}{T}=mc\ln\frac{373}{273}$$

$$\Delta S_a\approx4000\cdot\frac{3}{10}=1200\ \mathrm{J/K}$$

**Reservorio.** Cede el calor $Q=mc\cdot100\ \mathrm K$ a temperatura constante de 373 K:

$$\Delta S_r=-\frac{mc\cdot100}{373}\approx-4000\cdot\frac14=-1000\ \mathrm{J/K}$$

**Universo.** Es la suma:

$$\Delta S_u=1200-1000=200\ \mathrm{J/K}$$

**Comprobación.** El proceso es irreversible, así que la entropía del universo tiene que aumentar. Eso ya descarta las opciones en que esa variación es nula o negativa.

**Error común.** Decir que $\Delta S_u=0$ porque se calculó con un proceso reversible. Ese proceso sirve para hallar la entropía de cada cuerpo. En el proceso real, el agua y el reservorio intercambian calor a temperaturas distintas y se crea entropía.

**Un detalle del enunciado.** El calor específico está impreso como $4\ \mathrm{J/g}$. Falta el kelvin: debe ser $4\ \mathrm{J/(g\,K)}$.
