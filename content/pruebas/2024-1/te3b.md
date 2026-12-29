---
title: Calor máximo que extrae un refrigerador de 50 W
topics: [ciclos]
paper: false
---
# pt
O motor de um refrigerador fornece uma potência de 50 watts. Lembre-se de que coeficiente de desempenho de um refrigerador é sempre medido com a razão do calor extraído da fonte fria pelo trabalho fornecido pelo motor desse refrigerador. Considerando que o congelador do refrigerador está a uma temperatura de $270\un{K}$ e o ar ambiente está a uma temperatura de $300\un{K}$, e supondo um coeficiente de desempenho ideal, qual é a quantidade máxima de calor que pode ser extraída do congelador em um intervalo de tempo de $\Delta t=10\un{min}$?

- [x] $2{,}7\times10^5\un{J}$
- [ ] $1{,}3\times10^7\un{J}$
- [ ] $8{,}0\times10^6\un{J}$
- [ ] $5{,}4\times10^5\un{J}$
- [ ] $2{,}4\times10^6\un{J}$

# es
El motor de un refrigerador entrega una potencia de 50 watts. Recuerda que el coeficiente de desempeño de un refrigerador siempre se mide como el cociente entre el calor extraído de la fuente fría y el trabajo entregado por el motor del refrigerador. Si el congelador está a una temperatura de $270\un{K}$ y el aire del ambiente está a $300\un{K}$, y se supone un coeficiente de desempeño ideal, ¿cuál es la cantidad máxima de calor que se puede extraer del congelador en un intervalo de tiempo $\Delta t=10\un{min}$?

# pistas
1. El desempeño ideal es el de un refrigerador de Carnot, que trabaja sin generar entropía.
2. Para un ciclo reversible, $\dfrac{Q_c}{T_c}=\dfrac{Q_h}{T_h}$, y además $W=Q_h-Q_c$.
3. El trabajo del motor es potencia por tiempo, con el tiempo en segundos.

# errores

1. Exige un coeficiente de desempeño de más de 400. El ideal entre estas dos temperaturas es 9.
2. Exige un coeficiente de desempeño de casi 270. El ideal entre estas dos temperaturas es 9.
3. Es el doble del máximo. Haría falta un motor de $100\un{W}$, y este es de $50\un{W}$.
4. Exige un coeficiente de desempeño de 80. El ideal entre estas dos temperaturas es 9.

# solución
El coeficiente de desempeño es máximo cuando el ciclo es reversible. Ese es el caso ideal, y da el mayor calor posible para el trabajo disponible. Sean $Q_c$ el calor extraído del congelador a $T_c=270\un{K}$ y $Q_h$ el entregado al ambiente a $T_h=300\un{K}$.

**Primera ley.** En un ciclo la energía interna no cambia, así que sale lo que entra:

$$Q_h=Q_c+W\quad\Rightarrow\quad W=Q_h-Q_c$$

**Segunda ley.** En un ciclo reversible la entropía total no cambia. El ambiente gana $Q_h/T_h$ y el congelador pierde $Q_c/T_c$:

$$\frac{Q_h}{T_h}=\frac{Q_c}{T_c}\quad\Rightarrow\quad\frac{Q_h}{Q_c}=\frac{T_h}{T_c}$$

**Coeficiente de desempeño.** Se divide arriba y abajo entre $Q_c$ y se usa la relación anterior:

$$K=\frac{Q_c}{W}=\frac{Q_c}{Q_h-Q_c}=\frac{1}{T_h/T_c-1}$$

$$K=\frac{T_c}{T_h-T_c}=\frac{270}{300-270}=9$$

**Trabajo del motor.** El intervalo es $\Delta t=10\cdot60=600\un{s}$:

$$W=P\,\Delta t=(50\un{W})(600\un{s})=3{,}0\times10^4\un{J}$$

**Calor extraído.** De la definición $K=Q_c/W$,

$$Q_c=KW=9\,(3{,}0\times10^4\un{J})=2{,}7\times10^5\un{J}$$

**Comprobación.** El ambiente recibe $Q_h=Q_c+W=3{,}0\times10^5\un{J}$. Las entropías coinciden: $Q_h/300\un{K}$ y $Q_c/270\un{K}$ dan $1000\un{J/K}$.
