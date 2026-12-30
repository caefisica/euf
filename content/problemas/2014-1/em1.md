---
title: Energía de un capacitor esférico
topics: [electrostatica]
---

# pt

Um capacitor esférico é composto por uma esfera condutora de raio $R_1$, concêntrica com uma casca condutora esférica de raio $R_2$ e espessura desprezível, com $R_1<R_2$. O condutor interno possui carga $+Q$ e o externo possui carga $-Q$.

(a) Calcule o campo elétrico e a densidade de energia em função de $r$, onde $r$ é a distância radial a partir do centro dos condutores, para qualquer $r$.

(b) Determine a capacitância $C$ do capacitor.

(c) Calcule a energia do campo elétrico armazenada em uma casca esférica de raio $r$, espessura $dr$ e volume $4\pi r^2dr$, localizada entre os condutores. Integre a expressão obtida para encontrar a energia total armazenada entre os condutores. Dê sua resposta em termos da carga $Q$ e da capacitância $C$.

# es

Un capacitor esférico está formado por una esfera conductora de radio $R_1$, concéntrica con una cáscara conductora esférica de radio $R_2$ y espesor despreciable, con $R_1<R_2$. El conductor interno tiene carga $+Q$ y el externo tiene carga $-Q$.

(a) Calcula el campo eléctrico y la densidad de energía en función de $r$, donde $r$ es la distancia radial desde el centro de los conductores, para cualquier $r$.

(b) Determina la capacitancia $C$ del capacitor.

(c) Calcula la energía del campo eléctrico almacenada en una cáscara esférica de radio $r$, espesor $dr$ y volumen $4\pi r^2dr$, situada entre los conductores. Integra la expresión obtenida para encontrar la energía total almacenada entre los conductores. Da tu respuesta en términos de la carga $Q$ y de la capacitancia $C$.

# pistas

(a) Aplica la ley de Gauss en las tres regiones. La densidad de energía es $u=\epsilon_0E^2/2$.

(b) Integra el campo entre $R_1$ y $R_2$ para hallar la diferencia de potencial.

(c) Multiplica $u(r)$ por el volumen de la cáscara y compara la integral con el resultado de (b).

# resultados

(a) Entre los conductores, $R_1<r<R_2$, el campo es radial hacia fuera:

- $E=\dfrac Q{4\pi\epsilon_0r^2}$
- $u=\dfrac{Q^2}{32\pi^2\epsilon_0r^4}$

Para $r<R_1$ y $r>R_2$, $E=0$ y $u=0$.

(b) $C=\dfrac{4\pi\epsilon_0R_1R_2}{R_2-R_1}$

(c) $dU=\dfrac{Q^2}{8\pi\epsilon_0r^2}\,dr$ y $U=\dfrac{Q^2}{2C}$

# solución

(a) **Ley de Gauss.** Por simetría el campo es radial. En una esfera de radio $r$:

$$E\cdot4\pi r^2=\frac{q_{int}}{\epsilon_0}$$

**Región $r<R_1$.** Es el interior de un conductor en equilibrio:

$$E=0$$

**Región $R_1<r<R_2$.** La carga encerrada es $+Q$:

$$E=\frac Q{4\pi\epsilon_0r^2}$$

**Región $r>R_2$.** La carga encerrada es $Q-Q=0$:

$$E=0$$

**Densidad de energía.** Es $u=\epsilon_0E^2/2$, así que solo hay energía entre los conductores:

$$u=\frac{\epsilon_0}2\bigg(\frac Q{4\pi\epsilon_0r^2}\bigg)^2=\frac{Q^2}{32\pi^2\epsilon_0r^4}$$

(b) **Diferencia de potencial.**

$$V=\int_{R_1}^{R_2}\frac Q{4\pi\epsilon_0r^2}\,dr=\frac Q{4\pi\epsilon_0}\bigg(\frac1{R_1}-\frac1{R_2}\bigg)$$

**Capacitancia.** Con $C=Q/V$:

$$C=\frac{4\pi\epsilon_0R_1R_2}{R_2-R_1}$$

(c) **Una cáscara.**

$$dU=u\cdot4\pi r^2dr=\frac{Q^2}{8\pi\epsilon_0r^2}\,dr$$

**Energía total.**

$$U=\int_{R_1}^{R_2}\frac{Q^2}{8\pi\epsilon_0r^2}\,dr=\frac{Q^2}{8\pi\epsilon_0}\cdot\frac{R_2-R_1}{R_1R_2}$$

De (b), $\dfrac{R_2-R_1}{R_1R_2}=\dfrac{4\pi\epsilon_0}C$:

$$U=\frac{Q^2}{2C}$$

Es el trabajo necesario para cargar el capacitor: toda la energía está en el campo.
