---
title: Molécula con potencial de Lennard-Jones
topics: [oscilaciones]
---

# pt

A interação entre dois átomos de massas $m_1$ e $m_2$, que formam uma molécula, pode ser descrita pelo potencial de Lennard-Jones dado por

$$V(x)=A\bigg[\Big(\frac bx\Big)^{12}-2\Big(\frac bx\Big)^6\bigg],$$

onde $A$ e $b$ são parâmetros positivos e $x$ a separação interatômica. Trate o problema classicamente e despreze qualquer tipo de rotação da molécula.

(a) Determine a posição de equilíbrio em função de $A$ e $b$.

(b) Calcule a menor energia para dissociar a molécula.

(c) Mostre que o equilíbrio é estável e calcule a frequência de pequenas oscilações em torno da posição de equilíbrio.

(d) Desenhe um gráfico do potencial de Lennard-Jones indicando os parâmetros obtidos nos itens (a) e (b).

# es

La interacción entre dos átomos de masas $m_1$ y $m_2$, que forman una molécula, se puede describir con el potencial de Lennard-Jones

$$V(x)=A\bigg[\Big(\frac bx\Big)^{12}-2\Big(\frac bx\Big)^6\bigg],$$

donde $A$ y $b$ son parámetros positivos y $x$ es la separación interatómica. Trata el problema clásicamente y desprecia cualquier tipo de rotación de la molécula.

(a) Determina la posición de equilibrio en función de $A$ y $b$.

(b) Calcula la menor energía para disociar la molécula.

(c) Muestra que el equilibrio es estable y calcula la frecuencia de las pequeñas oscilaciones alrededor de la posición de equilibrio.

(d) Dibuja una gráfica del potencial de Lennard-Jones e indica los parámetros obtenidos en (a) y (b).

# pistas

(a) En el equilibrio, $V'(x)=0$.

(b) Compara la energía en el equilibrio con la de los átomos muy separados.

(c) El signo de $V''$ decide la estabilidad. Los dos átomos se mueven: usa la masa reducida.

(d) ¿A qué tiende $V$ cuando $x\to0$ y cuando $x\to\infty$?

# resultados

(a) $x_0=b$, que no depende de $A$

(b) $A$

(c) $V''(b)=\dfrac{72A}{b^2}>0$, así que es estable. Con $\mu=\dfrac{m_1m_2}{m_1+m_2}$:

$$\omega=\frac6b\sqrt{\frac{2A}\mu}$$

(d) Tu gráfica debe mostrar:

- $V\to+\infty$ cuando $x\to0$
- un único mínimo en $x=b$, con $V=-A$
- $V\to0$ por debajo cuando $x\to\infty$

# solución

(a) **Condición de equilibrio.**

$$V'(x)=\frac{12A}x\bigg[\Big(\frac bx\Big)^6-\Big(\frac bx\Big)^{12}\bigg]=0$$

El corchete se anula cuando $(b/x)^6=1$:

$$x_0=b$$

(b) **Energía en el mínimo.**

$$V(b)=A(1-2)=-A$$

**Átomos separados.** $V\to0$ cuando $x\to\infty$. Con los átomos en reposo en el equilibrio, la menor energía que los separa es:

$$E_{dis}=0-(-A)=A$$

(c) **Segunda derivada.** $V'=12A\big[b^6x^{-7}-b^{12}x^{-13}\big]$, así que:

$$V''=12A\big[13\,b^{12}x^{-14}-7\,b^6x^{-8}\big]$$

$$V''(b)=\frac{12A(13-7)}{b^2}=\frac{72A}{b^2}$$

Es positiva: $x=b$ es un mínimo y el equilibrio es estable.

**Masa reducida.** El movimiento relativo es el de una partícula de masa $\mu=\dfrac{m_1m_2}{m_1+m_2}$:

$$\mu\ddot x=-V''(b)\,(x-b)$$

$$\omega=\sqrt{\frac{72A}{\mu b^2}}=\frac6b\sqrt{\frac{2A}\mu}$$

En ciclos por segundo, $f=\omega/2\pi$.

(d) **Gráfica.** Para $x$ pequeño domina $(b/x)^{12}$ y el potencial es repulsivo. Para $x$ grande domina $-2(b/x)^6$ y es atractivo.

![V baja desde infinito, cruza cero antes de b, llega al mínimo −A en x = b y sube hacia cero](mc1-potencial.svg)

La profundidad del pozo es la energía de disociación.
