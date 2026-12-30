---
title: Expansión libre y compresión adiabática
topics: [procesos, entropia]
---

# pt

A figura abaixo ilustra dois compartimentos separados por uma válvula. O compartimento da esquerda, de volume $V_0$, contém 2 moles de um gás ideal na pressão $P_0$. O compartimento da direita, de volume $4V_0$, está inicialmente vazio. Ao abrir a válvula, o gás sofre uma expansão livre (adiabática e sem realização de trabalho) e passa a ocupar os dois compartimentos.

![Compartimento de volume V0 ligado por uma válvula a um cilindro de volume 4V0, fechado por um êmbolo.](te1-valvula.svg)

| Gás | $\gamma=c_P/c_V$ |
| --- | --- |
| Monoatômico | 1,67 |
| Diatômico | 1,40 |
| Poliatômico | 1,30 |

(a) Qual é a pressão do gás após a expansão livre?

(b) Determine a variação da entropia do gás no processo de expansão livre.

(c) Após a expansão livre, o gás é comprimido num processo adiabático e quase-estático até o volume inicial $V_0$. Ao final desse processo, a pressão do gás é $P=5^{2/5}P_0$. O gás é monoatômico, diatômico ou poliatômico?

(d) Determine a razão $U_f/U_i$ entre a energia interna final, $U_f$ (após a compressão), e a inicial, $U_i$ (antes da expansão livre).

# es

La figura muestra dos compartimientos separados por una válvula. El de la izquierda, de volumen $V_0$, contiene 2 moles de un gas ideal a la presión $P_0$. El de la derecha, de volumen $4V_0$, está inicialmente vacío. Al abrir la válvula, el gas sufre una expansión libre (adiabática y sin realizar trabajo) y pasa a ocupar los dos compartimientos.

![Compartimiento de volumen V0 unido por una válvula a un cilindro de volumen 4V0, cerrado por un émbolo.](te1-valvula.svg)

| Gas | $\gamma=c_P/c_V$ |
| --- | --- |
| Monoatómico | 1,67 |
| Diatómico | 1,40 |
| Poliatómico | 1,30 |

(a) ¿Cuál es la presión del gas después de la expansión libre?

(b) Determina la variación de la entropía del gas en la expansión libre.

(c) Después de la expansión libre, el gas se comprime en un proceso adiabático y cuasiestático hasta el volumen inicial $V_0$. Al final, la presión del gas es $P=5^{2/5}P_0$. ¿El gas es monoatómico, diatómico o poliatómico?

(d) Determina la razón $U_f/U_i$ entre la energía interna final, $U_f$ (después de la compresión), y la inicial, $U_i$ (antes de la expansión libre).

# pistas

(a) Sin calor ni trabajo, ¿qué le pasa a la temperatura de un gas ideal?

(b) La entropía es función de estado: calcúlala por una isoterma reversible entre los mismos estados.

(c) $PV^\gamma$ es constante en la compresión. Empieza en $5V_0$, con la presión de (a).

(d) La energía interna de un gas ideal es proporcional a $T$, y el volumen final es igual al inicial.

# resultados

(a) $P=\dfrac{P_0}5$

(b) $\Delta S=2R\ln5\approx27\text{ J}/\text{K}$

(c) Diatómico: $\gamma=\dfrac75=1{,}40$.

(d) $\dfrac{U_f}{U_i}=5^{2/5}\approx1{,}9$

# solución

(a) En la expansión libre $Q=0$ y $W=0$, así que $\Delta U=0$. En un gas ideal, $U$ depende solo de $T$: la temperatura no cambia. El volumen pasa de $V_0$ a $5V_0$:

$$P_0V_0=P\cdot5V_0$$

$$P=\frac{P_0}5$$

(b) El proceso es irreversible, pero la entropía depende solo de los estados inicial y final. Los unimos con una isoterma reversible, donde $dQ=P\,dV$:

$$\Delta S=\int_{V_0}^{5V_0}\frac PT\,dV=nR\int_{V_0}^{5V_0}\frac{dV}V$$

$$\Delta S=2R\ln5\approx2\cdot8{,}3\cdot1{,}61\approx27\text{ J}/\text{K}$$

La entropía aumenta aunque no entre calor, como corresponde a un proceso irreversible en un gas aislado.

(c) En la compresión adiabática y cuasiestática, $PV^\gamma$ es constante:

$$\frac{P_0}5\,(5V_0)^\gamma=P\,V_0^\gamma$$

$$P=5^{\gamma-1}P_0$$

Comparamos con $P=5^{2/5}P_0$:

$$\gamma-1=\frac25\;\Rightarrow\;\gamma=1{,}40$$

Según la tabla, el gas es diatómico.

(d) $U=nc_VT$, así que $U_f/U_i=T_f/T_i$. El volumen es $V_0$ en los dos estados, y entonces $T$ es proporcional a $P$:

$$\frac{U_f}{U_i}=\frac{T_f}{T_i}=\frac{5^{2/5}P_0}{P_0}=5^{2/5}\approx1{,}9$$

El aumento viene del trabajo hecho sobre el gas en la compresión.
