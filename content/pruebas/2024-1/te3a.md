---
title: Calor máximo que extrae un refrigerador de 100 W
topics: [ciclos]
paper: false
---
# pt
O motor de um refrigerador fornece uma potência de 100 watts. Lembre-se de que coeficiente de desempenho de um refrigerador é sempre medido com a razão do calor extraído da fonte fria pelo trabalho fornecido pelo motor desse refrigerador. Considerando que o congelador do refrigerador está a uma temperatura de $270\un{K}$ e o ar ambiente está a uma temperatura de $300\un{K}$, e supondo um coeficiente de desempenho ideal, qual é a quantidade máxima de calor que pode ser extraída do congelador em um intervalo de tempo de $\Delta t=10\un{min}$?

- [x] $5{,}4\times10^5\un{J}$
- [ ] $2{,}6\times10^7\un{J}$
- [ ] $1{,}6\times10^5\un{J}$
- [ ] $2{,}7\times10^5\un{J}$
- [ ] $5{,}2\times10^6\un{J}$

# es
El motor de un refrigerador entrega una potencia de 100 watts. Recuerda que el coeficiente de desempeño de un refrigerador siempre se mide como el cociente entre el calor extraído de la fuente fría y el trabajo entregado por el motor del refrigerador. Si el congelador está a una temperatura de $270\un{K}$ y el aire del ambiente está a $300\un{K}$, y se supone un coeficiente de desempeño ideal, ¿cuál es la cantidad máxima de calor que se puede extraer del congelador en un intervalo de tiempo $\Delta t=10\un{min}$?

# pistas
1. El desempeño ideal es el de un refrigerador de Carnot, que trabaja sin generar entropía.
2. Para un ciclo reversible, $\dfrac{Q_c}{T_c}=\dfrac{Q_h}{T_h}$, y además $W=Q_h-Q_c$.
3. El trabajo del motor es potencia por tiempo, con el tiempo en segundos.

# errores

1. Exige un coeficiente de desempeño de más de 400. El ideal entre estas dos temperaturas es 9.
2. Corresponde a un coeficiente de desempeño de 2,7. Con el ideal, que es 9, se puede extraer más.
3. Es la mitad del máximo: el calor que se extrae en 5 minutos, no en 10.
4. Exige un coeficiente de desempeño de casi 90. El ideal entre estas dos temperaturas es 9.

# solución
En un ciclo, el refrigerador saca un calor $Q_c$ del congelador, a $T_c=270\un{K}$, recibe un trabajo $W$ del motor y entrega un calor $Q_h$ al ambiente, a $T_h=300\un{K}$.

**Primera ley.** Al cerrar el ciclo, la energía interna del refrigerador vuelve a su valor inicial. Lo que entra es igual a lo que sale:

$$Q_h=Q_c+W$$

**Segunda ley.** La entropía del refrigerador también vuelve a su valor inicial. Solo cambian la del ambiente, que gana $Q_h/T_h$, y la del congelador, que pierde $Q_c/T_c$. La entropía total no puede bajar:

$$\frac{Q_h}{T_h}-\frac{Q_c}{T_c}\ge0$$

El calor extraído es máximo cuando vale la igualdad, es decir, cuando el ciclo es reversible (de Carnot). Ese es el desempeño ideal del enunciado, y en él

$$\frac{Q_h}{Q_c}=\frac{T_h}{T_c}$$

**Coeficiente de desempeño.** De la primera ley, $W=Q_h-Q_c$. Se divide arriba y abajo entre $Q_c$:

$$K=\frac{Q_c}{W}=\frac{Q_c}{Q_h-Q_c}=\frac1{Q_h/Q_c-1}$$

Con la igualdad de la segunda ley,

$$K=\frac1{T_h/T_c-1}=\frac{T_c}{T_h-T_c}$$

$$K=\frac{270\un{K}}{300\un{K}-270\un{K}}=9$$

**Trabajo del motor.** La potencia es constante y $\Delta t=10\un{min}=600\un{s}$:

$$W=P\,\Delta t=(100\un{W})(600\un{s})=6{,}0\times10^4\un{J}$$

**Calor extraído.** De $K=Q_c/W$,

$$Q_c=KW=9\,(6{,}0\times10^4\un{J})=5{,}4\times10^5\un{J}$$

**Comprobación.** El ambiente recibe $Q_h=Q_c+W=6{,}0\times10^5\un{J}$. Las entropías coinciden: $Q_h/300\un{K}$ y $Q_c/270\un{K}$ dan $2000\un{J/K}$.
