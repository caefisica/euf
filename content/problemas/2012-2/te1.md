---
title: Gas de fotones en una cavidad
topics: [procesos]
---

# pt

A radiação em uma cavidade ressonante pode ser vista como um gás de fótons cuja pressão sobre as paredes de uma cavidade de volume $V$ é dada por

$$P=\frac{aT^4}3,$$

onde $a$ é uma constante. A energia interna desse gás é dada pela equação $U=aT^4V$. Considere que inicialmente a temperatura da cavidade seja $T_0$ e seu volume $V_0$.

(a) Determine o trabalho realizado em um processo isotérmico no qual o volume da cavidade é duplicado. Forneça a resposta em termos de $T_0$, $V_0$ e da constante $a$ apenas.

(b) Determine o calor fornecido em um processo isotérmico no qual o volume da cavidade é duplicado. Forneça a resposta em termos de $T_0$, $V_0$ e da constante $a$ apenas.

(c) Usando a relação

$$dQ=\bigg(\frac{\partial U}{\partial T}\bigg)_VdT\allowbreak+\bigg[\bigg(\frac{\partial U}{\partial V}\bigg)_T+P\bigg]dV,$$

determine a equação que descreve um processo adiabático em termos das variáveis $V$ e $T$.

(d) Determine o trabalho realizado em um processo adiabático no qual o volume da cavidade é duplicado. Expresse o resultado em termos de $T_0$, $V_0$ e da constante $a$ apenas.

# es

La radiación en una cavidad resonante puede verse como un gas de fotones cuya presión sobre las paredes de una cavidad de volumen $V$ es

$$P=\frac{aT^4}3,$$

donde $a$ es una constante. La energía interna de ese gas es $U=aT^4V$. Considera que inicialmente la temperatura de la cavidad es $T_0$ y su volumen $V_0$.

(a) Determina el trabajo realizado en un proceso isotérmico en el que se duplica el volumen de la cavidad. Da la respuesta solo en términos de $T_0$, $V_0$ y la constante $a$.

(b) Determina el calor suministrado en un proceso isotérmico en el que se duplica el volumen de la cavidad. Da la respuesta solo en términos de $T_0$, $V_0$ y la constante $a$.

(c) Con la relación

$$dQ=\bigg(\frac{\partial U}{\partial T}\bigg)_VdT\allowbreak+\bigg[\bigg(\frac{\partial U}{\partial V}\bigg)_T+P\bigg]dV,$$

determina la ecuación que describe un proceso adiabático en términos de las variables $V$ y $T$.

(d) Determina el trabajo realizado en un proceso adiabático en el que se duplica el volumen de la cavidad. Expresa el resultado solo en términos de $T_0$, $V_0$ y la constante $a$.

# pistas

(a) La presión depende solo de $T$. ¿Cambia en una isoterma?

(b) A diferencia del gas ideal, $U$ cambia con el volumen aunque $T$ sea constante.

(c) Pon $dQ=0$ y separa las variables.

(d) Sin calor, $W=-\Delta U$. Halla antes la temperatura final con (c).

# resultados

(a) $W=\dfrac13aT_0^4V_0$

(b) $Q=\dfrac43aT_0^4V_0$

(c) $VT^3=$ constante

(d) $W=aT_0^4V_0\big(1-2^{-1/3}\big)\approx0{,}21\,aT_0^4V_0$

# solución

(a) **Presión constante.** $P$ depende solo de $T$, y $T=T_0$ en todo el proceso:

$$W=\int_{V_0}^{2V_0}P\,dV=\frac{aT_0^4}3\,(2V_0-V_0)$$

$$W=\frac13aT_0^4V_0$$

(b) **Energía interna.**

$$\Delta U=aT_0^4(2V_0)-aT_0^4V_0=aT_0^4V_0$$

**Primera ley.**

$$Q=\Delta U+W=\frac43aT_0^4V_0$$

La energía interna crece a temperatura constante porque se crean fotones para llenar el nuevo volumen.

(c) **Derivadas.**

$$\bigg(\frac{\partial U}{\partial T}\bigg)_V=4aT^3V,\qquad\bigg(\frac{\partial U}{\partial V}\bigg)_T=aT^4$$

**Proceso adiabático.** Con $dQ=0$:

$$4aT^3V\,dT+\frac43aT^4\,dV=0$$

Se divide entre $4aT^4V$:

$$\frac{dT}T+\frac13\frac{dV}V=0$$

$$\ln T+\frac13\ln V=\text{constante}\;\Rightarrow\;VT^3=\text{constante}$$

(d) **Temperatura final.**

$$V_0T_0^3=2V_0T_f^3\;\Rightarrow\;T_f=2^{-1/3}\,T_0$$

**Trabajo.** Con $Q=0$, $W=U_i-U_f$:

$$W=aT_0^4V_0-a\big(2^{-1/3}T_0\big)^4(2V_0)$$

$$W=aT_0^4V_0\big(1-2^{-4/3}\cdot2\big)$$

$$W=aT_0^4V_0\big(1-2^{-1/3}\big)\approx0{,}21\,aT_0^4V_0$$

Es menor que en la isoterma: al enfriarse, la presión baja.
