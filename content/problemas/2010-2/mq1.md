---
title: Superposición de dos estados del oscilador armónico
topics: [oscilador, evolucion]
---

# pt

Considere uma partícula de massa $m$ na presença de um potencial harmônico $V(x)=\frac12m\omega^2x^2$, onde $\omega$ é a frequência angular do oscilador e $x$ é a coordenada da partícula (1-dim).

(a) São dadas as funções de onda estacionárias correspondentes ao estado fundamental $\psi_0$ e ao primeiro estado excitado $\psi_1$:

$$\psi_0(x)=A\exp\bigg(-\frac{m\omega}{2\hbar}x^2\bigg),$$

$$\psi_1(x)=B\,x\exp\bigg(-\frac{m\omega}{2\hbar}x^2\bigg),$$

onde $A$ e $B$ são constantes de normalização. Calcule $A$ e $B$ supondo que as funções de onda sejam reais.

(b) Seja $E_0$ a energia do estado fundamental. Sabemos que $E_1=E_0+\hbar\omega$ para o primeiro estado excitado, já que o quantum de energia do oscilador é $\hbar\omega$. Usando a equação de Schrödinger, encontre a energia $E_0$.

(c) Para os estados estacionários, o valor médio da posição $\langle x\rangle$ é sempre nulo. Construa uma função de onda não estacionária como combinação linear de $\psi_0$ e $\psi_1$ com coeficientes reais, tal que o valor médio $\langle x\rangle$ seja o maior possível. Em outras palavras, considere o estado normalizado

$$\psi(x)=\sqrt{1-\beta^2}\,\psi_0(x)+\beta\,\psi_1(x),$$

com $0\le\beta^2\le1$ e determine o coeficiente $\beta$ que maximiza o valor de $\langle x\rangle$.

(d) Suponha que a função de onda construída no item anterior descreva o estado do oscilador harmônico no tempo $t=0$. Escreva a função de onda do estado para um tempo $t>0$ arbitrário, supondo que nenhuma medição foi feita sobre o sistema. Para esse estado, avalie o valor médio da posição $\langle x\rangle(t)$ em função do tempo.

# es

Considera una partícula de masa $m$ en presencia de un potencial armónico $V(x)=\frac12m\omega^2x^2$, donde $\omega$ es la frecuencia angular del oscilador y $x$ es la coordenada de la partícula (1-dim).

(a) Se dan las funciones de onda estacionarias del estado fundamental $\psi_0$ y del primer estado excitado $\psi_1$:

$$\psi_0(x)=A\exp\bigg(-\frac{m\omega}{2\hbar}x^2\bigg),$$

$$\psi_1(x)=B\,x\exp\bigg(-\frac{m\omega}{2\hbar}x^2\bigg),$$

donde $A$ y $B$ son constantes de normalización. Calcula $A$ y $B$ suponiendo que las funciones de onda son reales.

(b) Sea $E_0$ la energía del estado fundamental. Sabemos que $E_1=E_0+\hbar\omega$ para el primer estado excitado, ya que el cuanto de energía del oscilador es $\hbar\omega$. Con la ecuación de Schrödinger, halla la energía $E_0$.

(c) Para los estados estacionarios, el valor medio de la posición $\langle x\rangle$ es siempre cero. Construye una función de onda no estacionaria como combinación lineal de $\psi_0$ y $\psi_1$ con coeficientes reales, tal que el valor medio $\langle x\rangle$ sea el mayor posible. En otras palabras, considera el estado normalizado

$$\psi(x)=\sqrt{1-\beta^2}\,\psi_0(x)+\beta\,\psi_1(x),$$

con $0\le\beta^2\le1$, y determina el coeficiente $\beta$ que maximiza el valor de $\langle x\rangle$.

(d) Supón que la función de onda construida en (c) describe el estado del oscilador armónico en el tiempo $t=0$. Escribe la función de onda del estado para un tiempo $t>0$ arbitrario, suponiendo que no se hizo ninguna medición sobre el sistema. Para ese estado, evalúa el valor medio de la posición $\langle x\rangle(t)$ en función del tiempo.

# pistas

(a) $\displaystyle\int_{-\infty}^\infty e^{-bx^2}dx=\sqrt{\frac\pi b}$ y $\displaystyle\int_{-\infty}^\infty x^2e^{-bx^2}dx=\frac1{2b}\sqrt{\frac\pi b}$.

