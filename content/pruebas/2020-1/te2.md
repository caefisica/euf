---
title: Aire acondicionado ideal en estado estacionario
topics: [ciclos]
paper: true
---
# pt
Um aparelho de ar-condicionado ideal opera um ciclo de Carnot, absorvendo uma quantidade de calor $Q_2$ de um cômodo em uma casa, à temperatura $T_2$, entregando uma quantidade de calor $Q_1$ ao exterior, à temperatura $T_1$, consumindo uma energia elétrica $W$. A casa recebe calor do meio exterior através de suas paredes, janelas, portas, frestas, etc., segundo a lei de aquecimento de Newton, $Q=A(T_1-T_2)$. A expressão correta para $T_2$ em função de $T_1$, $W$ e $A$ para a operação contínua desta máquina térmica em estado estacionário é:

- [x] $T_2=T_1+W/2A$ $\pm\sqrt{(W/2A)^2+(WT_1/A)}$
- [ ] $T_2=T_1-W/2A$ $\pm\sqrt{(W/2A)^2-(WT_1/A)}$
- [ ] $T_2=T_1-W/2A$ $\pm\sqrt{(W/2A)^2+(WT_1/A)}$
- [ ] $T_2=T_1+W/2A$ $\pm\sqrt{(W/2A)^2-(WT_1/A)}$
- [ ] $T_2=T_1$ $\pm\sqrt{(W/2A)^2-(WT_1/A)}$

# es
Un aparato de aire acondicionado ideal opera un ciclo de Carnot: absorbe una cantidad de calor $Q_2$ de una habitación de una casa, a temperatura $T_2$, entrega una cantidad de calor $Q_1$ al exterior, a temperatura $T_1$, y consume una energía eléctrica $W$. La casa recibe calor del exterior a través de sus paredes, ventanas, puertas, rendijas, etc., según la ley de calentamiento de Newton, $Q=A(T_1-T_2)$. La expresión correcta de $T_2$ en función de $T_1$, $W$ y $A$ para la operación continua de esta máquina térmica en estado estacionario es:

# pistas
1. En estado estacionario $T_2$ no cambia. ¿Qué relación hay entre el calor que entra a la casa y el que saca el aparato?
2. En un ciclo de Carnot, $\dfrac{Q_1}{T_1}=\dfrac{Q_2}{T_2}$, y además $W=Q_1-Q_2$.
3. Llegas a una ecuación de segundo grado para $T_2$.

# errores

1. Con un consumo $W$ pequeño, lo que queda bajo la raíz es negativo y $T_2$ no sería real. Debe tender a $T_1$.
2. El signo de $\frac W{2A}$ fuera de la raíz es incorrecto. Al ordenar $WT_2=A(T_1-T_2)^2$ sale $T_2^2-\left(2T_1+\frac WA\right)T_2+T_1^2=0$.
3. El signo dentro de la raíz es incorrecto. Con un consumo $W$ pequeño quedaría negativo y $T_2$ no sería real.
4. Falta $\frac W{2A}$ fuera de la raíz. Además, con un consumo $W$ pequeño lo que queda bajo la raíz es negativo.

# solución
**Paso 1: el estado estacionario.** La temperatura $T_2$ de la casa no cambia. Entonces el calor que el aparato saca, $Q_2$, es igual al que entra por las paredes en el mismo tiempo:

$$Q_2=A(T_1-T_2)$$

**Paso 2: el ciclo de Carnot.** El aparato es una máquina ideal que funciona al revés: saca calor del lado frío y lo entrega al caliente. Cumple

$$\frac{Q_1}{T_1}=\frac{Q_2}{T_2}\quad\Rightarrow\quad Q_1=Q_2\,\frac{T_1}{T_2}$$

La energía se conserva, $Q_1=Q_2+W$, así que

$$W=Q_1-Q_2=Q_2\left(\frac{T_1}{T_2}-1\right)=Q_2\,\frac{T_1-T_2}{T_2}$$

**Paso 3: juntar las dos.** Reemplazamos $Q_2$:

$$W=\frac{A(T_1-T_2)^2}{T_2}\quad\Rightarrow\quad\frac WA\,T_2=(T_1-T_2)^2$$

**Paso 4: la ecuación de segundo grado.** Desarrollamos el cuadrado y ordenamos en potencias de $T_2$:

$$T_1^2-2T_1T_2+T_2^2-\frac WAT_2=0$$

$$T_2^2-2\left(T_1+\frac{W}{2A}\right)T_2+T_1^2=0$$

Una ecuación $T_2^2-2sT_2+T_1^2=0$ tiene las soluciones $T_2=s\pm\sqrt{s^2-T_1^2}$. Aquí $s=T_1+\dfrac{W}{2A}$, y dentro de la raíz queda

$$s^2-T_1^2=\left(T_1+\frac{W}{2A}\right)^2-T_1^2=\frac{WT_1}{A}+\left(\frac{W}{2A}\right)^2$$

Entonces

$$T_2=T_1+\frac{W}{2A}\pm\sqrt{\left(\frac{W}{2A}\right)^2+\frac{WT_1}{A}}$$

**¿Qué signo vale?** Solo el menos. El aparato enfría, así que $T_2<T_1$. Con el signo más saldría $T_2>T_1$.

**Comprobación.** Con $W=0$ queda $T_2=T_1$: sin energía eléctrica, la casa termina a la temperatura de afuera. Con números, si $T_1=300\ \mathrm K$ y $W/A=\frac{10}{7}\ \mathrm K$, el signo menos da $T_2=280\ \mathrm K$. Se cumple $\frac WAT_2=400\ \mathrm{K^2}=(300-280)^2\ \mathrm{K^2}$.

**Error común.** Usar $W/Q_2=(T_1-T_2)/T_1$. Con $T_1$ en el denominador la razón es $W/Q_1$, la eficiencia de un motor, no $W/Q_2$.
