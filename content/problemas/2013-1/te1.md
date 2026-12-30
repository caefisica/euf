---
title: Dos gases separados por una pared móvil
topics: [procesos, entropia]
---

# pt

Um cilindro de paredes externas impermeáveis, rígidas e adiabáticas, fechado em ambas as extremidades, é munido de uma parede de separação interna impermeável, móvel, adiabática e ideal (sem fricção), que o divide em dois compartimentos (A e B). Cada um deles é preenchido com um mol de um gás ideal monoatômico. Inicialmente a pressão, o volume e a temperatura $(P_0,V_0,T_0)$ são idênticos em ambos os lados da parede interna. Uma certa quantidade de calor é introduzida de forma quase-estática no compartimento A até que sua pressão atinja o valor $P_A=32P_0$.

(a) A partir das equações de estado do gás ideal monoatômico $U=\frac32NRT=\frac32PV$ e de sua entropia $S/N=\frac32R\ln T+R\ln V+$ constante, demonstre que, ao longo de um processo isentrópico em um sistema fechado, $P^3V^5=$ constante.

(b) Obtenha os volumes finais $V_A$ e $V_B$ dos dois compartimentos em termos do volume inicial $V_0$.

(c) Obtenha as temperaturas finais $T_A$ e $T_B$ dos dois compartimentos em termos da temperatura inicial $T_0$, verificando que $T_A=15T_B$.

(d) Obtenha as variações de entropia do gás nos dois compartimentos, $\Delta S_A$ e $\Delta S_B$. Qual é o sinal da variação da entropia total do sistema?

# es

Un cilindro de paredes externas impermeables, rígidas y adiabáticas, cerrado en ambos extremos, tiene una pared de separación interna impermeable, móvil, adiabática e ideal (sin fricción), que lo divide en dos compartimentos (A y B). Cada uno contiene un mol de un gas ideal monoatómico. Inicialmente la presión, el volumen y la temperatura $(P_0,V_0,T_0)$ son idénticos a ambos lados de la pared interna. Se introduce cierta cantidad de calor de forma cuasiestática en el compartimento A hasta que su presión alcanza el valor $P_A=32P_0$.

(a) A partir de las ecuaciones de estado del gas ideal monoatómico $U=\frac32NRT=\frac32PV$ y de su entropía $S/N=\frac32R\ln T+R\ln V+$ constante, demuestra que, a lo largo de un proceso isentrópico en un sistema cerrado, $P^3V^5=$ constante.

(b) Obtén los volúmenes finales $V_A$ y $V_B$ de los dos compartimentos en términos del volumen inicial $V_0$.

(c) Obtén las temperaturas finales $T_A$ y $T_B$ de los dos compartimentos en términos de la temperatura inicial $T_0$, y verifica que $T_A=15T_B$.

(d) Obtén las variaciones de entropía del gas en los dos compartimentos, $\Delta S_A$ y $\Delta S_B$. ¿Cuál es el signo de la variación de la entropía total del sistema?

# pistas

(a) Con $S$ y $N$ constantes, $T^{3/2}V$ es constante. Reemplaza $T$ por $PV/NR$.

(b) La pared se mueve sin fricción, así que las dos presiones son iguales. B no recibe calor.

(c) Usa $PV=RT$ en cada compartimento.

(d) Aplica la expresión de la entropía entre los estados inicial y final.

# resultados

(a) Tu respuesta debe incluir el paso $T^{3/2}V=$ constante.

(b) $V_A=\dfrac{15}8V_0$ y $V_B=\dfrac{V_0}8$

(c) $T_A=60\,T_0$ y $T_B=4\,T_0$

(d) $\Delta S_A=R\bigg(\dfrac32\ln60+\ln\dfrac{15}8\bigg)\approx6{,}8R$ y $\Delta S_B=0$

La entropía total aumenta.

# solución

(a) **Entropía constante.** Con $S$ y $N$ fijos:

$$\frac32R\ln T+R\ln V=\text{constante}$$

$$R\ln\big(T^{3/2}V\big)=\text{constante}\;\Rightarrow\;T^{3/2}V=\text{constante}$$

**En términos de $P$ y $V$.** De las dos formas de $U$, $T=PV/NR$. $NR$ es constante:

$$(PV)^{3/2}V=\text{constante}$$

Al elevar al cuadrado:

$$P^3V^5=\text{constante}$$

(b) **Presión en B.** La pared se mueve sin fricción y el proceso es cuasiestático, así que las presiones se igualan en todo momento:

$$P_B=P_A=32P_0$$

**Volumen de B.** Sus paredes son adiabáticas y el proceso es cuasiestático: es isentrópico. Por (a):

$$P_0^3V_0^5=(32P_0)^3V_B^5$$

$$V_B=\frac{V_0}{32^{3/5}}=\frac{V_0}{2^3}=\frac{V_0}8$$

**Volumen de A.** El volumen total es fijo:

$$V_A=2V_0-\frac{V_0}8=\frac{15}8V_0$$

(c) Con un mol en cada lado, $T/T_0=PV/P_0V_0$:

$$T_A=32\cdot\frac{15}8\,T_0=60\,T_0$$

$$T_B=32\cdot\frac18\,T_0=4\,T_0$$

$$\frac{T_A}{T_B}=\frac{60}4=15$$

(d) **Compartimento B.** Es isentrópico:

$$\Delta S_B=0$$

**Compartimento A.** Con $N=1$ mol:

$$\Delta S_A=\frac32R\ln\frac{T_A}{T_0}+R\ln\frac{V_A}{V_0}$$

$$\Delta S_A=R\bigg(\frac32\ln60+\ln\frac{15}8\bigg)\approx6{,}8R$$

**Total.**

$$\Delta S=\Delta S_A+\Delta S_B\approx6{,}8R>0$$

La entropía aumenta porque el sistema recibe calor.
