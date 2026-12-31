---
title: Gas de van der Waals desde la función de partición
topics: [ensembles, potenciales]
---

# pt

A função de partição de um gás monoatômico de $N$ partículas interagentes pode ser escrita como:

$$Z=\bigg(\frac{V-Nb}N\bigg)^N\bigg(\frac{mk_BT}{2\pi\hbar^2}\bigg)^{\frac{3N}2}\allowbreak\exp\bigg(\frac{N^2a}{Vk_BT}\bigg),$$

onde $a$ e $b$ são constantes positivas e $m$ a massa da partícula.

(a) Determine a energia livre de Helmholtz do gás.

(b) Determine a equação de estado desse gás, em termos da pressão, do volume específico $v=V/N$, da temperatura e de constantes.

(c) Determine a energia interna específica $u=U/N$ do gás.

(d) Considere que o gás sofra um processo de expansão livre no qual seu volume inicial $V$ é duplicado no interior de um recipiente feito de paredes adiabáticas. Calcule a variação da temperatura absoluta que ocorre no processo.

# es

La función de partición de un gas monoatómico de $N$ partículas que interactúan se puede escribir como

$$Z=\bigg(\frac{V-Nb}N\bigg)^N\bigg(\frac{mk_BT}{2\pi\hbar^2}\bigg)^{\frac{3N}2}\allowbreak\exp\bigg(\frac{N^2a}{Vk_BT}\bigg),$$

donde $a$ y $b$ son constantes positivas y $m$ es la masa de la partícula.

(a) Determina la energía libre de Helmholtz del gas.

(b) Determina la ecuación de estado de ese gas en términos de la presión, del volumen específico $v=V/N$, de la temperatura y de constantes.

(c) Determina la energía interna específica $u=U/N$ del gas.

(d) Considera que el gas sufre una expansión libre en la que su volumen inicial $V$ se duplica dentro de un recipiente de paredes adiabáticas. Calcula la variación de la temperatura absoluta en el proceso.

# pistas

(a) $F=-k_BT\ln Z$.

(b) $P=-\dfrac{\partial F}{\partial V}$ a $T$ y $N$ constantes. Divide todo entre $N$.

(c) $U=k_BT^2\,\dfrac{\partial\ln Z}{\partial T}$.

(d) ¿Qué valen $Q$ y $W$ en una expansión libre? Entonces $u$ no cambia.

# resultados

(a) $\begin{aligned}F={}&-Nk_BT\ln\frac{V-Nb}N\\&-\frac{3N}2k_BT\ln\frac{mk_BT}{2\pi\hbar^2}-\frac{N^2a}V\end{aligned}$

(b) $\bigg(P+\dfrac a{v^2}\bigg)(v-b)=k_BT$

(c) $u=\dfrac32k_BT-\dfrac av$

(d) $\Delta T=-\dfrac{Na}{3k_BV}$, el gas se enfría

# solución

(a) **Logaritmo de $Z$.** Los productos pasan a sumas:

$$\begin{aligned}\ln Z={}&N\ln\frac{V-Nb}N\\&+\frac{3N}2\ln\frac{mk_BT}{2\pi\hbar^2}+\frac{N^2a}{Vk_BT}\end{aligned}$$

**Energía libre.** $F=-k_BT\ln Z$:

$$\begin{aligned}F={}&-Nk_BT\ln\frac{V-Nb}N\\&-\frac{3N}2k_BT\ln\frac{mk_BT}{2\pi\hbar^2}-\frac{N^2a}V\end{aligned}$$

(b) **Presión.**

$$P=-\frac{\partial F}{\partial V}=\frac{Nk_BT}{V-Nb}-\frac{N^2a}{V^2}$$

**Volumen específico.** Con $V=Nv$ se cancela $N$:

$$P=\frac{k_BT}{v-b}-\frac a{v^2}$$

$$\bigg(P+\frac a{v^2}\bigg)(v-b)=k_BT$$

Es la ecuación de van der Waals: $b$ es el volumen que ocupa cada partícula y $a$ mide la atracción entre ellas.

(c) **Energía interna.** Solo dos términos de $\ln Z$ dependen de $T$:

$$\frac{\partial\ln Z}{\partial T}=\frac{3N}{2T}-\frac{N^2a}{Vk_BT^2}$$

$$U=k_BT^2\,\frac{\partial\ln Z}{\partial T}=\frac32Nk_BT-\frac{N^2a}V$$

$$u=\frac32k_BT-\frac av$$

(d) **Energía constante.** Las paredes son adiabáticas, $Q=0$, y el gas no empuja nada, $W=0$. Entonces $u$ no cambia cuando $v$ pasa a $2v$:

$$\frac32k_BT_i-\frac av=\frac32k_BT_f-\frac a{2v}$$

$$\Delta T=T_f-T_i=-\frac a{3k_Bv}=-\frac{Na}{3k_BV}$$

El gas se enfría: al separarse, las partículas gastan energía cinética contra su atracción. En un gas ideal, $a=0$ y $\Delta T=0$.
