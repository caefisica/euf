---
title: Tensión del capacitor igual a la del resistor
topics: [circuitos]
paper: false
---
# pt
Em um circuito RC, temos uma fonte com força eletromotriz $\mathcal E$, um resistor de resistência $R$ e um capacitor de capacitância $C$. No instante $t=0$, o circuito é fechado, fazendo com que o capacitor inicialmente descarregado comece a se carregar de acordo com a equação $q(t)=C\mathcal E\left(1-e^{-\frac{t}{RC}}\right)$. Em que instante de tempo a diferença de potencial entre os terminais do capacitor é igual à diferença de potencial entre os terminais do resistor?

- [x] $t=\ln(2)\,RC$
- [ ] $t=\ln\left(\dfrac{1}{2}\right)RC$
- [ ] $t=\ln\left(\dfrac{2}{3}\right)RC$
- [ ] $t=RC$
- [ ] $t=\ln\left(\dfrac{1}{4}\right)RC$

# es
En un circuito RC hay una fuente con fuerza electromotriz $\mathcal E$, un resistor de resistencia $R$ y un capacitor de capacitancia $C$. En el instante $t=0$ se cierra el circuito, y el capacitor, descargado al inicio, empieza a cargarse según la ecuación $q(t)=C\mathcal E\left(1-e^{-\frac{t}{RC}}\right)$. ¿En qué instante la diferencia de potencial entre los terminales del capacitor es igual a la diferencia de potencial entre los terminales del resistor?

# pistas
1. La tensión del capacitor es $V_C=q/C$.
2. En todo instante, las tensiones del capacitor y del resistor suman $\mathcal E$.
3. Si las dos son iguales y suman $\mathcal E$, ¿qué fracción de $\mathcal E$ tiene cada una?

# solución
Las dos tensiones suman $\mathcal E$. Si son iguales, cada una vale $\mathcal E/2$. Con $V_C=q/C$:

$$1-e^{-t/RC}=\frac12\quad\Rightarrow\quad e^{-t/RC}=\frac12$$

$$t=\ln(2)\,RC$$

**Comprobación.** $\ln2\approx0{,}69$, así que $t$ es algo menor que $RC$. En $t=RC$ el capacitor ya tiene el 63 % de $\mathcal E$, más de la mitad.

**Error común.** Perder el signo del exponente y escribir $\ln(1/2)$. Ese logaritmo es negativo, y daría un tiempo anterior al cierre del circuito.
