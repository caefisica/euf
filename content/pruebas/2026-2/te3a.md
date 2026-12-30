---
title: Trabajo isotérmico a partir de la energía libre de Helmholtz
topics: [potenciales, procesos]
paper: false
---
# pt
Para 1 mol de um gás ideal de capacidade térmica a volume constante $C_v$, a energia livre de Helmholtz $F(T,V)$ é dada por:

$$\begin{aligned}F(T,V)={}&C_vT\left[1-\ln\left(\frac{T}{T_0}\right)\right]\\&-RT\ln\left(\frac{V}{V_0}\right)-TS_0,\end{aligned}$$

onde $T_0$, $S_0$ e $V_0$ denotam valores constantes. O gás é submetido a uma expansão isotérmica reversível à temperatura $T$, alterando seu volume de $V_1$ para $5V_1$. O trabalho $W$ realizado pelo gás ao longo do processo acima vale

- [x] $W=RT\ln5$
- [ ] $W=-RT\ln5$
- [ ] $W=C_vT\ln5$
- [ ] $W=-C_vT\ln5$
- [ ] $W=0$

# es
Para 1 mol de un gas ideal con capacidad térmica a volumen constante $C_v$, la energía libre de Helmholtz $F(T,V)$ es:

$$\begin{aligned}F(T,V)={}&C_vT\left[1-\ln\left(\frac{T}{T_0}\right)\right]\\&-RT\ln\left(\frac{V}{V_0}\right)-TS_0,\end{aligned}$$

donde $T_0$, $S_0$ y $V_0$ son constantes. El gas tiene una expansión isotérmica reversible a la temperatura $T$, en la que su volumen pasa de $V_1$ a $5V_1$. El trabajo $W$ realizado por el gas en este proceso es

# pistas
1. $\dd F=-S\,\dd T-P\,\dd V$. ¿Qué queda cuando $T$ es constante?
2. En un proceso isotérmico reversible, el trabajo del gas es $W=-\Delta F$.
3. Al restar $F$ en los dos volúmenes, todo lo que solo depende de $T$ se cancela.

# errores
1. Es $\Delta F$, o el trabajo que recibe el gas. El gas se expande, así que el trabajo que él realiza es positivo.
2. Toma el coeficiente del término con $\ln T$. El volumen aparece multiplicado por $R$, no por $C_v$.
3. Junta los dos errores: el coeficiente $C_v$ no acompaña al volumen y el signo de una expansión es positivo.
4. Es cero el cambio de energía interna, porque $T$ no cambia. El trabajo no: lo paga el calor que entra del reservorio.

# solución
La diferencial de la energía libre de Helmholtz es $\dd F=-S\,\dd T-P\,\dd V$. A temperatura constante, $\dd F=-P\,\dd V$, y al integrar:

$$W=\int P\,\dd V=-\Delta F$$

**Cambio de $F$.** Los términos que solo dependen de $T$ son iguales al inicio y al final, y se cancelan. Queda el del volumen:

$$\Delta F=-RT\ln\frac{5V_1}{V_0}+RT\ln\frac{V_1}{V_0}=-RT\ln5$$

**Trabajo.**

$$W=-\Delta F=RT\ln5$$

**Comprobación.** De $F$ sale la presión: $P=-(\partial F/\partial V)_T=RT/V$, la ley del gas ideal. Al integrarla de $V_1$ a $5V_1$ se llega al mismo $RT\ln5$.
