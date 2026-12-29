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

# errores

1. Es el instante en que queda la mitad de la carga, no un tercio.
2. Es el instante en que la energía llega a un tercio. La energía va como $Q^2$ y cae más rápido que la carga.
3. Al sustituir, queda $Q=Q_0\,2^{-1/3}\approx0{,}79\,Q_0$. Es demasiado pronto.
4. Al sustituir, queda $Q=Q_0/27$. Es demasiado tarde.

# solución
Primero hallamos cómo decae la carga $Q(t)$ y después el instante en que vale $Q_0/3$.

**La ecuación.** Por la ley de mallas, la tensión del capacitor es la misma que la del resistor:

$$\frac QC=RI$$

La corriente $I$ sale del capacitor, así que es la carga que este pierde por segundo, $I=-\dd Q/\dd t$:

$$\frac{\dd Q}{\dd t}=-\frac{Q}{RC}$$

**La solución.** Separamos las variables e integramos desde $t=0$, cuando la carga es $Q_0$:

$$\int_{Q_0}^{Q}\frac{\dd Q'}{Q'}=-\frac{1}{RC}\int_0^t\dd t'$$

$$\ln\frac{Q}{Q_0}=-\frac{t}{RC}\quad\Rightarrow\quad Q(t)=Q_0\,e^{-t/RC}$$

**El instante.** Pedimos $Q=Q_0/3$:

$$e^{-t/RC}=\frac13$$

Tomamos el logaritmo de los dos lados, con $\ln\frac13=-\ln3$:

$$-\frac{t}{RC}=-\ln3\quad\Rightarrow\quad t=RC\ln3$$

**Comprobación.** $\ln3\approx1{,}10$, y en un tiempo $RC$ queda $1/e\approx0{,}37$ de la carga. Un tercio es un poco menos que $0{,}37$, así que se alcanza un poco después de $RC$.

**Error común.** Confundir la carga con la energía. La energía va como $Q^2$ y llega a un tercio de su valor inicial en $\frac12RC\ln3$, antes que la carga.
