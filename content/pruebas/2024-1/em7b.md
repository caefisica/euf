---
title: Tensión máxima de dos capacitores en serie
topics: [circuitos]
paper: true
---
# pt
Considere um conjunto de dois capacitores em série, com capacitâncias $C_1=C$ e $C_2=2C$. Nenhum dos capacitores suporta uma diferença de potencial maior que $V_0$ sem que seus dielétricos se rompam. Dado esse vínculo, qual é a maior diferença de potencial $V$ que pode ser estabelecida entre os terminais do conjunto de dois capacitores?

- [x] $V=\dfrac{3}{2}V_0$
- [ ] $V=\dfrac{2}{3}V_0$
- [ ] $V=2V_0$
- [ ] $V=\dfrac{1}{3}V_0$
- [ ] $V=\dfrac{3}{4}V_0$

# es
Considera un conjunto de dos capacitores en serie, con capacitancias $C_1=C$ y $C_2=2C$. Ninguno de los capacitores soporta una diferencia de potencial mayor que $V_0$ sin que su dieléctrico se rompa. Con esta restricción, ¿cuál es la mayor diferencia de potencial $V$ que se puede establecer entre los terminales del conjunto de los dos capacitores?

# pistas
1. Dos capacitores en serie, descargados al inicio, tienen siempre la misma carga.
2. Con la misma carga, la tensión de cada uno es $Q/C_i$. ¿Cuál de los dos llega primero a $V_0$?
3. La tensión del conjunto es la suma de las dos tensiones en el caso límite.

# solución
En serie, los dos capacitores tienen la misma carga $Q$. Sus tensiones son

$$V_1=\frac{Q}{C},\qquad V_2=\frac{Q}{2C}=\frac{V_1}{2}$$

El de menor capacitancia recibe la mayor tensión y llega primero al límite. En el caso extremo:

$$V_1=V_0,\qquad V_2=\frac{V_0}{2}$$

La tensión del conjunto es la suma:

$$V=V_1+V_2=\frac32V_0$$

**Comprobación.** La capacitancia equivalente es $\frac23C$ y la carga límite es $CV_0$. El cociente $V=CV_0/\left(\frac23C\right)=\frac32V_0$ coincide.

**Error común.** Sumar $V_0+V_0=2V_0$. Con esa tensión total, el capacitor $C$ tendría $\frac43V_0$ y su dieléctrico se rompería.
