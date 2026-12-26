---
title: Un alambre estirado al triple de su longitud
topics: [circuitos]
paper: false
---
# pt
Um fio de comprimento $L_0$ e resistência $R_0$ é esticado de tal forma que seu novo comprimento é $L=3L_0$. Considerando que a resistividade e o volume do fio não se alteram quando variamos o seu comprimento, qual é o valor da nova resistência $R$ em termos de $R_0$?

- [x] $R=9R_0$
- [ ] $R=R_0$
- [ ] $R=3R_0$
- [ ] $R=\dfrac{R_0}{3}$
- [ ] $R=\dfrac{R_0}{9}$

# es
Un alambre de longitud $L_0$ y resistencia $R_0$ se estira hasta que su nueva longitud es $L=3L_0$. Considera que la resistividad y el volumen del alambre no cambian cuando varía su longitud. ¿Cuánto vale la nueva resistencia $R$ en términos de $R_0$?

# pistas
1. La resistencia de un alambre es $R=\rho L/A$. Al estirarlo cambia la longitud, y algo más.
2. El volumen $LA$ se mantiene. ¿Qué le pasa al área cuando crece la longitud?

# solución
El volumen no cambia, así que el área se reduce en la misma proporción en que crece la longitud:

$$L_0A_0=(3L_0)A\quad\Rightarrow\quad A=\frac{A_0}{3}$$

La nueva resistencia es

$$R=\rho\frac{L}{A}=\rho\frac{3L_0}{A_0/3}=9\,\rho\frac{L_0}{A_0}=9R_0$$

**Comprobación.** Con el volumen $\mathcal V$ fijo, $R=\rho L^2/\mathcal V$. La resistencia crece con el cuadrado de la longitud, y $3^2=9$.

**Error común.** Cambiar solo la longitud y olvidar que el alambre se vuelve más delgado. Eso da $R=3R_0$.
