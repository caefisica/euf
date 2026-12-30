---
title: Superposición de estados del oscilador
topics: [oscilador, evolucion]
---

# pt

Considere um oscilador harmônico (em uma dimensão, $x$) de massa $m$ e frequência $\omega$. No instante $t=0$, o estado do oscilador é $|\psi(0)\rangle=\sum_nc_n|\phi_n\rangle$ onde os $|\phi_n\rangle$ são os estados estacionários, isto é, $H|\phi_n\rangle=E_n|\phi_n\rangle$, sendo $H$ a hamiltoniana e $E_n=(n+1/2)\hbar\omega$ com $n=0,1,2,\ldots$

(a) Considerando que os estados $|\phi_n\rangle$ são normalizados, determine a condição que os coeficientes $c_n$ devem satisfazer para que o estado $|\psi(0)\rangle$ seja também normalizado. Calcule, então, a probabilidade $\mathcal P$ de que uma medida da energia do oscilador, feita num instante $t$ posterior, dê um resultado maior que $2\hbar\omega$.

(b) Se apenas $c_0$ e $c_1$ são diferentes de zero, dê a expressão para o valor esperado da energia, $\langle H\rangle$, em termos de $c_0$ e $c_1$. Com a condição $\langle H\rangle=\hbar\omega$, calcule $|c_0|^2$ e $|c_1|^2$.

(c) O vetor de estado $|\psi(0)\rangle$ está definido a menos de um fator de fase global, o que nos permite escolher $c_0$ real e positivo. Fazendo isso, escrevendo $c_1=|c_1|e^{i\theta_1}$ e mantendo a condição $\langle H\rangle=\hbar\omega$, determine $\theta_1$ de modo que $\langle X\rangle=\frac12\sqrt{\frac\hbar{m\omega}}$.

**Observação:** Lembremos que o efeito do operador posição $X$ sobre os estados estacionários do oscilador harmônico é

$$X|\phi_n\rangle=\sqrt{\frac\hbar{2m\omega}}\allowbreak\big[\sqrt{n+1}\,|\phi_{n+1}\rangle+\sqrt n\,|\phi_{n-1}\rangle\big]$$

entendendo-se que o segundo termo acima é nulo para $n=0$.

(d) Com $|\psi(0)\rangle$ determinado conforme o item anterior, escreva $|\psi(t)\rangle$ para $t>0$ e calcule $\langle X\rangle(t)$.

# es

Considera un oscilador armónico (en una dimensión, $x$) de masa $m$ y frecuencia $\omega$. En el instante $t=0$, el estado del oscilador es $|\psi(0)\rangle=\sum_nc_n|\phi_n\rangle$ donde los $|\phi_n\rangle$ son los estados estacionarios, es decir, $H|\phi_n\rangle=E_n|\phi_n\rangle$, con $H$ el hamiltoniano y $E_n=(n+1/2)\hbar\omega$ con $n=0,1,2,\ldots$

(a) Si los estados $|\phi_n\rangle$ están normalizados, determina la condición que deben cumplir los coeficientes $c_n$ para que el estado $|\psi(0)\rangle$ también esté normalizado. Calcula, entonces, la probabilidad $\mathcal P$ de que una medida de la energía del oscilador, hecha en un instante $t$ posterior, dé un resultado mayor que $2\hbar\omega$.

(b) Si solo $c_0$ y $c_1$ son diferentes de cero, da la expresión del valor esperado de la energía, $\langle H\rangle$, en términos de $c_0$ y $c_1$. Con la condición $\langle H\rangle=\hbar\omega$, calcula $|c_0|^2$ y $|c_1|^2$.

(c) El vector de estado $|\psi(0)\rangle$ está definido salvo un factor de fase global, lo que nos permite elegir $c_0$ real y positivo. Hazlo así, escribe $c_1=|c_1|e^{i\theta_1}$, mantén la condición $\langle H\rangle=\hbar\omega$ y determina $\theta_1$ de modo que $\langle X\rangle=\frac12\sqrt{\frac\hbar{m\omega}}$.

**Observación:** Recordemos que el efecto del operador posición $X$ sobre los estados estacionarios del oscilador armónico es

$$X|\phi_n\rangle=\sqrt{\frac\hbar{2m\omega}}\allowbreak\big[\sqrt{n+1}\,|\phi_{n+1}\rangle+\sqrt n\,|\phi_{n-1}\rangle\big]$$

donde se entiende que el segundo término es nulo para $n=0$.

(d) Con $|\psi(0)\rangle$ determinado según la parte anterior, escribe $|\psi(t)\rangle$ para $t>0$ y calcula $\langle X\rangle(t)$.

