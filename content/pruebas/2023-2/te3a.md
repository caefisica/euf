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

# errores

1. Divide el calor que recibe el agua entre $373\un{K}$. El agua estuvo casi todo el tiempo más fría, así que gana más entropía de la que pierde el reservorio.
2. Las dos primeras son correctas, pero su suma es $200$, no $0$. La variación solo sería nula en un proceso reversible.
3. Las dos primeras son correctas, pero al sumarlas da $200$. La entropía del universo nunca disminuye.
4. El reservorio no cambia de temperatura, pero cede calor, y por eso pierde $1000\ \mathrm{J/K}$.

# solución
La entropía es función de estado. El proceso real es irreversible, pero $\Delta S$ de cada cuerpo se puede calcular por un camino reversible con los mismos estados inicial y final, con $\dd S=\delta Q/T$.

**Capacidad térmica del agua.** El calor específico es por gramo y por kelvin, y la masa es $m=1000\ \mathrm g$:

$$mc=1000\cdot4=4000\ \mathrm{J/K}$$

**Agua.** Se la calienta poco a poco desde $T_i=273\ \mathrm K$ hasta $T_f=373\ \mathrm K$, poniéndola en contacto con cuerpos cada vez un poco más calientes. Para subir $\dd T$ recibe $\delta Q=mc\dd T$:

$$\Delta S_a=\int_{273}^{373}\frac{mc\dd T}{T}=mc\left(\ln373-\ln273\right)$$

$$\Delta S_a=mc\ln\frac{373}{273}\approx4000\cdot\frac{3}{10}=1200\ \mathrm{J/K}$$

**Reservorio.** Entrega el calor que el agua recibe:

$$Q=mc\,(T_f-T_i)=4000\cdot100=4{,}0\times10^5\ \mathrm J$$

Su temperatura no cambia, así que $T=373\ \mathrm K$ sale de la integral. El signo es negativo porque pierde calor:

$$\Delta S_r=-\frac{Q}{373}=-4000\cdot\frac{100}{373}$$

$$\Delta S_r\approx-4000\cdot\frac14=-1000\ \mathrm{J/K}$$

**Universo.** Solo cambian el agua y el reservorio, y la entropía se suma:

$$\Delta S_u=1200-1000=200\ \mathrm{J/K}$$

**Comprobación.** El proceso es irreversible, así que la entropía del universo tiene que aumentar. Eso ya descarta las opciones en que esa variación es nula o negativa.

**Error común.** Decir que $\Delta S_u=0$ porque se calculó con un proceso reversible. Ese proceso sirve para hallar la entropía de cada cuerpo. En el proceso real, el agua y el reservorio intercambian calor a temperaturas distintas y se crea entropía.

**Un detalle del enunciado.** El calor específico está impreso como $4\ \mathrm{J/g}$. Falta el kelvin: debe ser $4\ \mathrm{J/(g\,K)}$.
