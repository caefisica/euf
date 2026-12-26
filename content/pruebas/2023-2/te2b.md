---
title: Desempeño que necesita una bomba de calor
topics: [ciclos]
paper: false
---
# pt
Uma casa está a uma temperatura absoluta de equilíbrio $T$, sendo aquecida por meio de uma bomba de calor que retira calor de um rio que se encontra à temperatura absoluta $T_0$, consumindo uma potência constante $\dd W/\dd t=\lambda$. O coeficiente de desempenho $\eta$ de uma bomba de calor é a razão entre o calor que a bomba fornece e o trabalho necessário para operá-la, ambos ao longo de um ciclo de operação. A casa perde calor para o ambiente externo a uma taxa dada por $\alpha(T-T_0)$, onde $\alpha$ é uma constante. Para que a casa mantenha a temperatura de equilíbrio $T$, o coeficiente de desempenho $\eta$ da bomba deve ser:

- [x] $\eta=\dfrac{\alpha(T-T_0)}{\lambda}$
- [ ] $\eta=\dfrac{\alpha T}{\lambda}$
- [ ] $\eta=\dfrac{\alpha T_0}{\lambda}$
- [ ] $\eta=\dfrac{\lambda}{\alpha(T-T_0)}$
- [ ] $\eta=\dfrac{\lambda}{\alpha T}$

# es
Una casa está a una temperatura absoluta de equilibrio $T$. La calienta una bomba de calor que extrae calor de un río a temperatura absoluta $T_0$ y consume una potencia constante $\dd W/\dd t=\lambda$. El coeficiente de desempeño $\eta$ de una bomba de calor es la razón entre el calor que la bomba entrega y el trabajo necesario para operarla, ambos a lo largo de un ciclo. La casa pierde calor hacia el ambiente externo a una tasa $\alpha(T-T_0)$, donde $\alpha$ es una constante. Para que la casa mantenga la temperatura de equilibrio $T$, el coeficiente de desempeño $\eta$ de la bomba debe ser:

# pistas
1. Para que $T$ no cambie, la bomba debe reponer cada segundo el calor que la casa pierde.
2. $\eta$ es calor entregado entre trabajo consumido. También vale como cociente de potencias.

# solución
La casa mantiene su temperatura si la bomba entrega calor al mismo ritmo al que se pierde:

$$\frac{\dd Q}{\dd t}=\alpha(T-T_0)$$

El coeficiente de desempeño es el calor entregado entre el trabajo consumido. Por unidad de tiempo:

$$\eta=\frac{\dd Q/\dd t}{\dd W/\dd t}=\frac{\alpha(T-T_0)}{\lambda}$$

**Comprobación.** $\alpha(T-T_0)$ y $\lambda$ son potencias, así que $\eta$ no tiene unidades. Una casa más caliente pierde más calor y pide un $\eta$ mayor.

**Error común.** El cociente invertido, $\lambda/[\alpha(T-T_0)]$, es trabajo entre calor. El enunciado define $\eta$ al revés.
