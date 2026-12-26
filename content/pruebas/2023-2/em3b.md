---
title: Descarga de un capacitor hasta un tercio de su energía
topics: [circuitos]
paper: true
---
# pt
Um capacitor de capacitância $C$ está totalmente carregado com uma carga $Q_0$ e com uma energia total armazenada igual a $U_0$. No instante $t=0$ o capacitor começa a descarregar através de um resistor de resistência $R$. Em termos da constante de tempo $\tau=RC$, em qual instante $t'$ o capacitor terá um terço de sua energia inicial $U_0$?

- [x] $t'=\dfrac{\ln(3)}{2}\tau$
- [ ] $t'=\dfrac{\ln(2)}{3}\tau$
- [ ] $t'=3\tau$
- [ ] $t'=2\tau$
- [ ] $t'=\dfrac{\tau}{3}$

# es
Un capacitor de capacitancia $C$ está totalmente cargado con una carga $Q_0$ y almacena una energía total $U_0$. En el instante $t=0$ empieza a descargarse a través de un resistor de resistencia $R$. En términos de la constante de tiempo $\tau=RC$, ¿en qué instante $t'$ tendrá el capacitor un tercio de su energía inicial $U_0$?

# pistas
1. La carga decae como $Q=Q_0e^{-t/\tau}$. ¿Cómo depende la energía de la carga?
2. La energía va con el cuadrado de la carga, así que decae más rápido que ella.
3. Iguala $e^{-2t'/\tau}$ con la fracción de energía que queda y toma logaritmos.

# solución
Al descargarse, la carga es $Q(t)=Q_0e^{-t/\tau}$. La energía del capacitor es

$$U(t)=\frac{Q^2}{2C}=\frac{Q_0^2}{2C}\,e^{-2t/\tau}=U_0\,e^{-2t/\tau}$$

Pedimos $U(t')=U_0/3$:

$$e^{-2t'/\tau}=\frac13\quad\Rightarrow\quad\frac{2t'}{\tau}=\ln3$$

$$t'=\frac{\ln(3)}{2}\,\tau$$

**Comprobación.** $\frac12\ln3\approx0{,}55$. En ese instante la carga es $Q_0e^{-0{,}55}\approx0{,}58\,Q_0$, y $0{,}58^2\approx\frac13$.

**Error común.** Usar $e^{-t/\tau}$ para la energía. Ese es el decaimiento de la carga, y con él saldría el doble de tiempo.
