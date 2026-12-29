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

# errores

1. Invierte la fracción. Con esa tensión, el capacitor $C$ tendría solo $\frac49V_0$, y todavía se puede subir.
2. Pone $V_0$ en los dos capacitores. Tienen la misma carga, así que el capacitor $C$ tendría $\frac43V_0$ y se rompería.
3. Está lejos del límite: el capacitor $C$ tendría solo $\frac29V_0$.
4. Es la mitad del máximo: el capacitor $C$ tendría solo $\frac12V_0$.

# solución
Subimos la tensión del conjunto hasta que uno de los dos capacitores llegue a $V_0$. Hace falta saber cómo se reparte la tensión entre ellos.

**El reparto de la tensión.** Entre los dos capacitores hay un tramo de cable aislado, sin carga neta. Por eso, en serie, los dos tienen la misma carga $Q$. Con $V=Q/C$ en cada uno,

$$V_1=\frac{Q}{C},\qquad V_2=\frac{Q}{2C}=\frac{V_1}{2}$$

**El límite.** El de menor capacitancia recibe la mayor tensión y llega primero a $V_0$. En ese momento el otro está a la mitad:

$$V_1=V_0,\qquad V_2=\frac{V_0}{2}$$

**La tensión total.** En serie las tensiones se suman:

$$V=V_1+V_2=V_0+\frac{V_0}{2}=\frac32V_0$$

**Comprobación.** La capacitancia equivalente es $\frac23C$ y la carga límite es $CV_0$. El cociente $V=CV_0/\left(\frac23C\right)=\frac32V_0$ coincide.

**Error común.** Sumar $V_0+V_0=2V_0$. Con esa tensión total, el capacitor $C$ tendría $\frac43V_0$ y su dieléctrico se rompería.
