---
title: Osciladores que solo tienen niveles impares
topics: [ensembles, entropia]
---

# pt

Um sistema de $N$ osciladores quânticos unidimensionais, localizados e independentes está em equilíbrio com um reservatório térmico à temperatura $T$. As energias de cada oscilador são dadas por

$$E_n=\hbar\omega_0\left(n+\frac12\right),\quad n=1,3,5,7,\ldots$$

**Note que os valores assumidos por $n$ são apenas os naturais ímpares**.

(a) Obtenha uma expressão para a energia interna por oscilador $u$ como função da temperatura $T$. Qual é a expressão para $u$ no limite clássico $(\hbar\omega_0\ll k_BT)$? Esboce um gráfico de $u$ por $T$.

(b) Obtenha uma expressão para a entropia por oscilador $s$ como função da temperatura $T$. Qual é a expressão para $s$ no limite clássico? Esboce um gráfico de $s$ por $T$.

# es

Un sistema de $N$ osciladores cuánticos unidimensionales, localizados e independientes, está en equilibrio con un reservorio térmico a la temperatura $T$. Las energías de cada oscilador son

$$E_n=\hbar\omega_0\left(n+\frac12\right),\quad n=1,3,5,7,\ldots$$

**Fíjate en que $n$ solo toma valores naturales impares**.

(a) Obtén una expresión para la energía interna por oscilador $u$ en función de la temperatura $T$. ¿Cuál es la expresión de $u$ en el límite clásico $(\hbar\omega_0\ll k_BT)$? Dibuja la gráfica de $u$ en función de $T$.

(b) Obtén una expresión para la entropía por oscilador $s$ en función de la temperatura $T$. ¿Cuál es la expresión de $s$ en el límite clásico? Dibuja la gráfica de $s$ en función de $T$.

# pistas

(a) Escribe $n=2j+1$ con $j=0,1,2,\ldots$ La función de partición queda como una serie geométrica.

(b) Usa $s=(u-f)/T$, donde $f=-k_BT\ln Z_1$ es la energía libre por oscilador.

# resultados

(a) $u=\dfrac32\hbar\omega_0+\dfrac{2\hbar\omega_0}{e^{2\hbar\omega_0/k_BT}-1}$

En el límite clásico, $u\approx k_BT$.

Tu gráfica debe empezar horizontal en $\frac32\hbar\omega_0$ y acercarse por arriba a la recta $u=k_BT$.

![Gráfica de u contra T: empieza horizontal en tres medios de ħω0 y después sube y se acerca a la recta kB T.](fe1-energia.svg)

(b) $s=\dfrac{2\hbar\omega_0/T}{e^{2\hbar\omega_0/k_BT}-1}\allowbreak-k_B\ln\left(1-e^{-2\hbar\omega_0/k_BT}\right)$

En el límite clásico, $s\approx k_B\left[1+\ln\dfrac{k_BT}{2\hbar\omega_0}\right]$.

Tu gráfica debe empezar en cero, con tangente horizontal, y crecer sin límite, cada vez más despacio.

![Gráfica de s contra T: empieza en cero con tangente horizontal y crece cada vez más despacio.](fe1-entropia.svg)

# solución

(a) **Energías.** Con $n=2j+1$ y $j=0,1,2,\ldots$:

$$E_j=\hbar\omega_0\left(2j+\frac32\right)$$

**Función de partición.** Para un oscilador, con $\beta=1/k_BT$:

$$Z_1=\sum_{j=0}^\infty e^{-\beta E_j}=e^{-\frac32\beta\hbar\omega_0}\sum_{j=0}^\infty\left(e^{-2\beta\hbar\omega_0}\right)^j$$

Es una serie geométrica, y $\sum x^j=1/(1-x)$:

$$Z_1=\frac{e^{-\frac32\beta\hbar\omega_0}}{1-e^{-2\beta\hbar\omega_0}}$$

**Energía interna.** Los osciladores están localizados y son independientes, así que $Z=Z_1^N$ y la energía por oscilador es $u=-\partial\ln Z_1/\partial\beta$:

$$\ln Z_1=-\frac32\beta\hbar\omega_0-\ln\left(1-e^{-2\beta\hbar\omega_0}\right)$$

$$u=\frac32\hbar\omega_0+\frac{2\hbar\omega_0e^{-2\beta\hbar\omega_0}}{1-e^{-2\beta\hbar\omega_0}}$$

Multiplicamos arriba y abajo por $e^{2\beta\hbar\omega_0}$:

$$u=\frac32\hbar\omega_0+\frac{2\hbar\omega_0}{e^{2\hbar\omega_0/k_BT}-1}$$

**Límite clásico.** Si $\hbar\omega_0\ll k_BT$, usamos $e^\varepsilon-1\approx\varepsilon$ con $\varepsilon=2\hbar\omega_0/k_BT$:

$$u\approx\frac32\hbar\omega_0+k_BT\approx k_BT$$

Es el resultado de la equipartición. A esas temperaturas los niveles están muy juntos, y ya no importa que falten los pares.

**Más de cerca.** El siguiente término del desarrollo, $1/(e^\varepsilon-1)\approx1/\varepsilon-\frac12$, resta $\hbar\omega_0$. Queda $u\approx k_BT+\frac12\hbar\omega_0$, que está un poco por encima de la recta $k_BT$.

**Gráfica.** Cuando $T\to0$, la exponencial es enorme y $u\to\frac32\hbar\omega_0$, la energía del nivel más bajo. La curva sale horizontal y después se acerca a una recta de pendiente $k_B$.

![Gráfica de u contra T: empieza horizontal en tres medios de ħω0 y después sube y se acerca a la recta kB T.](fe1-energia.svg)

(b) **Entropía.** La energía libre por oscilador es $f=-k_BT\ln Z_1$, y $f=u-Ts$:

$$s=\frac{u-f}T=\frac uT+k_B\ln Z_1$$

Ponemos $u$ y $\ln Z_1$ de (a):

$$\begin{aligned}s={}&\frac{3\hbar\omega_0}{2T}+\frac{2\hbar\omega_0/T}{e^{2\hbar\omega_0/k_BT}-1}\\&-\frac{3\hbar\omega_0}{2T}-k_B\ln\left(1-e^{-2\hbar\omega_0/k_BT}\right)\end{aligned}$$

Los términos con $\frac32$ se cancelan:

$$s=\frac{2\hbar\omega_0/T}{e^{2\hbar\omega_0/k_BT}-1}\allowbreak-k_B\ln\left(1-e^{-2\hbar\omega_0/k_BT}\right)$$

**Límite clásico.** Con el mismo $\varepsilon=2\hbar\omega_0/k_BT\ll1$, el primer término es $k_B\varepsilon/(e^\varepsilon-1)\approx k_B$. En el segundo, $1-e^{-\varepsilon}\approx\varepsilon$:

$$s\approx k_B-k_B\ln\frac{2\hbar\omega_0}{k_BT}=k_B\left[1+\ln\frac{k_BT}{2\hbar\omega_0}\right]$$

**Gráfica.** Cuando $T\to0$, los dos términos tienden a cero de forma exponencial: $s\to0$, con tangente horizontal. Es la tercera ley de la termodinámica, porque solo queda ocupado el nivel más bajo. A temperaturas altas $s$ crece como $\ln T$, sin límite pero cada vez más despacio.

![Gráfica de s contra T: empieza en cero con tangente horizontal y crece cada vez más despacio.](fe1-entropia.svg)
