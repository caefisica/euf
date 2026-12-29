---
title: Un alambre estirado al doble de su longitud
topics: [circuitos]
paper: false
---
# pt
Um fio de comprimento $L_0$ e resistência $R_0$ é esticado de tal forma que seu novo comprimento é $L=2L_0$. Considerando que a resistividade e o volume do fio não se alteram quando variamos o seu comprimento, qual é o valor da nova resistência $R$ em termos de $R_0$?

- [x] $R=4R_0$
- [ ] $R=R_0$
- [ ] $R=2R_0$
- [ ] $R=\dfrac{R_0}{2}$
- [ ] $R=\dfrac{R_0}{4}$

# es
Un alambre de longitud $L_0$ y resistencia $R_0$ se estira hasta que su nueva longitud es $L=2L_0$. Considera que la resistividad y el volumen del alambre no cambian cuando varía su longitud. ¿Cuánto vale la nueva resistencia $R$ en términos de $R_0$?

# pistas
1. La resistencia de un alambre es $R=\rho L/A$. Al estirarlo cambia la longitud, y algo más.
2. El volumen $LA$ se mantiene. ¿Qué le pasa al área cuando crece la longitud?

# errores

1. Lo que no cambia es la resistividad. La resistencia depende también de la longitud y del área, y las dos cambian.
2. Tiene en cuenta que la longitud se duplica, pero olvida que el área se reduce a la mitad.
3. Dice que la resistencia baja. Un alambre más largo y más delgado resiste más.
4. Invierte el cociente: es $R_0$ la que vale la cuarta parte de $R$.

# solución
La resistencia de un alambre de longitud $L$, área de sección $A$ y resistividad $\rho$ es $R=\rho L/A$. Al inicio vale $R_0=\rho L_0/A_0$. Al estirarlo cambian la longitud y también el área.

**La nueva área.** El volumen es la longitud por el área, y no cambia:

$$L_0A_0=(2L_0)A\quad\Rightarrow\quad A=\frac{A_0}{2}$$

**La nueva resistencia.** Con el doble de longitud y la mitad de área,

$$R=\rho\frac{L}{A}=\rho\frac{2L_0}{A_0/2}=4\,\rho\frac{L_0}{A_0}=4R_0$$

**Comprobación.** Con el volumen $\mathcal V$ fijo, $R=\rho L^2/\mathcal V$. La resistencia crece con el cuadrado de la longitud, y $2^2=4$.

**Error común.** Cambiar solo la longitud y olvidar que el alambre se vuelve más delgado. Eso da $R=2R_0$.
