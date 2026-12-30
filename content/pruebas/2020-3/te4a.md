---
title: Entropía de un reservorio y del universo
topics: [entropia]
paper: true
---
# en
A small thermodynamical system, initially at the temperature $T_S$, is put in thermal contact with a thermal reservoir at the temperature $T_R$, allowing for heat transfer between them. After a certain time, the "universe", formed by the small thermodynamical system plus the thermal reservoir, reaches thermal equilibrium at the temperature $T_R$. In units of $T_R$, from which initial temperature of the small thermodynamical system $T_S$ will the thermal reservoir entropy variation in the process be larger than the entropy variation of the universe during this very same process?

- [x] $T_R$
- [ ] $T_R/10$
- [ ] $T_R/2$
- [ ] $2T_R$
- [ ] $10T_R$

# es
Un sistema termodinámico pequeño, inicialmente a la temperatura $T_S$, se pone en contacto térmico con un reservorio a la temperatura $T_R$, de modo que pueden intercambiar calor. Después de cierto tiempo, el "universo", formado por el sistema pequeño y el reservorio, alcanza el equilibrio térmico a la temperatura $T_R$. En unidades de $T_R$, ¿a partir de qué temperatura inicial $T_S$ del sistema pequeño la variación de entropía del reservorio es mayor que la del universo en ese mismo proceso?

# pistas
1. La variación del universo es la suma de la del sistema y la del reservorio.
2. ¿Qué signo tiene que tener la variación de entropía del sistema?
3. ¿Cuándo pierde entropía el sistema: al calentarse o al enfriarse?

# errores
1. Con $T_S$ entre $T_R/10$ y $T_R$, el sistema se calienta y gana entropía. El universo gana entonces más que el reservorio.
2. Con $T_S$ entre $T_R/2$ y $T_R$, el sistema se calienta y gana entropía. El universo gana entonces más que el reservorio.
3. Ahí ya se cumple, pero no es el límite. Basta con que $T_S$ sea un poco mayor que $T_R$.
4. Ahí ya se cumple, pero no es el límite. Se cumple para todo $T_S>T_R$.

# solución
Escribimos la variación del universo como la suma de las dos y comparamos.

**Condición.**

$$\Delta S_U=\Delta S_S+\Delta S_R$$

$$\Delta S_R>\Delta S_U\quad\Leftrightarrow\quad\Delta S_S<0$$

La pregunta es cuándo pierde entropía el sistema pequeño.

**Entropía del sistema.** Pasa de $T_S$ a $T_R$ con capacidad térmica $C>0$:

$$\Delta S_S=\int_{T_S}^{T_R}\frac{C\,\dd T}{T}=C\ln\frac{T_R}{T_S}$$

Es negativa si $T_S>T_R$, es decir, si el sistema se enfría. El límite es $T_S=T_R$.

**Comprobación.** Con $T_S=2T_R$ y $C$ constante, $\Delta S_R=C(2T_R-T_R)/T_R=C$ y $\Delta S_S=-C\ln2$. El universo gana $0{,}31\,C$, menos que el reservorio y más que cero, como pide la segunda ley.
