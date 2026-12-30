---
title: Un capacitor con una resistencia en paralelo
topics: [circuitos]
---

# pt

Considere o circuito representado na figura. Inicialmente, o capacitor está descarregado. No instante $t=0$ a chave $S_1$ é fechada.

![Circuito: a bateria V, a chave S1 e o resistor R2 em série com o par em paralelo formado pelo resistor R1 e o capacitor C1.](em1-circuito.svg)

(a) Quais são os valores da corrente que passa pelo resistor de resistência $R_1$ em $t=0$ e após um longo tempo?

(b) Qual é a carga no capacitor de capacitância $C_1$ após um longo tempo?

(c) Faça três gráficos esquemáticos das diferenças de potencial como funções do tempo entre as extremidades dos resistores de resistências $R_1$ e $R_2$ e do capacitor de capacitância $C_1$ a partir de $t=0$, indicando claramente os valores máximos e mínimos.

(d) Depois de permanecer ligada por um longo tempo, a chave $S_1$ é desligada em $t=t_d$. Quanto tempo então decorre para que a carga do capacitor caia para uma fração $1/e$ do seu valor em $t=t_d$? ($e\approx2{,}718$ é a base dos logaritmos naturais)

# es

Considera el circuito de la figura. Al principio, el capacitor está descargado. En el instante $t=0$ se cierra el interruptor $S_1$.

![Circuito: la batería V, el interruptor S1 y la resistencia R2 en serie con el par en paralelo formado por la resistencia R1 y el capacitor C1.](em1-circuito.svg)

(a) ¿Qué corriente pasa por la resistencia $R_1$ en $t=0$ y después de mucho tiempo?

(b) ¿Cuál es la carga del capacitor $C_1$ después de mucho tiempo?

(c) Haz tres gráficos esquemáticos de las diferencias de potencial entre los extremos de las resistencias $R_1$ y $R_2$ y del capacitor $C_1$ como funciones del tiempo a partir de $t=0$. Indica con claridad los valores máximos y mínimos.

(d) Después de estar cerrado mucho tiempo, el interruptor $S_1$ se abre en $t=t_d$. ¿Cuánto tiempo pasa hasta que la carga del capacitor cae a una fracción $1/e$ de su valor en $t=t_d$? ($e\approx2{,}718$ es la base de los logaritmos naturales)

# pistas

(a) $R_1$ y $C_1$ tienen siempre el mismo voltaje. ¿Cuánto vale cuando $C_1$ está descargado? ¿Qué corriente pasa por $C_1$ cuando ya está cargado?

(b) Usa el voltaje final de $R_1$.

(c) Los tres voltajes van de su valor inicial al final de forma exponencial, y $V_{R_1}+V_{R_2}=V$ en todo momento.

(d) Con el interruptor abierto, ¿por dónde se puede descargar $C_1$?

# resultados

(a) En $t=0$ es cero. Después de mucho tiempo, $I_1=\dfrac{V}{R_1+R_2}$.

(b) $Q=\dfrac{R_1}{R_1+R_2}\,C_1V$

(c) Tus gráficos deben mostrar $V_{R_1}$ y $V_{C_1}$ iguales, subiendo desde $0$, y $V_{R_2}$ bajando desde $V$.

![Dos gráficos. Arriba, el voltaje de R1 y de C1 sube desde cero hasta V R1/(R1+R2). Abajo, el voltaje de R2 baja desde V hasta V R2/(R1+R2).](em1-voltajes.svg)

(d) $\Delta t=R_1C_1$

# solución

(a) **En $t=0$.** El capacitor está descargado y su voltaje es cero. $R_1$ está en paralelo con él, así que tampoco tiene voltaje:

$$I_1(0)=0$$

Toda la corriente, $V/R_2$, entra en el capacitor.

**Después de mucho tiempo.** El capacitor está cargado y no deja pasar corriente. La misma corriente recorre $R_2$ y $R_1$, que quedan en serie:

$$I_1(\infty)=\frac{V}{R_1+R_2}$$

(b) El voltaje del capacitor es el de $R_1$:

$$V_{C_1}=R_1I_1(\infty)=\frac{R_1}{R_1+R_2}V$$

$$Q=C_1V_{C_1}=\frac{R_1}{R_1+R_2}\,C_1V$$

(c) **Ecuación.** Sea $u$ el voltaje común de $R_1$ y $C_1$. La corriente de $R_2$ se reparte entre los dos:

$$\frac{V-u}{R_2}=\frac{u}{R_1}+C_1\frac{du}{dt}$$

Agrupamos los términos con $u$:

$$C_1\frac{du}{dt}+\frac{R_1+R_2}{R_1R_2}\,u=\frac{V}{R_2}$$

**Solución.** Con $u(0)=0$:

$$u=\frac{R_1V}{R_1+R_2}\left(1-e^{-t/\tau}\right)$$

$$\tau=\frac{R_1R_2}{R_1+R_2}\,C_1$$

**Los tres voltajes.** $V_{R_1}=V_{C_1}=u$ y $V_{R_2}=V-u$:

- $V_{R_1}$ y $V_{C_1}$: mínimo $0$, máximo $\dfrac{R_1V}{R_1+R_2}$
- $V_{R_2}$: máximo $V$, mínimo $\dfrac{R_2V}{R_1+R_2}$

![Dos gráficos. Arriba, el voltaje de R1 y de C1 sube desde cero hasta V R1/(R1+R2). Abajo, el voltaje de R2 baja desde V hasta V R2/(R1+R2).](em1-voltajes.svg)

(d) Con el interruptor abierto no hay corriente por $R_2$. El capacitor se descarga solo por $R_1$:

$$\frac{dq}{dt}=-\frac{q}{R_1C_1}$$

$$q=Q\,e^{-(t-t_d)/(R_1C_1)}$$

La carga cae a $Q/e$ cuando el exponente vale $-1$:

$$\Delta t=R_1C_1$$

Este tiempo es mayor que el $\tau$ de la carga, porque ahora $R_2$ no interviene.
