---
title: Temperatura de una casa con bomba de calor
topics: [ciclos]
paper: false
---
# pt
Uma casa está a uma temperatura absoluta de equilíbrio $T$, sendo aquecida por meio de uma bomba de calor que retira calor de um rio que se encontra à temperatura absoluta $T_0$, consumindo uma potência constante $\dd W/\dd t=\lambda$. O coeficiente de desempenho $\eta$ de uma bomba de calor é a razão entre o calor que a bomba fornece e o trabalho necessário para operá-la, ambos ao longo de um ciclo de operação. A casa perde calor para o ambiente externo a uma taxa dada por $\alpha(T-T_0)$, onde $\alpha$ é uma constante. A temperatura de equilíbrio $T$ da casa é:

- [x] $T_0+\dfrac{\eta\lambda}{\alpha}$
- [ ] $T_0$
- [ ] $T_0+\dfrac{2\eta\lambda}{\alpha}$
- [ ] $T_0+\dfrac{\lambda}{\alpha}$
- [ ] $T_0+\dfrac{2\lambda}{\alpha}$

# es
Una casa está a una temperatura absoluta de equilibrio $T$. La calienta una bomba de calor que extrae calor de un río a temperatura absoluta $T_0$ y consume una potencia constante $\dd W/\dd t=\lambda$. El coeficiente de desempeño $\eta$ de una bomba de calor es la razón entre el calor que la bomba entrega y el trabajo necesario para operarla, ambos a lo largo de un ciclo. La casa pierde calor hacia el ambiente externo a una tasa $\alpha(T-T_0)$, donde $\alpha$ es una constante. La temperatura de equilibrio $T$ de la casa es:

# pistas
1. En equilibrio la temperatura no cambia: el calor que entra por segundo es igual al que sale por segundo.
2. ¿Cuánto calor por segundo entrega la bomba si consume una potencia $\lambda$ y su coeficiente es $\eta$?

# solución
Por la definición de $\eta$, la bomba entrega a la casa un calor por unidad de tiempo

$$\frac{\dd Q}{\dd t}=\eta\,\frac{\dd W}{\dd t}=\eta\lambda$$

En equilibrio, eso compensa justo lo que la casa pierde:

$$\eta\lambda=\alpha(T-T_0)\quad\Rightarrow\quad T=T_0+\frac{\eta\lambda}{\alpha}$$

**Comprobación.** Con la bomba apagada, $\lambda=0$ y la casa queda a la temperatura externa $T_0$. Si la casa está mejor aislada ($\alpha$ menor), $T$ sube.

**Error común.** Tomar $\lambda$ como el calor que entra da $T_0+\lambda/\alpha$. Eso describe una estufa eléctrica, con $\eta=1$. La bomba entrega además el calor que saca del río.
