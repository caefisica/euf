---
title: Compresión isotérmica o adiabática
topics: [procesos]
---

# pt

A otimização de um processo termodinâmico envolve a avaliação de duas etapas consecutivas:

**(1)** A compressão de $n$ moles de um gás ideal diatômico ($\gamma=1{,}4$ e $C_V=5R/2$, onde $R=8{,}31$ J/mol·K é a constante universal dos gases), inicialmente à pressão $P_0=1{,}01\times10^5$ N/m², temperatura $T_0=330$ K e volume $V_0=1{,}00$ l, para um volume final de 100 ml.

**(2)** A subsequente exaustão de uma fração do gás para que sua pressão retorne ao valor inicial $P_0$, porém à temperatura de 300 K.

A avaliação consiste na comparação entre os casos em que a compressão (1) é isotérmica ou adiabática. Considere, se necessário, que $10^{1{,}3}\approx20$, $10^{1{,}4}\approx25$ e $10^{1{,}7}\approx50$.

(a) Para o caso isotérmico, determine a pressão logo após a compressão.

(b) Para o caso adiabático, determine a pressão logo após a compressão.

(c) Determine a fração do gás inicial que é liberada na etapa (2).

(d) Esboce as duas etapas de compressão (isotérmica e adiabática) em um diagrama $P\times V$ e determine em qual delas o trabalho realizado sobre o gás é menor.

# es

Para optimizar un proceso termodinámico se evalúan dos etapas consecutivas:

**(1)** La compresión de $n$ moles de un gas ideal diatómico ($\gamma=1{,}4$ y $C_V=5R/2$, donde $R=8{,}31$ J/mol·K es la constante universal de los gases), que empieza a la presión $P_0=1{,}01\times10^5$ N/m², la temperatura $T_0=330$ K y el volumen $V_0=1{,}00$ l, hasta un volumen final de 100 ml.

**(2)** La salida posterior de una fracción del gas, para que la presión vuelva al valor inicial $P_0$, pero a la temperatura de 300 K.

Se comparan los casos en que la compresión (1) es isotérmica o adiabática. Usa, si hace falta, $10^{1{,}3}\approx20$, $10^{1{,}4}\approx25$ y $10^{1{,}7}\approx50$.

(a) Para el caso isotérmico, determina la presión justo después de la compresión.

(b) Para el caso adiabático, determina la presión justo después de la compresión.

(c) Determina la fracción del gas inicial que se libera en la etapa (2).

(d) Dibuja las dos compresiones (isotérmica y adiabática) en un diagrama $P$-$V$ y determina en cuál de ellas es menor el trabajo realizado sobre el gas.

# pistas

(a) Con la temperatura fija, $PV$ no cambia.

(b) En la adiabática se conserva $PV^\gamma$. El volumen se divide entre 10.

(c) Compara los moles antes y después con $PV=nRT$. En la etapa (2) el volumen sigue siendo de 100 ml.

(d) El trabajo sobre el gas es el área bajo la curva. ¿Cuál de las dos sube más?

# resultados

(a) $P_1=10P_0=1{,}01\times10^6$ N/m²

(b) $P_1=10^{1{,}4}P_0\approx25P_0\approx2{,}5\times10^6$ N/m²

(c) Se libera el $89\,\%$ del gas, en los dos casos.

(d) El trabajo es menor en la isotérmica: unos $230$ J, contra unos $380$ J en la adiabática.

Tu gráfica debe tener las dos curvas desde el mismo punto $(V_0,P_0)$, con la adiabática por encima.

![Diagrama P-V: las dos compresiones parten del mismo punto, a volumen V0 y presión P0, y llegan a V0 sobre 10. La isotérmica termina en 10 P0 y la adiabática, por encima, en 25 P0.](te1-compresiones.svg)

# solución

(a) A temperatura constante, $PV$ se conserva:

$$P_1=P_0\frac{V_0}{V_1}=P_0\cdot\frac{1000\text{ ml}}{100\text{ ml}}=10P_0$$

$$P_1=1{,}01\times10^6\text{ N/m}^2$$

(b) En una adiabática reversible se conserva $PV^\gamma$:

$$P_1=P_0\left(\frac{V_0}{V_1}\right)^\gamma=10^{1{,}4}P_0\approx25P_0$$

$$P_1\approx2{,}5\times10^6\text{ N/m}^2$$

(c) **Antes.** Al inicio, los moles de gas son:

$$n=\frac{P_0V_0}{RT_0}$$

**Después.** Al terminar la etapa (2), quedan $n'$ moles en $V_1=V_0/10$, a la presión $P_0$ y a $T_2=300$ K:

$$n'=\frac{P_0V_1}{RT_2}$$

**Fracción que queda.** Dividimos:

$$\frac{n'}n=\frac{V_1}{V_0}\cdot\frac{T_0}{T_2}=\frac1{10}\cdot\frac{330}{300}=0{,}11$$

**Fracción liberada.** Es $1-0{,}11=0{,}89$, el $89\,\%$. Solo cuentan los estados inicial y final, que son iguales en los dos casos. Por eso no importa cómo fue la compresión.

(d) **Gráfica.** Las curvas parten del mismo punto. La adiabática sube más rápido, porque el gas se calienta al comprimirlo.

![Diagrama P-V: las dos compresiones parten del mismo punto, a volumen V0 y presión P0, y llegan a V0 sobre 10. La isotérmica termina en 10 P0 y la adiabática, por encima, en 25 P0.](te1-compresiones.svg)

El trabajo sobre el gas es el área bajo cada curva entre $V_1$ y $V_0$. La isotérmica queda por debajo, así que su trabajo es menor.

**Valor isotérmico.** Con $P_0V_0=101$ J:

$$W_{\text{iso}}=\int_{V_1}^{V_0}\frac{P_0V_0}V\,dV=P_0V_0\ln10$$

$$W_{\text{iso}}\approx101\cdot2{,}3\approx230\text{ J}$$

**Valor adiabático.** No entra calor, así que el trabajo es el aumento de la energía interna, $nC_V\Delta T$. Con $C_V=5R/2$ y $nRT=PV$:

$$W_{\text{ad}}=\frac52(P_1V_1-P_0V_0)$$

Aquí $P_1V_1\approx25P_0\cdot\dfrac{V_0}{10}=2{,}5P_0V_0$:

$$W_{\text{ad}}\approx\frac52\cdot1{,}5\cdot101\approx380\text{ J}$$
