---
title: Capacitor con dos dieléctricos apilados
topics: [materiales, circuitos]
paper: false
---
# pt
Considere um capacitor de placas paralelas com áreas iguais a $A$, preenchido com uma combinação de dois dielétricos. O primeiro dielétrico, de permissividade $\epsilon_1$ e espessura $d_1$, é colocado em cima do segundo dielétrico, de permissividade $\epsilon_2$ e espessura $d_2$. Ambos os dielétricos têm áreas iguais às áreas das placas e são encaixados perfeitamente dentro do capacitor, pois a distância entre as placas é $d_1+d_2$.

![Um capacitor de placas horizontais de área A. Entre as placas há duas camadas: em cima, a de espessura d1 e permissividade ε1; embaixo, a de espessura d2 e permissividade ε2.](capacitor.svg)

Qual é a capacitância por unidade de área do capacitor?

- [x] $\dfrac CA=\dfrac{\epsilon_1\epsilon_2}{\epsilon_1d_2+\epsilon_2d_1}$
- [ ] $\dfrac CA=\dfrac{\epsilon_1^2+\epsilon_2^2}{\epsilon_1d_2+\epsilon_2d_1}\ln\left(\dfrac{\epsilon_1d_2}{\epsilon_2d_1}\right)$
- [ ] $\dfrac CA=\dfrac{\epsilon_1^2+\epsilon_2^2}{\epsilon_1d_2+\epsilon_2d_1}$
- [ ] $\dfrac CA=\dfrac{\epsilon_1\epsilon_2}{\epsilon_1d_1+\epsilon_2d_2}\ln\left(\dfrac{\epsilon_1d_1}{\epsilon_2d_2}\right)$
- [ ] $\dfrac CA=\dfrac{\epsilon_1\epsilon_2(d_1+d_2)}{\epsilon_1d_1^2+\epsilon_2d_2^2}$

# es
Considera un capacitor de placas paralelas de área $A$, lleno con una combinación de dos dieléctricos. El primer dieléctrico, de permitividad $\epsilon_1$ y espesor $d_1$, está encima del segundo, de permitividad $\epsilon_2$ y espesor $d_2$. Ambos dieléctricos tienen la misma área que las placas y encajan perfectamente dentro del capacitor, pues la distancia entre las placas es $d_1+d_2$.

![Un capacitor de placas horizontales de área A. Entre las placas hay dos capas: arriba, la de espesor d1 y permitividad ε1; abajo, la de espesor d2 y permitividad ε2.](capacitor.svg)

¿Cuál es la capacitancia por unidad de área del capacitor?

# pistas
1. El desplazamiento eléctrico $D$ es el mismo en las dos capas, porque en la frontera entre ellas no hay carga libre.
2. Las diferencias de potencial de las dos capas se suman. Eso es lo que pasa con dos capacitores en serie.

# errores

1. El logaritmo se anula cuando $\epsilon_1d_2=\epsilon_2d_1$ y puede ser negativo. Una capacitancia siempre es positiva.
2. Con $\epsilon_1=\epsilon_2=\epsilon$ debe quedar un solo dieléctrico, con $\frac\epsilon{d_1+d_2}$. Esta da el doble.
3. El logaritmo se anula cuando $\epsilon_1d_1=\epsilon_2d_2$ y puede ser negativo. Una capacitancia siempre es positiva.
4. Con $\epsilon_1=\epsilon_2=\epsilon$ y $d_1=d_2=d$ da $\frac\epsilon d$. Debe dar $\frac\epsilon{2d}$, porque la separación entre las placas es $2d$.

# solución
**El campo en cada capa.** Se ponen cargas libres $+Q$ y $-Q$ en las placas, con densidad $\sigma=Q/A$. La ley de Gauss para el desplazamiento $\mathbf D$ solo cuenta la carga libre, y entre los dos dieléctricos no hay. Por eso $D$ es igual en las dos capas:

$$D=\sigma$$

El campo eléctrico es $E=D/\epsilon$, distinto en cada una:

$$E_1=\frac\sigma{\epsilon_1},\qquad E_2=\frac\sigma{\epsilon_2}$$

**La diferencia de potencial.** El campo es uniforme dentro de cada capa, y los potenciales se suman:

$$V=E_1d_1+E_2d_2=\sigma\left(\frac{d_1}{\epsilon_1}+\frac{d_2}{\epsilon_2}\right)$$

**La capacitancia.** Como $C=\dfrac QV=\dfrac{\sigma A}V$,

$$\frac CA=\frac\sigma V=\frac1{\dfrac{d_1}{\epsilon_1}+\dfrac{d_2}{\epsilon_2}}$$

Se multiplica arriba y abajo por $\epsilon_1\epsilon_2$:

$$\frac CA=\frac{\epsilon_1\epsilon_2}{\epsilon_2d_1+\epsilon_1d_2}$$

**Comprobación.** Si $\epsilon_1=\epsilon_2=\epsilon$, queda $\dfrac\epsilon{d_1+d_2}$, el capacitor con un solo dieléctrico. Si $d_1=0$, queda $\dfrac{\epsilon_2}{d_2}$.

**Atajo.** Las dos capas son dos capacitores en serie, con $\dfrac{C_1}A=\dfrac{\epsilon_1}{d_1}$ y $\dfrac{C_2}A=\dfrac{\epsilon_2}{d_2}$. La fórmula $\dfrac1C=\dfrac1{C_1}+\dfrac1{C_2}$ da lo mismo.
