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

# solución
En el refrigerador reversible $Q_h/Q_c=T_h/T_c$, y entonces

$$K=\frac{Q_c}{W}=\frac{T_c}{T_h-T_c}=\frac{270}{300-270}=9$$

El motor trabaja durante $600\un{s}$:

$$W=P\,\Delta t=(100\un{W})(600\un{s})=6{,}0\times10^4\un{J}$$

El calor extraído es

$$Q_c=KW=9\,(6{,}0\times10^4\un{J})=5{,}4\times10^5\un{J}$$

**Comprobación.** El ambiente recibe $Q_h=Q_c+W=6{,}0\times10^5\un{J}$. Las entropías coinciden: $Q_h/300\un{K}$ y $Q_c/270\un{K}$ dan $2000\un{J/K}$.
