---
title: Valores posibles de la componente z del momento angular
topics: [momento-angular]
paper: false
---
# pt
Supondo que seja possível determinar que o módulo do momento angular orbital do elétron em um átomo de hidrogênio, em um dado instante de tempo, seja $L=\sqrt2\hbar$, quais seriam os resultados possíveis de uma medição imediatamente posterior de $L_z$, a componente $z$ de $\vec L$?

- [x] $-\hbar$, $0$, $\hbar$.
- [ ] $0$.
- [ ] $0$, $\hbar$.
- [ ] $0$, $\hbar$, $2\hbar$.
- [ ] $-2\hbar$, $-\hbar$, $0$, $\hbar$, $2\hbar$.

# es
Si fuera posible determinar que el módulo del momento angular orbital del electrón en un átomo de hidrógeno, en cierto instante, es $L=\sqrt2\hbar$, ¿cuáles serían los resultados posibles de una medida inmediatamente posterior de $L_z$, la componente $z$ de $\vec L$?

# pistas
1. El módulo del momento angular orbital está cuantizado: $L=\sqrt{l(l+1)}\hbar$.
2. Halla el entero $l$ que da el módulo del enunciado.
3. Para cada $l$, $L_z=m\hbar$ con $m$ entero de $-l$ a $l$.

# solución
El módulo fija el número cuántico $l$:

$$\sqrt{l(l+1)}\ \hbar=\sqrt2\hbar\quad\Rightarrow\quad l=1$$

La componente $z$ vale $L_z=m\hbar$, con $m$ entero entre $-l$ y $l$:

$$m=-1,\,0,\,1\quad\Rightarrow\quad L_z=-\hbar,\,0,\,\hbar$$

El estado no tiene un $m$ definido por los datos, así que todos estos valores son posibles.

**Comprobación.** El mayor valor de $L_z$ es $\hbar$, menor que $L=\sqrt2\hbar\approx1{,}41\hbar$. Una componente no puede superar al módulo, y eso descarta $2\hbar$.

**Error común.** Olvidar los valores negativos de $m$. $L_z$ puede apuntar en los dos sentidos del eje.
