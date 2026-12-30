---
title: Átomos de tres estados, dos con la misma energía
topics: [ensembles, entropia]
---

# pt

Considere um sistema de $N$ átomos localizados que não interagem entre si. Cada átomo pode estar em um de três estados diferentes. A energia de um dos estados é nula, enquanto os outros dois estados são degenerados, com energia $\Delta$. O sistema está em equilíbrio térmico a uma temperatura $T$.

(a) Calcule a energia interna do sistema.

(b) Calcule a entropia do sistema.

(c) Obtenha a entropia nos limites $T\to0$ e $T\to\infty$ se $\Delta>0$.

(d) Obtenha a entropia nos limites $T\to0$ e $T\to\infty$ se $\Delta<0$.

# es

Considera un sistema de $N$ átomos localizados que no interactúan entre sí. Cada átomo puede estar en uno de tres estados. Uno de los estados tiene energía nula, y los otros dos son degenerados, con energía $\Delta$. El sistema está en equilibrio térmico a la temperatura $T$.

(a) Calcula la energía interna del sistema.

(b) Calcula la entropía del sistema.

(c) Obtén la entropía en los límites $T\to0$ y $T\to\infty$ si $\Delta>0$.

(d) Obtén la entropía en los límites $T\to0$ y $T\to\infty$ si $\Delta<0$.

# pistas

(a) La función de partición de un átomo suma los tres estados. ¿Cuántas veces aparece $e^{-\Delta/k_BT}$?

(b) Usa $S=(U-F)/T$, con $F=-Nk_BT\ln Z_1$.

(c) Cuando $T\to0$, todos los átomos van al estado de menor energía. ¿Cuántos estados hay con esa energía?

(d) Ahora los dos estados degenerados son los de menor energía.

# resultados

(a) $U=\dfrac{2N\Delta}{e^{\Delta/k_BT}+2}$

(b) $S=Nk_B\ln\left(1+2e^{-\Delta/k_BT}\right)\allowbreak+\dfrac{2N\Delta}{T\left(e^{\Delta/k_BT}+2\right)}$

(c) $S\to0$ cuando $T\to0$, y $S\to Nk_B\ln3$ cuando $T\to\infty$.

(d) $S\to Nk_B\ln2$ cuando $T\to0$, y $S\to Nk_B\ln3$ cuando $T\to\infty$.

# solución

(a) **Función de partición.** Un átomo tiene un estado de energía $0$ y dos de energía $\Delta$. Con $\beta=1/k_BT$:

$$Z_1=1+2e^{-\beta\Delta}$$

Los átomos están localizados y no interactúan, así que $Z=Z_1^N$.

**Energía interna.** Derivamos $\ln Z=N\ln Z_1$:

$$U=-\frac{\partial\ln Z}{\partial\beta}=\frac{2N\Delta e^{-\beta\Delta}}{1+2e^{-\beta\Delta}}$$

Multiplicamos arriba y abajo por $e^{\beta\Delta}$:

$$U=\frac{2N\Delta}{e^{\Delta/k_BT}+2}$$

(b) La energía libre es $F=-k_BT\ln Z$, y $F=U-TS$:

$$S=\frac{U-F}T=Nk_B\ln Z_1+\frac UT$$

$$\begin{aligned}S={}&Nk_B\ln\left(1+2e^{-\Delta/k_BT}\right)\\&+\frac{2N\Delta}{T\left(e^{\Delta/k_BT}+2\right)}\end{aligned}$$

(c) **$T\to0$ con $\Delta>0$.** Ahora $e^{-\Delta/k_BT}\to0$ y el logaritmo tiende a $\ln1=0$. En el segundo término, la exponencial del denominador crece mucho más rápido que $1/T$, y también tiende a cero:

$$S\to0$$

Todos los átomos están en el estado de energía nula, que es único.

**$T\to\infty$.** Las exponenciales tienden a 1, y el segundo término se anula por el factor $1/T$:

$$S\to Nk_B\ln3$$

Los tres estados son igual de probables.

(d) **$T\to0$ con $\Delta<0$.** Escribimos $\Delta=-|\Delta|$. Ahora $e^{-\Delta/k_BT}=e^{|\Delta|/k_BT}$ es enorme y el 1 del logaritmo no cuenta:

$$Nk_B\ln\left(2e^{|\Delta|/k_BT}\right)=Nk_B\ln2+\frac{N|\Delta|}T$$

En el segundo término, $e^{\Delta/k_BT}\to0$:

$$\frac{2N\Delta}{T\left(e^{\Delta/k_BT}+2\right)}\to\frac{N\Delta}T=-\frac{N|\Delta|}T$$

Los términos con $1/T$ se cancelan:

$$S\to Nk_B\ln2$$

Cada átomo está en uno de los dos estados degenerados, que ahora son los de menor energía. Por eso queda entropía aunque $T\to0$.

**$T\to\infty$.** El signo de $\Delta$ ya no importa, y otra vez:

$$S\to Nk_B\ln3$$