(b) Deriva $\psi_0$ dos veces. Los términos en $x^2$ deben cancelarse.

(c) Solo sobrevive el término cruzado. Escribe $x\psi_0$ en términos de $\psi_1$.

(d) Cada estado estacionario gana su propia fase, $e^{-iE_nt/\hbar}$.

# resultados

(a) $A=\bigg(\dfrac{m\omega}{\pi\hbar}\bigg)^{1/4}$ y $B=\sqrt{\dfrac{2m\omega}\hbar}\,A$, salvo el signo

(b) $E_0=\dfrac{\hbar\omega}2$

(c) $\beta=\dfrac1{\sqrt2}$, que da $\langle x\rangle=\sqrt{\dfrac\hbar{2m\omega}}$

(d) Salvo una fase global:

- $\psi(x,t)=\dfrac1{\sqrt2}\big[\psi_0+e^{-i\omega t}\psi_1\big]$
- $\langle x\rangle(t)=\sqrt{\dfrac\hbar{2m\omega}}\cos\omega t$

# solución

(a) **Constante $A$.** Con $b=m\omega/\hbar$:

$$1=A^2\int_{-\infty}^\infty e^{-bx^2}dx=A^2\sqrt{\frac\pi b}$$

$$A=\bigg(\frac{m\omega}{\pi\hbar}\bigg)^{1/4}$$

**Constante $B$.**

$$1=B^2\int_{-\infty}^\infty x^2e^{-bx^2}dx=\frac{B^2}{2b}\sqrt{\frac\pi b}$$

Se compara con la anterior: $B^2=2bA^2$.

$$B=\sqrt{\frac{2m\omega}\hbar}\bigg(\frac{m\omega}{\pi\hbar}\bigg)^{1/4}$$

(b) **Segunda derivada.** $\psi_0'=-bx\psi_0$, así que:

$$\psi_0''=\big(b^2x^2-b\big)\psi_0$$

**Ecuación de Schrödinger.**

$$-\frac{\hbar^2}{2m}\big(b^2x^2-b\big)\psi_0+\frac12m\omega^2x^2\psi_0=E_0\psi_0$$

Como $\hbar^2b^2=m^2\omega^2$, los términos en $x^2$ se cancelan:

$$E_0=\frac{\hbar^2b}{2m}=\frac{\hbar\omega}2$$

(c) **Valor medio.** $\psi_0^2$ y $\psi_1^2$ son pares, y $x$ es impar: sus integrales son cero. Queda el término cruzado:

$$\langle x\rangle=2\beta\sqrt{1-\beta^2}\int_{-\infty}^\infty x\,\psi_0\psi_1\,dx$$

**Integral.** $x\psi_0=\dfrac AB\,\psi_1$ y $\psi_1$ está normalizada:

$$\int x\,\psi_0\psi_1\,dx=\frac AB=\sqrt{\frac\hbar{2m\omega}}$$

**Máximo.** Se maximiza $\beta^2(1-\beta^2)$, un producto de suma fija, que es máximo con factores iguales:

$$\beta^2=1-\beta^2\;\Rightarrow\;\beta=\frac1{\sqrt2}$$

$\beta=-1/\sqrt2$ da el mínimo. El valor máximo es:

$$\langle x\rangle=\sqrt{\frac\hbar{2m\omega}}$$

(d) **Evolución.** Cada estado gana su fase, con $E_0=\hbar\omega/2$ y $E_1=3\hbar\omega/2$:

$$\psi(x,t)=\frac1{\sqrt2}\big[e^{-i\omega t/2}\psi_0+e^{-3i\omega t/2}\psi_1\big]$$

$$\psi(x,t)=\frac{e^{-i\omega t/2}}{\sqrt2}\big[\psi_0+e^{-i\omega t}\psi_1\big]$$

**Valor medio.** El término cruzado lleva la diferencia de fases:

$$\langle x\rangle(t)=\frac12\big(e^{-i\omega t}+e^{i\omega t}\big)\sqrt{\frac\hbar{2m\omega}}$$

$$\langle x\rangle(t)=\sqrt{\frac\hbar{2m\omega}}\cos\omega t$$

Oscila con la frecuencia clásica.
