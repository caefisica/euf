---
title: Luz que arranca electrones veloces del tungsteno
topics: [cuantos]
paper: true
---
# pt
Determine o comprimento de onda da luz incidente sobre um alvo de tungstênio que liberará elétrons com velocidade máxima de $1{,}4\times10^{6}\ \mathrm{m/s}$. A função trabalho do tungstênio vale $4{,}5\ \mathrm{eV}$.

O valor que mais se aproxima é:

- [x] $10^{-7}\ \mathrm m$
- [ ] $10^{-9}\ \mathrm m$
- [ ] $10^{-11}\ \mathrm m$
- [ ] $10^{-5}\ \mathrm m$
- [ ] $10^{-3}\ \mathrm m$

# es
Determina la longitud de onda de la luz que, al incidir sobre un blanco de tungsteno, libera electrones con una velocidad máxima de $1{,}4\times10^{6}\ \mathrm{m/s}$. La función trabajo del tungsteno es $4{,}5\ \mathrm{eV}$.

El valor más cercano es:

# pistas
1. La energía del fotón se reparte entre arrancar el electrón y darle energía cinética.
2. Calcula $K_{\max}=\frac12mv^2$ en eV. Atajo: $K=\frac12mc^2\,(v/c)^2$, con $mc^2=511\ \mathrm{keV}$.
3. Con la energía total del fotón, usa $\lambda=hc/E$ y $hc\approx1240\ \mathrm{eV\,nm}$.

# errores

1. Un fotón de $1\un{nm}$ lleva unos $1240\un{eV}$. Bastan $10{,}1\un{eV}$: $4{,}5$ para arrancar el electrón y $5{,}6$ de energía cinética.
2. Un fotón de $0{,}01\un{nm}$ lleva unos $124\un{keV}$, unas diez mil veces los $10{,}1\un{eV}$ necesarios.
3. Un fotón de $10\un{\mu m}$ lleva $0{,}12\un{eV}$, menos que la función trabajo. No arrancaría ningún electrón.
4. Un fotón de $1\un{mm}$ lleva cerca de $0{,}001\un{eV}$, muy por debajo de la función trabajo. No arrancaría ningún electrón.

# solución
**La energía cinética.** La velocidad es mucho menor que $c$, así que vale $K=\frac12mv^2$, con $m=9{,}1\times10^{-31}\ \mathrm{kg}$:

$$K_{\max}=\frac12(9{,}1\times10^{-31})(1{,}4\times10^{6})^2\ \mathrm J$$

$$K_{\max}\approx8{,}9\times10^{-19}\ \mathrm J$$

Se pasa a electronvoltios, con $1\ \mathrm{eV}=1{,}6\times10^{-19}\ \mathrm J$:

$$K_{\max}\approx\frac{8{,}9\times10^{-19}}{1{,}6\times10^{-19}}\ \mathrm{eV}\approx5{,}6\ \mathrm{eV}$$

**El fotón.** En el efecto fotoeléctrico el fotón paga la función trabajo $W$ y la energía cinética del electrón más rápido:

$$E=W+K_{\max}=4{,}5+5{,}6\approx10{,}1\ \mathrm{eV}$$

**La longitud de onda.** Con $hc=1240\ \mathrm{eV\,nm}$:

$$\lambda=\frac{hc}E=\frac{1240\ \mathrm{eV\,nm}}{10{,}1\ \mathrm{eV}}\approx123\ \mathrm{nm}$$

$$\lambda\approx1{,}2\times10^{-7}\ \mathrm m\sim10^{-7}\ \mathrm m$$

**Comprobación.** La longitud de onda umbral del tungsteno es $\frac{1240}{4{,}5}\approx276\ \mathrm{nm}$. Para dar además energía cinética, la luz debe tener una longitud de onda menor, y así es.

**Error común.** Olvidar la función trabajo. Sale $\frac{1240}{5{,}6}\approx220\ \mathrm{nm}$, del mismo orden de magnitud. Aquí no cambia la opción, pero el razonamiento es incorrecto.
