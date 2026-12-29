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

# errores

1. Usa $\alpha T$ como pérdida de calor. La casa pierde según la diferencia con el ambiente, $\alpha(T-T_0)$.
2. Usa $\alpha T_0$ como pérdida de calor. No depende de $T$, y mantener la casa más caliente tiene que exigir más.
3. Invierte el cociente: es trabajo entre calor. El enunciado define $\eta$ como calor entregado entre trabajo.
4. Invierte el cociente y además usa $\alpha T$ como pérdida de calor, en vez de $\alpha(T-T_0)$.

# solución
La casa mantiene su temperatura cuando el calor que entra por segundo es igual al que sale por segundo.

**Calor que sale.** El enunciado da la tasa de pérdida, $\alpha(T-T_0)$.

**Calor que entra.** Todo viene de la bomba. Si $\dd Q/\dd t$ es el calor que entrega por segundo, el equilibrio exige

$$\frac{\dd Q}{\dd t}=\alpha(T-T_0)$$

**Coeficiente de desempeño.** Es el calor $Q$ entregado entre el trabajo $W$ consumido en cada ciclo. La bomba repite el ciclo sin parar, así que el mismo cociente vale por unidad de tiempo. El trabajo consumido por segundo es $\dd W/\dd t=\lambda$:

$$\eta=\frac{\dd Q/\dd t}{\dd W/\dd t}=\frac{\alpha(T-T_0)}{\lambda}$$

**Comprobación.** $\alpha(T-T_0)$ y $\lambda$ son potencias, así que $\eta$ no tiene unidades. Una casa más caliente pierde más calor y pide un $\eta$ mayor.

**Error común.** El cociente invertido, $\lambda/[\alpha(T-T_0)]$, es trabajo entre calor. El enunciado define $\eta$ al revés.
