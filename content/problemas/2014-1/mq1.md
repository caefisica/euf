---
title: Dos estados de la molécula de amoníaco
topics: [formalismo, evolucion]
---

# pt

Considere os dois estados $|1\rangle$ e $|2\rangle$ da molécula de amônia ilustrados ao lado. Suponha que eles estão ortonormalizados, $\langle i|j\rangle=\delta_{ij}$ e que apenas esses dois estados sejam acessíveis ao sistema, de forma que podemos descrevê-lo usando a base formada por $|1\rangle$ e $|2\rangle$. Nessa base, o hamiltoniano $H$ do sistema é dado por

$$H=\begin{pmatrix}E_0&-E_1\\-E_1&E_0\end{pmatrix}$$

![Molécula de amônia em dois estados. Em |1⟩ o nitrogênio está acima do plano dos três hidrogênios. Em |2⟩ está abaixo](mq1-amoniaco.svg)

(a) Se inicialmente o sistema estiver no estado $|1\rangle$, ele permanecerá no estado $|1\rangle$ em um instante posterior? E se estiver no estado $|2\rangle$, ele permanecerá no estado $|2\rangle$?

(b) Ache os autovalores $E_I$ e $E_{II}$ e os respectivos autovetores $|I\rangle$ e $|II\rangle$ de $H$, expressando-os em termos de $|1\rangle$ e $|2\rangle$.

(c) Baseado no resultado acima, podemos prever pelo menos uma frequência de emissão de radiação eletromagnética possível para uma molécula de amônia. Qual é essa frequência?

(d) Ache a probabilidade de medirmos uma energia $E_I$ no seguinte estado

$$|\psi\rangle=\frac1{\sqrt5}|1\rangle-\frac2{\sqrt5}|2\rangle.$$

# es

Considera los dos estados $|1\rangle$ y $|2\rangle$ de la molécula de amoníaco de la figura. Supón que son ortonormales, $\langle i|j\rangle=\delta_{ij}$, y que solo esos dos estados son accesibles para el sistema, de modo que se puede describir con la base formada por $|1\rangle$ y $|2\rangle$. En esa base, el hamiltoniano $H$ del sistema es

$$H=\begin{pmatrix}E_0&-E_1\\-E_1&E_0\end{pmatrix}$$

![Molécula de amoníaco en dos estados. En |1⟩ el nitrógeno está encima del plano de los tres hidrógenos. En |2⟩ está debajo](mq1-amoniaco.svg)

(a) Si inicialmente el sistema está en el estado $|1\rangle$, ¿seguirá en el estado $|1\rangle$ en un instante posterior? Y si está en el estado $|2\rangle$, ¿seguirá en el estado $|2\rangle$?

(b) Halla los autovalores $E_I$ y $E_{II}$ y los respectivos autovectores $|I\rangle$ y $|II\rangle$ de $H$, y exprésalos en términos de $|1\rangle$ y $|2\rangle$.

(c) Con el resultado anterior podemos predecir al menos una frecuencia posible de emisión de radiación electromagnética para una molécula de amoníaco. ¿Cuál es esa frecuencia?

(d) Halla la probabilidad de medir una energía $E_I$ en el estado

$$|\psi\rangle=\frac1{\sqrt5}|1\rangle-\frac2{\sqrt5}|2\rangle.$$

# pistas

(a) ¿Es $|1\rangle$ un autoestado de $H$? Calcula $H|1\rangle$.

(b) Resuelve $\det(H-E)=0$.

(c) Un fotón emitido se lleva la diferencia de energía entre los dos niveles.

(d) Proyecta $|\psi\rangle$ sobre $|I\rangle$.

# resultados

(a) No en los dos casos, si $E_1\neq0$. Tu respuesta debe decir que $|1\rangle$ y $|2\rangle$ no son autoestados de $H$

(b) Con $E_1>0$ e $I$ el nivel más bajo:

- $E_I=E_0-E_1$, $|I\rangle=\dfrac{|1\rangle+|2\rangle}{\sqrt2}$
- $E_{II}=E_0+E_1$, $|II\rangle=\dfrac{|1\rangle-|2\rangle}{\sqrt2}$

(c) $\nu=\dfrac{2E_1}h$

(d) $\dfrac1{10}$. Si llamaste $I$ al nivel $E_0+E_1$, es $\dfrac9{10}$

# solución

(a) **Acción de $H$.** La primera columna de la matriz da:

$$H|1\rangle=E_0|1\rangle-E_1|2\rangle$$

$|1\rangle$ no es autoestado de $H$ si $E_1\neq0$, así que no es estacionario: con el tiempo aparece una componente en $|2\rangle$. Lo mismo ocurre con $|2\rangle$, porque $H|2\rangle=E_0|2\rangle-E_1|1\rangle$.

(b) **Autovalores.**

$$(E_0-E)^2-E_1^2=0\;\Rightarrow\;E=E_0\mp E_1$$

**Autovectores.** Para $|\phi\rangle=a|1\rangle+b|2\rangle$, la primera fila es:

$$(E_0-E)a-E_1b=0$$

Con $E=E_0-E_1$ resulta $a=b$:

$$E_I=E_0-E_1,\quad|I\rangle=\frac{|1\rangle+|2\rangle}{\sqrt2}$$

Con $E=E_0+E_1$ resulta $a=-b$:

$$E_{II}=E_0+E_1,\quad|II\rangle=\frac{|1\rangle-|2\rangle}{\sqrt2}$$

Se toma $E_1>0$, así que $I$ es el nivel fundamental.

(c) La molécula emite un fotón al pasar de $|II\rangle$ a $|I\rangle$:

$$h\nu=E_{II}-E_I=2E_1$$

$$\nu=\frac{2E_1}h$$

Es la transición del máser de amoníaco, cerca de 24 GHz.

(d) **Amplitud.**

$$\langle I|\psi\rangle=\frac1{\sqrt2}\bigg(\frac1{\sqrt5}-\frac2{\sqrt5}\bigg)=-\frac1{\sqrt{10}}$$

**Probabilidad.**

$$P(E_I)=\frac1{10}$$

**Evolución de (a).** Con los autoestados de (b), si el sistema empieza en $|1\rangle$, la probabilidad de encontrarlo en $|1\rangle$ es $\cos^2(E_1t/\hbar)$. Oscila entre los dos estados con la frecuencia de (c).
