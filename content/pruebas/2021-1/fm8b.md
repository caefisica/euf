---
title: Frecuencia para arrancar electrones del tungsteno
topics: [cuantos]
paper: true
---
# pt
Determine a frequência da luz incidente sobre um alvo de tungstênio que liberará elétrons com velocidade máxima de $1{,}4\times10^{5}\ \mathrm{m/s}$. A função trabalho do tungstênio vale $4{,}5\ \mathrm{eV}$.

O valor que mais se aproxima é:

- [x] $10^{15}\ \mathrm{Hz}$
- [ ] $10^{13}\ \mathrm{Hz}$
- [ ] $10^{17}\ \mathrm{Hz}$
- [ ] $10^{9}\ \mathrm{Hz}$
- [ ] $10^{11}\ \mathrm{Hz}$

# es
Determina la frecuencia de la luz que, al incidir sobre un blanco de tungsteno, libera electrones con una velocidad máxima de $1{,}4\times10^{5}\ \mathrm{m/s}$. La función trabajo del tungsteno es $4{,}5\ \mathrm{eV}$.

El valor más cercano es:

# pistas
1. La energía del fotón se reparte entre arrancar el electrón y darle energía cinética.
2. Calcula $K_{\max}=\frac12mv^2$ en eV. Atajo: $K=\frac12mc^2\,(v/c)^2$, con $mc^2=511\ \mathrm{keV}$.
3. Con la energía total del fotón, usa $f=E/h$ y $h\approx4{,}14\times10^{-15}\ \mathrm{eV\,s}$.

# errores

1. Olvida la función trabajo. Solo cuenta la energía cinética, $0{,}056\un{eV}$, y con ella no se arranca ningún electrón.
2. Un fotón de $10^{17}\un{Hz}$ lleva unos $414\un{eV}$. Bastan $4{,}56\un{eV}$.
3. Un fotón de $10^9\un{Hz}$ lleva unos $4\times10^{-6}\un{eV}$, un millón de veces menos que la función trabajo.
4. Un fotón de $10^{11}\un{Hz}$ lleva unos $4\times10^{-4}\un{eV}$, unas diez mil veces menos que la función trabajo.

# solución
**La energía cinética.** La velocidad es mucho menor que $c$, así que vale $K=\frac12mv^2$, con $m=9{,}1\times10^{-31}\ \mathrm{kg}$:

$$K_{\max}=\frac12(9{,}1\times10^{-31})(1{,}4\times10^{5})^2\ \mathrm J$$

$$K_{\max}\approx8{,}9\times10^{-21}\ \mathrm J$$

Se pasa a electronvoltios, con $1\ \mathrm{eV}=1{,}6\times10^{-19}\ \mathrm J$:

$$K_{\max}\approx\frac{8{,}9\times10^{-21}}{1{,}6\times10^{-19}}\ \mathrm{eV}\approx0{,}056\ \mathrm{eV}$$

**El fotón.** En el efecto fotoeléctrico el fotón paga la función trabajo $W$ y la energía cinética del electrón más rápido:

$$E=W+K_{\max}=4{,}5+0{,}056\approx4{,}56\ \mathrm{eV}$$

**La frecuencia.** Con $h\approx4{,}14\times10^{-15}\ \mathrm{eV\,s}$:

$$f=\frac Eh=\frac{4{,}56\ \mathrm{eV}}{4{,}14\times10^{-15}\ \mathrm{eV\,s}}$$

$$f\approx1{,}1\times10^{15}\ \mathrm{Hz}\sim10^{15}\ \mathrm{Hz}$$

**Comprobación.** La frecuencia umbral del tungsteno es $\frac{4{,}5}{4{,}14\times10^{-15}}\approx1{,}09\times10^{15}\ \mathrm{Hz}$. Estos electrones son lentos, así que la luz está apenas por encima del umbral. Es ultravioleta.

**Error común.** Olvidar la función trabajo. Con solo $0{,}056\ \mathrm{eV}$ sale $\frac{0{,}056}{4{,}14\times10^{-15}}\approx1{,}4\times10^{13}\ \mathrm{Hz}$, cerca de otra de las opciones.
