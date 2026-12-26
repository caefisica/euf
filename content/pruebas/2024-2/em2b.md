---
title: Tiempo para que un capacitor quede con un tercio de su carga
topics: [circuitos]
paper: false
---
# pt
Num determinado instante, um capacitor de capacitância $C$, totalmente carregado com uma carga $Q_0$, começa a descarregar através de um resistor de resistência $R$. Em qual instante $t$ o capacitor terá um terço de sua carga inicial?

- [x] $t=RC\ln3$
- [ ] $t=RC\ln2$
- [ ] $t=\dfrac12RC\ln3$
- [ ] $t=\dfrac13RC\ln2$
- [ ] $t=3RC\ln3$

# es
En cierto instante, un capacitor de capacitancia $C$, totalmente cargado con una carga $Q_0$, empieza a descargarse a través de un resistor de resistencia $R$. ¿En qué instante $t$ tendrá el capacitor un tercio de su carga inicial?

# pistas
1. Escribe la ley de Kirchhoff para el circuito formado por el capacitor y el resistor.
2. La corriente es la rapidez con que baja la carga. ¿Qué función cumple que su derivada es proporcional a ella misma?
3. La carga decae como $Q=Q_0e^{-t/RC}$. Iguálala a $Q_0/3$.

# solución
La tensión del capacitor es la misma que la del resistor, $Q/C=RI$, con $I=-\dd Q/\dd t$:

$$\frac{\dd Q}{\dd t}=-\frac{Q}{RC}\quad\Rightarrow\quad Q(t)=Q_0\,e^{-t/RC}$$

Buscamos $Q=Q_0/3$:

$$e^{-t/RC}=\frac13\quad\Rightarrow\quad t=RC\ln3$$

**Comprobación.** $\ln3\approx1{,}10$, y en un tiempo $RC$ queda $1/e\approx0{,}37$ de la carga. Un tercio es un poco menos que $0{,}37$, así que se alcanza un poco después de $RC$.

**Error común.** Confundir la carga con la energía. La energía va como $Q^2$ y llega a un tercio de su valor inicial en $\frac12RC\ln3$, antes que la carga.
