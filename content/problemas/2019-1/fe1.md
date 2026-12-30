---
title: Partículas de dos niveles y temperatura negativa
topics: [ensembles, entropia]
---

# pt

Um sistema de $N$ partículas distinguíveis não interagentes é descrito pelo hamiltoniano

$$H=\sum_{i=1}^N\varepsilon_i.$$

A energia de cada partícula $\varepsilon_i$ só pode assumir dois valores: $\varepsilon_i=0$ ou $\varepsilon_i=\Delta>0$. Portanto, cada microestado do sistema é descrito pelo conjunto de valores $(\varepsilon_1,\varepsilon_2,\dots,\varepsilon_N)$.

(a) Se o sistema possui energia total $E$, que é um múltiplo inteiro de $\Delta$, o número total de microestados possíveis é

$$\Omega(E,N)=\frac{N!}{(E/\Delta)!(N-E/\Delta)!}.$$

Com base no postulado fundamental da mecânica estatística, qual é a probabilidade de se encontrar o sistema em um microestado específico?

(b) Calcule a entropia por partícula do sistema $s=S/N$ como função da energia por partícula $u=E/N$ no regime $N\gg1$. Utilize a aproximação $\ln N!\approx N\ln N-N$, válida para $N\gg1$.

(c) Determine a temperatura do sistema como função de $u$. Existe algum intervalo de valores de $u$ em que a temperatura é negativa?

(d) Calcule o calor específico do sistema. Existe algum regime em que o calor específico é negativo?

# es

Un sistema de $N$ partículas distinguibles que no interactúan está descrito por el hamiltoniano

$$H=\sum_{i=1}^N\varepsilon_i.$$

La energía de cada partícula, $\varepsilon_i$, solo puede tomar dos valores: $\varepsilon_i=0$ o $\varepsilon_i=\Delta>0$. Cada microestado del sistema queda descrito por el conjunto de valores $(\varepsilon_1,\varepsilon_2,\dots,\varepsilon_N)$.

(a) Si el sistema tiene energía total $E$, un múltiplo entero de $\Delta$, el número total de microestados posibles es

$$\Omega(E,N)=\frac{N!}{(E/\Delta)!(N-E/\Delta)!}.$$

Según el postulado fundamental de la mecánica estadística, ¿cuál es la probabilidad de encontrar el sistema en un microestado específico?

(b) Calcula la entropía por partícula del sistema, $s=S/N$, en función de la energía por partícula, $u=E/N$, para $N\gg1$. Usa la aproximación $\ln N!\approx N\ln N-N$, válida para $N\gg1$.

(c) Determina la temperatura del sistema en función de $u$. ¿Hay algún intervalo de valores de $u$ en el que la temperatura sea negativa?

(d) Calcula el calor específico del sistema. ¿Hay algún régimen en el que el calor específico sea negativo?

# pistas

(a) En un sistema aislado en equilibrio, todos los microestados accesibles son igual de probables.

(b) $S=k_B\ln\Omega$. Escribe todo con $x=u/\Delta$, la fracción de partículas excitadas.

(c) $\dfrac1T=\dfrac{\partial s}{\partial u}$. ¿Cuándo cambia de signo el logaritmo?

(d) Despeja $u(T)$ y deriva respecto a $T$.

# resultados

(a) $P=\dfrac1\Omega=\dfrac{(E/\Delta)!(N-E/\Delta)!}{N!}$

(b) $s=-k_B\big[x\ln x+(1-x)\ln(1-x)\big]$, con $x=\dfrac u\Delta$.

(c) $T=\dfrac\Delta{k_B\ln\left(\frac\Delta u-1\right)}$. Es negativa si $\dfrac\Delta2<u<\Delta$.

(d) $c=k_B\left(\dfrac\Delta{k_BT}\right)^2\dfrac{e^{\Delta/k_BT}}{(e^{\Delta/k_BT}+1)^2}$. Nunca es negativo, ni siquiera con $T<0$.

# solución

(a) El postulado dice que todos los microestados con la misma energía son igual de probables. Hay $\Omega$, así que cada uno tiene probabilidad:

$$P=\frac1{\Omega(E,N)}=\frac{(E/\Delta)!(N-E/\Delta)!}{N!}$$

(b) Llamamos $x=u/\Delta$. Entonces $E/\Delta=Nx$, y la entropía es $S=k_B\ln\Omega$:

$$\frac S{k_B}=\ln N!-\ln(Nx)!-\ln[N(1-x)]!$$

**Stirling.** Los términos lineales suman $-N+Nx+N(1-x)=0$. Quedan los logaritmos:

$$\begin{aligned}\frac S{k_B}={}&N\ln N-Nx\ln(Nx)\\&-N(1-x)\ln[N(1-x)]\end{aligned}$$

Separamos $\ln(Nx)=\ln N+\ln x$, y lo mismo con $1-x$. Los términos con $\ln N$ se cancelan:

$$s=\frac SN=-k_B\left[x\ln x+(1-x)\ln(1-x)\right]$$

Con $x=u/\Delta$:

$$\begin{aligned}s=-k_B\Big[&\frac u\Delta\ln\frac u\Delta\\&+\left(1-\frac u\Delta\right)\ln\left(1-\frac u\Delta\right)\Big]\end{aligned}$$

(c) **Temperatura.** Derivamos, con $\frac{\partial s}{\partial u}=\frac1\Delta\frac{ds}{dx}$:

$$\frac1T=\frac{\partial s}{\partial u}=-\frac{k_B}\Delta\left[\ln x-\ln(1-x)\right]$$

$$\frac1T=\frac{k_B}\Delta\ln\frac{1-x}x=\frac{k_B}\Delta\ln\left(\frac\Delta u-1\right)$$

$$T=\frac\Delta{k_B\ln\left(\frac\Delta u-1\right)}$$

**Signo.** El logaritmo es negativo si $\frac\Delta u-1<1$, es decir, si $u>\Delta/2$. La temperatura es negativa para $\frac\Delta2<u<\Delta$.

Ahí hay más partículas en el nivel alto que en el bajo. Darles más energía ordena el sistema, y la entropía baja.

(d) **Energía.** Despejamos $u$ de la parte (c):

$$\frac\Delta u-1=e^{\Delta/k_BT}\;\Rightarrow\;u=\frac\Delta{e^{\Delta/k_BT}+1}$$

**Calor específico.** Por partícula, es la derivada respecto a $T$:

$$c=\frac{du}{dT}=\frac{\Delta\,e^{\Delta/k_BT}}{(e^{\Delta/k_BT}+1)^2}\cdot\frac\Delta{k_BT^2}$$

$$c=k_B\left(\frac\Delta{k_BT}\right)^2\frac{e^{\Delta/k_BT}}{(e^{\Delta/k_BT}+1)^2}$$

**Signo.** $T$ aparece al cuadrado y las exponenciales son positivas. El calor específico nunca es negativo, tampoco con $T<0$.
