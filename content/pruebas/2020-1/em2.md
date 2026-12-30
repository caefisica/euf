---
title: "Descarga de un capacitor: carga y energía"
topics: [circuitos]
paper: false
---
# pt
Considere um capacitor de capacitância $C$ totalmente carregado com uma carga $Q_0$. A energia total armazenada no capacitor é $U_0$. Num determinado instante o capacitor começa a descarregar através de um resistor de resistência $R$. Em termos da constante de tempo $\tau=RC$, em quais instantes $t_Q$ e $t_U$ o capacitor terá, respectivamente, um terço de sua carga $Q_0$ e um terço de sua energia $U_0$?

- [x] $t_Q=\ln(3)\tau$ e $t_U=\dfrac{\ln(3)}{2}\tau$.
- [ ] $t_Q=3\tau$ e $t_U=\dfrac{\ln(3)}{2}\tau$.
- [ ] $t_Q=e^\tau$ e $t_U=3\tau$.
- [ ] $t_Q=\ln(3)\tau$ e $t_U=\ln(3)\tau$.
- [ ] $t_Q=e^\tau$ e $t_U=\ln(3)\tau$.

# es
Un capacitor de capacitancia $C$ está totalmente cargado con una carga $Q_0$. La energía total almacenada en el capacitor es $U_0$. En cierto instante el capacitor empieza a descargarse a través de un resistor de resistencia $R$. En términos de la constante de tiempo $\tau=RC$, ¿en qué instantes $t_Q$ y $t_U$ tendrá el capacitor, respectivamente, un tercio de su carga $Q_0$ y un tercio de su energía $U_0$?

- [x] $t_Q=\ln(3)\tau$ y $t_U=\dfrac{\ln(3)}{2}\tau$.
- [ ] $t_Q=3\tau$ y $t_U=\dfrac{\ln(3)}{2}\tau$.
- [ ] $t_Q=e^\tau$ y $t_U=3\tau$.
- [ ] $t_Q=\ln(3)\tau$ y $t_U=\ln(3)\tau$.
- [ ] $t_Q=e^\tau$ y $t_U=\ln(3)\tau$.

# pistas
1. En la descarga, la carga cae exponencialmente con constante de tiempo $\tau$.
2. La energía es proporcional al cuadrado de la carga. ¿Cae más rápido o más lento que ella?
3. Iguala cada exponencial a $1/3$ y toma logaritmos: $\ln(1/3)=-\ln3$.

# errores

1. $t_U$ es correcto, pero $t_Q$ olvida el logaritmo. De $e^{-t/\tau}=\frac13$ sale $t=\ln(3)\,\tau$. En $3\tau$ solo queda un $5\%$ de la carga.
2. $e^\tau$ no puede ser un tiempo: un exponente no lleva unidades. Y $3\tau$ olvida el logaritmo.
3. $t_Q$ es correcto, pero la energía depende de $Q^2$ y cae al doble de ritmo. $t_U$ es la mitad.
4. $e^\tau$ no puede ser un tiempo: un exponente no lleva unidades. Y $\ln(3)\,\tau$ es el tiempo de la carga, no el de la energía.

# solución
**Paso 1: la carga durante la descarga.** La ley de mallas dice que el voltaje del capacitor es igual al de la resistencia: $Q/C=RI$. La corriente sale de la carga que pierde el capacitor, $I=-\dd Q/\dd t$:

$$\frac{\dd Q}{\dd t}=-\frac{Q}{RC}=-\frac Q\tau$$

La función cuya derivada es ella misma multiplicada por $-1/\tau$ es la exponencial. Con $Q(0)=Q_0$,

$$Q(t)=Q_0e^{-t/\tau}$$

**Paso 2: un tercio de la carga.** Igualamos $Q(t_Q)=Q_0/3$:

$$e^{-t_Q/\tau}=\frac13\quad\Rightarrow\quad\frac{t_Q}{\tau}=\ln3$$

$$t_Q=\ln(3)\,\tau$$

**Paso 3: la energía.** La energía del capacitor es $U=Q^2/(2C)$. Al elevar la carga al cuadrado, el exponente se duplica:

$$U(t)=\frac{Q_0^2}{2C}\,e^{-2t/\tau}=U_0e^{-2t/\tau}$$

**Paso 4: un tercio de la energía.** Igualamos $U(t_U)=U_0/3$:

$$e^{-2t_U/\tau}=\frac13\quad\Rightarrow\quad\frac{2t_U}{\tau}=\ln3$$

$$t_U=\frac{\ln(3)}{2}\,\tau$$

**Comprobación.** En $t_U$ la carga es $Q_0e^{-\ln(3)/2}=Q_0/\sqrt3\approx0{,}58\,Q_0$, y su cuadrado es un tercio de $Q_0^2$. La carga todavía es mayor que $Q_0/3$, así que $t_U<t_Q$, como salió.

**Error común.** Dar el mismo tiempo a los dos. La energía depende de $Q^2$ y se pierde al doble de ritmo. Además, $e^\tau$ no puede ser un tiempo: el exponente tiene que ser un número puro.
