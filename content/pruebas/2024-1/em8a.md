---
title: Tensión del capacitor igual a la mitad de la del resistor
topics: [circuitos]
paper: true
---
# pt
Em um circuito RC, temos uma fonte com força eletromotriz $\mathcal E$, um resistor de resistência $R$ e um capacitor de capacitância $C$. No instante $t=0$, o circuito é fechado, fazendo com que o capacitor inicialmente descarregado comece a se carregar de acordo com a equação $q(t)=C\mathcal E\left(1-e^{-\frac{t}{RC}}\right)$. Em que instante de tempo a diferença de potencial entre os terminais do capacitor é igual à metade da diferença de potencial entre os terminais do resistor?

- [x] $t=\ln\left(\dfrac{3}{2}\right)RC$
- [ ] $t=\ln\left(\dfrac{1}{2}\right)RC$
- [ ] $t=\ln\left(\dfrac{2}{3}\right)RC$
- [ ] $t=\ln(2)\,RC$
- [ ] $t=\ln\left(\dfrac{1}{4}\right)RC$

# es
En un circuito RC hay una fuente con fuerza electromotriz $\mathcal E$, un resistor de resistencia $R$ y un capacitor de capacitancia $C$. En el instante $t=0$ se cierra el circuito, y el capacitor, descargado al inicio, empieza a cargarse según la ecuación $q(t)=C\mathcal E\left(1-e^{-\frac{t}{RC}}\right)$. ¿En qué instante la diferencia de potencial entre los terminales del capacitor es igual a la mitad de la diferencia de potencial entre los terminales del resistor?

# pistas
1. La tensión del capacitor es $V_C=q/C$.
2. En todo instante, las tensiones del capacitor y del resistor suman $\mathcal E$.
3. Si $V_C=V_R/2$ y las dos suman $\mathcal E$, ¿qué fracción de $\mathcal E$ tiene el capacitor?

# errores

1. El logaritmo es negativo, y daría un tiempo anterior al cierre del circuito. Sin el signo, $\ln2$ es cuando las dos tensiones son iguales.
2. Pierde el signo del exponente. El logaritmo es negativo, y daría un tiempo anterior al cierre del circuito.
3. En ese instante, las dos tensiones son iguales: cada una vale $\mathcal E/2$.
4. El logaritmo es negativo, y daría un tiempo anterior al cierre del circuito. Sin el signo, $\ln4$ es cuando $V_C=3V_R$.

# solución
Primero hallamos cuánto vale la tensión del capacitor en ese instante, y después el tiempo que tarda en llegar a ese valor.

**Las tensiones.** El capacitor y el resistor están en serie con la fuente, así que por la ley de mallas $V_C+V_R=\mathcal E$. La condición $V_C=\frac12V_R$ equivale a $V_R=2V_C$:

$$V_C+2V_C=\mathcal E\quad\Rightarrow\quad V_C=\frac{\mathcal E}{3}$$

**La tensión en función del tiempo.** Con la carga del enunciado,

$$V_C(t)=\frac{q(t)}{C}=\mathcal E\left(1-e^{-t/RC}\right)$$

**El instante.** Igualamos a $\mathcal E/3$, y $\mathcal E$ se cancela:

$$1-e^{-t/RC}=\frac13\quad\Rightarrow\quad e^{-t/RC}=\frac23$$

Tomamos el logaritmo de los dos lados, con $\ln\frac23=-\ln\frac32$:

$$-\frac{t}{RC}=-\ln\left(\frac32\right)$$

$$t=\ln\left(\frac32\right)RC$$

**Comprobación.** $\ln(3/2)\approx0{,}41$. En ese instante $V_R=\mathcal Ee^{-0{,}41}\approx0{,}67\,\mathcal E$ y $V_C\approx0{,}33\,\mathcal E$, la mitad.

**Error común.** Perder el signo del exponente y escribir $\ln(2/3)$. Ese logaritmo es negativo, y daría un tiempo anterior al cierre del circuito. Otro error es usar $V_C=\mathcal E/2$, que da $\ln(2)$: ahí las dos tensiones son iguales.
