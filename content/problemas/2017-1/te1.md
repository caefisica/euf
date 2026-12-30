---
title: Motor de Stirling
topics: [ciclos, procesos]
---

# pt

O motor de Stirling é uma máquina térmica cujo ciclo é composto por dois processos isotérmicos e dois processos isocóricos (isovolumétricos). Considere que 1 mol de um gás *monoatômico ideal* $(C_V=3R/2)$ atravesse um ciclo de Stirling formado pelos seguintes processos consecutivos: (1) compressão isotérmica até $1/3$ do volume inicial $V_0$ à temperatura $T_0$; (2) aquecimento a volume constante até o dobro da temperatura inicial $T_0$; (3) expansão isotérmica até o volume inicial $V_0$; (4) resfriamento isovolumétrico até a temperatura inicial $T_0$.

(a) Esboce o ciclo acima num diagrama $P\times V$ (pressão por volume).

(b) Determine a variação da energia interna do gás nos processos 1 e 2 em termos de $R$ e $T_0$.

(c) Determine o trabalho realizado pelo gás no processo 3 em termos de $R$ e $T_0$.

(d) Determine o rendimento dessa máquina.

# es

El motor de Stirling es una máquina térmica cuyo ciclo consta de dos procesos isotérmicos y dos isocóricos (isovolumétricos). Considera que 1 mol de un gas *monoatómico ideal* $(C_V=3R/2)$ recorre un ciclo de Stirling formado por estos procesos consecutivos: (1) compresión isotérmica hasta $1/3$ del volumen inicial $V_0$ a la temperatura $T_0$; (2) calentamiento a volumen constante hasta el doble de la temperatura inicial $T_0$; (3) expansión isotérmica hasta el volumen inicial $V_0$; (4) enfriamiento isovolumétrico hasta la temperatura inicial $T_0$.

(a) Esboza el ciclo en un diagrama $P\times V$ (presión contra volumen).

(b) Determina la variación de la energía interna del gas en los procesos 1 y 2 en términos de $R$ y $T_0$.

(c) Determina el trabajo realizado por el gas en el proceso 3 en términos de $R$ y $T_0$.

(d) Determina el rendimiento de esta máquina.

# pistas

(a) Calcula la presión en los cuatro vértices con $PV=RT$. Las isotermas son hipérbolas.

(b) La energía interna de un gas ideal solo depende de la temperatura.

(c) $W=\int P\,dV$ con $P=2RT_0/V$.

(d) Suma el trabajo de todo el ciclo y divídelo entre el calor que **entra**. ¿En qué procesos entra calor?

# resultados

(a) Tu esquema debe mostrar:

- dos isotermas, $T_0$ abajo y $2T_0$ arriba, unidas por dos verticales en $V_0/3$ y $V_0$
- sentido horario: se comprime por la isoterma de abajo y se expande por la de arriba
- presiones $P_0$, $3P_0$, $6P_0$ y $2P_0$, con $P_0=RT_0/V_0$

(b) $\Delta U_1=0$ y $\Delta U_2=\tfrac32RT_0$

(c) $W_3=2RT_0\ln3\approx2{,}2\,RT_0$

(d) $\eta=\dfrac{\ln3}{\frac32+2\ln3}\approx0{,}30$, sin regenerador

# solución

(a) **Vértices.** Con $P=RT/V$ y $P_0=RT_0/V_0$:

| Estado | $V$ | $T$ | $P$ |
|---|---|---|---|
| Inicial | $V_0$ | $T_0$ | $P_0$ |
| Tras 1 | $V_0/3$ | $T_0$ | $3P_0$ |
| Tras 2 | $V_0/3$ | $2T_0$ | $6P_0$ |
| Tras 3 | $V_0$ | $2T_0$ | $2P_0$ |

![Ciclo de Stirling en el plano P-V: isoterma T₀ de V₀ a V₀/3, vertical hasta 6P₀, isoterma 2T₀ de V₀/3 a V₀ y vertical hasta P₀, en sentido horario](te1-ciclo.svg)

(b) Para un gas ideal, $\Delta U=C_V\Delta T$.

**Proceso 1.** La temperatura no cambia:

$$\Delta U_1=0$$

**Proceso 2.** La temperatura pasa de $T_0$ a $2T_0$:

$$\Delta U_2=\frac32R(2T_0-T_0)=\frac32RT_0$$

(c) En la isoterma $2T_0$, $P=2RT_0/V$:

$$W_3=\int_{V_0/3}^{V_0}\frac{2RT_0}V\,dV$$

$$W_3=2RT_0\ln3\approx2{,}2\,RT_0$$

(d) **Trabajo del ciclo.** En los procesos 2 y 4 el volumen no cambia y no hay trabajo. En el proceso 1 el gas se comprime a $T_0$:

$$W_1=RT_0\ln\frac{V_0/3}{V_0}=-RT_0\ln3$$

$$W=W_1+W_3=RT_0\ln3$$

**Calor que entra.** Entra en el calentamiento 2 y en la expansión 3, donde $\Delta U_3=0$:

$$Q_2=\Delta U_2=\frac32RT_0$$

$$Q_3=W_3=2RT_0\ln3$$

En los procesos 1 y 4 el calor sale.

**Rendimiento.**

$$\eta=\frac W{Q_2+Q_3}=\frac{\ln3}{\frac32+2\ln3}\approx0{,}30$$

**Comprobación.** Es menor que el de Carnot entre las mismas temperaturas, $1-T_0/2T_0=0{,}5$. Un regenerador ideal, que guarda el calor de 4 para usarlo en 2, eliminaría $Q_2$ del denominador y alcanzaría ese 0,5. El enunciado no menciona ninguno.
