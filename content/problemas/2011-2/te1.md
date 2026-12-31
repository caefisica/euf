---
title: Compresión adiabática y expansión libre
topics: [procesos, entropia]
---

# pt

Considere um mol ($n=1$) de um gás ideal monoatômico, inicialmente no estado de equilíbrio térmico especificado pela pressão $P_0$ e pelo volume $V_0$. Esse gás sofre uma compressão adiabática reversível que o leva a ocupar um volume $V_0/2$. Determine:

(a) a variação de energia interna desse gás devido a essa compressão;

(b) a variação de entropia do gás nessa compressão.

(c) Após essa compressão adiabática, o gás, sempre isolado do resto do universo por paredes adiabáticas, sofre uma expansão completamente livre até o volume original $V_0$. Determine a variação de temperatura do gás devido à expansão livre;

(d) a variação de entropia do gás nessa expansão livre.

# es

Considera un mol ($n=1$) de un gas ideal monoatómico, inicialmente en el estado de equilibrio térmico dado por la presión $P_0$ y el volumen $V_0$. Ese gas sufre una compresión adiabática reversible que lo lleva a ocupar un volumen $V_0/2$. Determina:

(a) la variación de energía interna del gas debida a esa compresión;

(b) la variación de entropía del gas en esa compresión.

(c) Después de esa compresión adiabática, el gas, siempre aislado del resto del universo por paredes adiabáticas, sufre una expansión completamente libre hasta el volumen original $V_0$. Determina la variación de temperatura del gas debida a la expansión libre;

(d) la variación de entropía del gas en esa expansión libre.

# pistas

(a) $PV^\gamma$ es constante, con $\gamma=5/3$. La energía interna es $U=\frac32PV$.

(b) En un proceso reversible, $dS=\delta Q/T$.

(c) En una expansión libre no hay trabajo. Tampoco entra calor.

(d) La entropía es función de estado. Calcúlala por una isoterma reversible entre los mismos volúmenes.

# resultados

(a) $\Delta U=\dfrac32P_0V_0\big(2^{2/3}-1\big)$

(b) $\Delta S=0$

(c) $\Delta T=0$

(d) $\Delta S=R\ln2$

# solución

(a) **Presión final.** Con $\gamma=5/3$:

$$P_0V_0^\gamma=P_1\bigg(\frac{V_0}2\bigg)^\gamma\;\Rightarrow\;P_1=2^{5/3}P_0$$

**Energía interna.** En un gas monoatómico $U=\frac32nRT=\frac32PV$:

$$\Delta U=\frac32\bigg(P_1\frac{V_0}2-P_0V_0\bigg)$$

$$\Delta U=\frac32P_0V_0\big(2^{2/3}-1\big)\approx0{,}88\,P_0V_0$$

(b) **Proceso reversible sin calor.**

$$\Delta S=\int\frac{\delta Q}T=0$$

(c) **Expansión libre.** El gas no empuja nada, $W=0$. Las paredes son adiabáticas, $Q=0$:

$$\Delta U=Q-W=0$$

En un gas ideal $U$ depende solo de $T$, así que $\Delta T=0$.

(d) **Camino reversible.** La expansión libre es irreversible, pero la entropía depende solo de los estados. En una isoterma de $V_0/2$ a $V_0$, $\delta Q=P\,dV$:

$$\Delta S=\int_{V_0/2}^{V_0}\frac{P\,dV}T=\int_{V_0/2}^{V_0}\frac{R\,dV}V$$

$$\Delta S=R\ln2$$

Aumenta aunque no entra calor, porque el proceso es irreversible.
