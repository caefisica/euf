---
title: Energía máxima de dos capacitores en serie
topics: [circuitos]
paper: true
---
# pt
Considere um conjunto de dois capacitores em série, com capacitâncias $C_1=C$ e $C_2=2C$. Nenhum dos capacitores suporta uma diferença de potencial maior que $V_0$ sem que seus dielétricos se rompam. Dado esse vínculo, qual é a maior energia elétrica $U$ que pode ser armazenada no conjunto de dois capacitores?

- [x] $U=\dfrac{3}{4}CV_0^2$
- [ ] $U=\dfrac{4}{3}CV_0^2$
- [ ] $U=\dfrac{5}{6}CV_0^2$
- [ ] $U=\dfrac{1}{2}CV_0^2$
- [ ] $U=\dfrac{6}{5}CV_0^2$

# es
Considera un conjunto de dos capacitores en serie, con capacitancias $C_1=C$ y $C_2=2C$. Ninguno de los capacitores soporta una diferencia de potencial mayor que $V_0$ sin que su dieléctrico se rompa. Con esta restricción, ¿cuál es la mayor energía eléctrica $U$ que se puede almacenar en el conjunto de los dos capacitores?

# pistas
1. Dos capacitores en serie, descargados al inicio, tienen siempre la misma carga.
2. Con la misma carga, la tensión de cada uno es $Q/C_i$. ¿Cuál de los dos llega primero a $V_0$?
3. Con las dos tensiones en el caso límite, suma las energías $\frac12C_iV_i^2$.

# solución
En serie, los dos capacitores tienen la misma carga $Q$. Sus tensiones son

$$V_1=\frac{Q}{C},\qquad V_2=\frac{Q}{2C}=\frac{V_1}{2}$$

El de menor capacitancia recibe la mayor tensión y llega primero al límite. En el caso extremo:

$$V_1=V_0,\qquad V_2=\frac{V_0}{2}$$

La energía total es

$$U=\frac12CV_0^2+\frac12(2C)\left(\frac{V_0}{2}\right)^2$$

$$U=\frac12CV_0^2+\frac14CV_0^2=\frac34CV_0^2$$

**Comprobación.** Con la capacitancia equivalente $\frac23C$ y la tensión total $\frac32V_0$: $U=\frac12\cdot\frac23C\cdot\frac94V_0^2=\frac34CV_0^2$.

**Error común.** Poner $V_0$ en los dos capacitores a la vez. Eso da $\frac32CV_0^2$, pero con la misma carga los dos no pueden tener la misma tensión. Tampoco basta contar solo la energía del primero, $\frac12CV_0^2$.
