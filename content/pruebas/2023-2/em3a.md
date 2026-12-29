---
title: Descarga de un capacitor hasta un cuarto de su energía
topics: [circuitos]
paper: true
---
# pt
Um capacitor de capacitância $C$ está totalmente carregado com uma carga $Q_0$ e com uma energia total armazenada igual a $U_0$. No instante $t=0$ o capacitor começa a descarregar através de um resistor de resistência $R$. Em termos da constante de tempo $\tau=RC$, em qual instante $t'$ o capacitor terá um quarto de sua energia inicial $U_0$?

- [x] $t'=\dfrac{\ln(4)}{2}\tau$
- [ ] $t'=\dfrac{\ln(2)}{4}\tau$
- [ ] $t'=4\tau$
- [ ] $t'=2\tau$
- [ ] $t'=\dfrac{\tau}{4}$

# es
Un capacitor de capacitancia $C$ está totalmente cargado con una carga $Q_0$ y almacena una energía total $U_0$. En el instante $t=0$ empieza a descargarse a través de un resistor de resistencia $R$. En términos de la constante de tiempo $\tau=RC$, ¿en qué instante $t'$ tendrá el capacitor un cuarto de su energía inicial $U_0$?

# pistas
1. La carga decae como $Q=Q_0e^{-t/\tau}$. ¿Cómo depende la energía de la carga?
2. La energía va con el cuadrado de la carga, así que decae más rápido que ella.
3. Iguala $e^{-2t'/\tau}$ con la fracción de energía que queda y toma logaritmos.

# errores

1. Intercambia el 2 y el 4. En ese instante todavía queda cerca del $71\,\%$ de la energía.
2. Pone el 4 sin el logaritmo. La energía cae de forma exponencial, y en $4\tau$ queda solo el $0{,}03\,\%$.
3. En $2\tau$ queda cerca del $2\,\%$ de la energía, mucho menos que un cuarto.
4. Supone que el tiempo es proporcional a la fracción de energía que queda. En $\tau/4$ todavía queda cerca del $61\,\%$.

# solución
Primero hallamos cómo decae la carga $Q(t)$ y con ella la energía $U(t)$.

**La carga.** Por la ley de mallas de Kirchhoff, el voltaje del capacitor es igual al del resistor:

$$\frac QC=RI$$

La corriente $I$ sale del capacitor, así que es lo que la carga pierde por segundo, $I=-\dfrac{\dd Q}{\dd t}$. Entonces

$$\frac{\dd Q}{\dd t}=-\frac{Q}{RC}=-\frac Q\tau$$

Separamos las variables e integramos desde $t=0$, cuando la carga es $Q_0$:

$$\int_{Q_0}^{Q}\frac{\dd Q'}{Q'}=-\frac1\tau\int_0^t\dd t''$$

$$\ln\frac{Q}{Q_0}=-\frac t\tau$$

$$Q(t)=Q_0\,e^{-t/\tau}$$

**La energía.** Un capacitor con carga $Q$ almacena $U=Q^2/2C$. Al inicio es $U_0=Q_0^2/2C$. En el instante $t$,

$$U(t)=\frac{\left(Q_0\,e^{-t/\tau}\right)^2}{2C}=\frac{Q_0^2}{2C}\,e^{-2t/\tau}=U_0\,e^{-2t/\tau}$$

**El instante $t'$.** Pedimos $U(t')=U_0/4$:

$$U_0\,e^{-2t'/\tau}=\frac{U_0}4$$

$$e^{-2t'/\tau}=\frac14$$

Tomamos el logaritmo de los dos lados, con $\ln\frac14=-\ln4$:

$$-\frac{2t'}{\tau}=-\ln4$$

$$t'=\frac{\ln(4)}{2}\,\tau$$

**Comprobación.** Un cuarto de la energía corresponde a la mitad de la carga. La carga cae a la mitad en $\tau\ln2$, y $\frac12\ln4=\ln2\approx0{,}69$.

**Error común.** Usar $e^{-t/\tau}$ para la energía. Ese es el decaimiento de la carga, y con él saldría el doble de tiempo.
