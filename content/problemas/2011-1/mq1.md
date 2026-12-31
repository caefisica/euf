---
title: Corriente de probabilidad
topics: [formalismo]
---

# pt

Seja a função de onda de uma partícula em uma dimensão, dada por $\Psi(x,t)$. A densidade de probabilidade $\rho(x,t)$ é definida como $\rho(x,t)\equiv\Psi^*(x,t)\Psi(x,t)$. O valor de $\rho(x,t)$ pode mudar no tempo devido ao fluxo de probabilidade saindo ou entrando na região, que se pode expressar como uma equação de continuidade,

$$\frac{\partial\rho}{\partial t}=-\frac{\partial j}{\partial x},$$

onde $j(x,t)$ é a densidade de corrente de probabilidade.

(a) Dada a equação de Schrödinger,

$$i\hbar\frac{\partial\Psi}{\partial t}=\bigg[\frac{-\hbar^2}{2m}\frac{\partial^2}{\partial x^2}+V(x)\bigg]\Psi,$$

escreva a derivada temporal de $\rho(x,t)$ em termos de $\Psi$, $\Psi^*$ e suas derivadas espaciais.

(b) Obtenha a forma explícita de $j(x,t)$.

(c) Ache a equação relacionando a derivada do valor esperado da posição, $\dfrac{d\langle x\rangle}{dt}$, com o valor esperado do momento, $\langle p\rangle$. Dica: use integração por partes e assuma que as funções $\Psi$ e sua derivada, $\dfrac{\partial\Psi}{\partial x}$, vão ao infinito mais rápido do que $1/x$.

# es

Sea la función de onda de una partícula en una dimensión, dada por $\Psi(x,t)$. La densidad de probabilidad $\rho(x,t)$ se define como $\rho(x,t)\equiv\Psi^*(x,t)\Psi(x,t)$. El valor de $\rho(x,t)$ puede cambiar en el tiempo por el flujo de probabilidad que sale o entra en la región, lo que se puede expresar como una ecuación de continuidad,

$$\frac{\partial\rho}{\partial t}=-\frac{\partial j}{\partial x},$$

donde $j(x,t)$ es la densidad de corriente de probabilidad.

(a) Dada la ecuación de Schrödinger,

$$i\hbar\frac{\partial\Psi}{\partial t}=\bigg[\frac{-\hbar^2}{2m}\frac{\partial^2}{\partial x^2}+V(x)\bigg]\Psi,$$

escribe la derivada temporal de $\rho(x,t)$ en términos de $\Psi$, $\Psi^*$ y sus derivadas espaciales.

(b) Obtén la forma explícita de $j(x,t)$.

(c) Halla la ecuación que relaciona la derivada del valor esperado de la posición, $\dfrac{d\langle x\rangle}{dt}$, con el valor esperado del momento, $\langle p\rangle$. Sugerencia: integra por partes y supón que las funciones $\Psi$ y su derivada, $\dfrac{\partial\Psi}{\partial x}$, van al infinito más rápido que $1/x$.

# pistas

(a) Deriva el producto $\Psi^*\Psi$. Para $\partial\Psi^*/\partial t$, conjuga la ecuación de Schrödinger.

(b) Suma y resta $\dfrac{\partial\Psi^*}{\partial x}\dfrac{\partial\Psi}{\partial x}$ para formar una derivada total.

(c) Empieza con $\dfrac{d\langle x\rangle}{dt}=\displaystyle\int x\,\dfrac{\partial\rho}{\partial t}\,dx$ y usa la ecuación de continuidad.

# resultados

(a) $\dfrac{\partial\rho}{\partial t}=\dfrac{i\hbar}{2m}\bigg[\Psi^*\dfrac{\partial^2\Psi}{\partial x^2}\allowbreak-\Psi\dfrac{\partial^2\Psi^*}{\partial x^2}\bigg]$

(b) $j=\dfrac\hbar{2mi}\bigg[\Psi^*\dfrac{\partial\Psi}{\partial x}\allowbreak-\Psi\dfrac{\partial\Psi^*}{\partial x}\bigg]$

(c) $\dfrac{d\langle x\rangle}{dt}=\dfrac{\langle p\rangle}m$

La sugerencia tiene un error: $\Psi$ y su derivada van a cero, no al infinito.

# solución

(a) **Las dos derivadas.** De la ecuación de Schrödinger:

$$\frac{\partial\Psi}{\partial t}=\frac{i\hbar}{2m}\frac{\partial^2\Psi}{\partial x^2}-\frac i\hbar V\Psi$$

Se conjuga, con $V$ real:

$$\frac{\partial\Psi^*}{\partial t}=-\frac{i\hbar}{2m}\frac{\partial^2\Psi^*}{\partial x^2}+\frac i\hbar V\Psi^*$$

**Producto.**

$$\frac{\partial\rho}{\partial t}=\Psi^*\frac{\partial\Psi}{\partial t}+\Psi\frac{\partial\Psi^*}{\partial t}$$

Los términos con $V$ se cancelan:

$$\frac{\partial\rho}{\partial t}=\frac{i\hbar}{2m}\bigg[\Psi^*\frac{\partial^2\Psi}{\partial x^2}\allowbreak-\Psi\frac{\partial^2\Psi^*}{\partial x^2}\bigg]$$

(b) **Derivada total.** Al derivar $\Psi^*\Psi'-\Psi\Psi^{*\prime}$, donde la prima es $\partial/\partial x$, los productos $\Psi^{*\prime}\Psi'$ se cancelan:

$$\frac\partial{\partial x}\big[\Psi^*\Psi'-\Psi\Psi^{*\prime}\big]=\Psi^*\Psi''-\Psi\Psi^{*\prime\prime}$$

**Comparación.** Con $\partial\rho/\partial t=-\partial j/\partial x$:

$$j=-\frac{i\hbar}{2m}\big[\Psi^*\Psi'-\Psi\Psi^{*\prime}\big]$$

Como $-i=1/i$:

$$j=\frac\hbar{2mi}\bigg[\Psi^*\frac{\partial\Psi}{\partial x}\allowbreak-\Psi\frac{\partial\Psi^*}{\partial x}\bigg]$$

(c) **Error del enunciado.** Dice que las funciones "van al infinito". Para que la integral exista deben ir a cero más rápido que $1/x$ cuando $x\to\pm\infty$.

**Continuidad.**

$$\frac{d\langle x\rangle}{dt}=\int_{-\infty}^\infty x\,\frac{\partial\rho}{\partial t}\,dx=-\int_{-\infty}^\infty x\,\frac{\partial j}{\partial x}\,dx$$

**Por partes.**

$$\frac{d\langle x\rangle}{dt}=-\big[x\,j\big]_{-\infty}^\infty+\int_{-\infty}^\infty j\,dx$$

El primer término es cero, porque $j$ decae más rápido que $1/x$.

**Integral de $j$.**

$$\int j\,dx=\frac\hbar{2mi}\int\big[\Psi^*\Psi'-\Psi\Psi^{*\prime}\big]dx$$

Otra vez por partes, $-\int\Psi\Psi^{*\prime}dx=\int\Psi^*\Psi'dx$. Los dos términos son iguales:

$$\int j\,dx=\frac1m\int\Psi^*\,\frac\hbar i\frac{\partial\Psi}{\partial x}\,dx=\frac{\langle p\rangle}m$$

$$\frac{d\langle x\rangle}{dt}=\frac{\langle p\rangle}m$$

Es el teorema de Ehrenfest: el valor medio cumple la relación clásica $v=p/m$.