# pistas

(a) ¿Qué valores de $n$ dan $E_n>2\hbar\omega$? ¿Cambia $|c_n|^2$ con el tiempo?

(b) Son dos ecuaciones: la normalización y $\langle H\rangle=\hbar\omega$.

(c) Solo contribuyen los términos cruzados entre $|\phi_0\rangle$ y $|\phi_1\rangle$.

(d) Cada $|\phi_n\rangle$ se multiplica por $e^{-iE_nt/\hbar}$. Importa la diferencia de fase.

# resultados

(a) $\sum_n|c_n|^2=1$ y $\mathcal P=1-|c_0|^2-|c_1|^2$

(b) $\langle H\rangle=\dfrac{\hbar\omega}2\big(|c_0|^2+3|c_1|^2\big)$ y $|c_0|^2=|c_1|^2=\dfrac12$

(c) $\theta_1=\pm\dfrac\pi4$

(d) Con $\theta_1=\pm\pi/4$:

- $|\psi(t)\rangle=\dfrac{e^{-i\omega t/2}}{\sqrt2}\allowbreak\big[|\phi_0\rangle+e^{i(\theta_1-\omega t)}|\phi_1\rangle\big]$
- $\langle X\rangle(t)=\sqrt{\dfrac\hbar{2m\omega}}\cos(\omega t-\theta_1)$

# solución

(a) **Normalización.** Los $|\phi_n\rangle$ son ortonormales:

$$\langle\psi(0)|\psi(0)\rangle=\sum_n|c_n|^2=1$$

**Probabilidad.** $E_0=\frac12\hbar\omega$, $E_1=\frac32\hbar\omega$ y $E_2=\frac52\hbar\omega$. Son mayores que $2\hbar\omega$ las energías con $n\geq2$:

$$\mathcal P=\sum_{n\geq2}|c_n|^2=1-|c_0|^2-|c_1|^2$$

No depende de $t$: la evolución solo multiplica cada $c_n$ por una fase.

(b) **Valor esperado.**

$$\langle H\rangle=|c_0|^2\,\frac{\hbar\omega}2+|c_1|^2\,\frac{3\hbar\omega}2$$

**Condición.** Con $\langle H\rangle=\hbar\omega$ y la normalización:

$$|c_0|^2+3|c_1|^2=2$$

$$|c_0|^2+|c_1|^2=1$$

Al restar, $2|c_1|^2=1$:

$$|c_0|^2=|c_1|^2=\frac12$$

(c) **Elementos de matriz.** De la observación:

$$\langle\phi_1|X|\phi_0\rangle=\langle\phi_0|X|\phi_1\rangle=\sqrt{\frac\hbar{2m\omega}}$$

$$\langle\phi_0|X|\phi_0\rangle=\langle\phi_1|X|\phi_1\rangle=0$$

**Valor esperado.** Con $c_0=1/\sqrt2$ y $c_1=e^{i\theta_1}/\sqrt2$:

$$\langle X\rangle=\sqrt{\frac\hbar{2m\omega}}\,(c_0^*c_1+c_1^*c_0)$$

$$\langle X\rangle=\sqrt{\frac\hbar{2m\omega}}\,\frac{e^{i\theta_1}+e^{-i\theta_1}}2=\sqrt{\frac\hbar{2m\omega}}\cos\theta_1$$

**Condición.**

$$\frac{\cos\theta_1}{\sqrt2}=\frac12\;\Rightarrow\;\cos\theta_1=\frac{\sqrt2}2$$

$$\theta_1=\pm\frac\pi4$$

(d) **Evolución.** Cada estado gana la fase $e^{-iE_nt/\hbar}$:

$$|\psi(t)\rangle=\frac1{\sqrt2}\allowbreak\big[e^{-i\omega t/2}|\phi_0\rangle+e^{i\theta_1}e^{-3i\omega t/2}|\phi_1\rangle\big]$$

$$|\psi(t)\rangle=\frac{e^{-i\omega t/2}}{\sqrt2}\allowbreak\big[|\phi_0\rangle+e^{i(\theta_1-\omega t)}|\phi_1\rangle\big]$$

**Valor esperado.** Es el de (c) con $\theta_1-\omega t$ en lugar de $\theta_1$:

$$\langle X\rangle(t)=\sqrt{\frac\hbar{2m\omega}}\cos(\omega t-\theta_1)$$

Oscila con la frecuencia clásica $\omega$. Con $\theta_1=+\pi/4$ empieza alejándose del origen, y con $-\pi/4$, acercándose.
