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

# errores

1. Intercambia el 2 y el 3. En ese instante todavía queda cerca del $63\,\%$ de la energía.
2. Pone el 3 sin el logaritmo. La energía cae de forma exponencial, y en $3\tau$ queda solo el $0{,}25\,\%$.
3. En $2\tau$ queda cerca del $2\,\%$ de la energía, mucho menos que un tercio.
4. Supone que el tiempo es proporcional a la fracción de energía que queda. En $\tau/3$ todavía queda cerca del $51\,\%$.

# solución
Primero se halla cómo decae la carga $Q(t)$ y con ella la energía $U(t)$.

**La carga.** Por la ley de mallas de Kirchhoff, el voltaje del capacitor es igual al del resistor:

$$\frac QC=RI$$

La corriente $I$ sale del capacitor, así que es lo que la carga pierde por segundo, $I=-\dfrac{\dd Q}{\dd t}$. Entonces

$$\frac{\dd Q}{\dd t}=-\frac{Q}{RC}=-\frac Q\tau$$

Se separan las variables y se integra desde $t=0$, cuando la carga es $Q_0$:

$$\int_{Q_0}^{Q}\frac{\dd Q'}{Q'}=-\frac1\tau\int_0^t\dd t''$$

$$\ln\frac{Q}{Q_0}=-\frac t\tau$$

$$Q(t)=Q_0\,e^{-t/\tau}$$

**La energía.** Un capacitor con carga $Q$ almacena $U=Q^2/2C$. Al inicio es $U_0=Q_0^2/2C$. En el instante $t$,

$$U(t)=\frac{\left(Q_0\,e^{-t/\tau}\right)^2}{2C}=\frac{Q_0^2}{2C}\,e^{-2t/\tau}=U_0\,e^{-2t/\tau}$$

**El instante $t'$.** Se pide $U(t')=U_0/3$:

$$U_0\,e^{-2t'/\tau}=\frac{U_0}3$$

$$e^{-2t'/\tau}=\frac13$$

Se toma el logaritmo de los dos lados, con $\ln\frac13=-\ln3$:

$$-\frac{2t'}{\tau}=-\ln3$$

$$t'=\frac{\ln(3)}{2}\,\tau$$

**Comprobación.** $\frac12\ln3\approx0{,}55$. En ese instante la carga es $Q_0e^{-0{,}55}\approx0{,}58\,Q_0$, y $0{,}58^2\approx\frac13$.

**Error común.** Usar $e^{-t/\tau}$ para la energía. Ese es el decaimiento de la carga, y con él saldría el doble de tiempo.
