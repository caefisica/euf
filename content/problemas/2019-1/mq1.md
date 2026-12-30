---
title: Una función de onda y su potencial
topics: [formalismo, oscilador, evolucion]
---

# pt

A função de onda que descreve a dinâmica quântica unidimensional de uma partícula de massa $m$ como função do tempo $t$ na presença de um potencial confinante é

$$\Psi(x,t)=C\left(x^2-\frac\hbar{4am}\right)e^{-a[(mx^2/\hbar)+5it]},$$

onde $C$ e $a$ são constantes reais positivas com dimensões apropriadas.

(a) Através de análise dimensional, determine a dimensão física da constante $C$.

(b) A partícula está em um autoestado de energia? Se sim, qual é o autovalor de energia correspondente? Justifique suas respostas.

(c) Determine os desvios padrão da posição $x$ e do momento linear $p$ da partícula, sabendo que os valores esperados de $x^2$ e $p^2$ para este estado são $\langle\hat x^2\rangle=C^2\sqrt{\frac\pi2}\frac5{32}\left(\frac\hbar{am}\right)^{7/2}$ e $\langle p^2\rangle=40\sqrt{\frac2\pi}\frac{\hbar^2}{C^2}\left(\frac{am}\hbar\right)^{7/2}$. Os desvios padrão são consistentes com o princípio de incerteza? Justifique sua resposta.

(d) Determine a função energia potencial da partícula.

# es

La función de onda que describe la dinámica cuántica unidimensional de una partícula de masa $m$ en función del tiempo $t$, en presencia de un potencial confinante, es

$$\Psi(x,t)=C\left(x^2-\frac\hbar{4am}\right)e^{-a[(mx^2/\hbar)+5it]},$$

donde $C$ y $a$ son constantes reales positivas con dimensiones apropiadas.

(a) Con análisis dimensional, determina la dimensión física de la constante $C$.

(b) ¿La partícula está en un autoestado de energía? Si es así, ¿cuál es el autovalor de energía correspondiente? Justifica tus respuestas.

(c) Determina las desviaciones estándar de la posición $x$ y del momento lineal $p$ de la partícula. Los valores esperados de $x^2$ y $p^2$ en este estado son $\langle\hat x^2\rangle=C^2\sqrt{\frac\pi2}\frac5{32}\left(\frac\hbar{am}\right)^{7/2}$ y $\langle p^2\rangle=40\sqrt{\frac2\pi}\frac{\hbar^2}{C^2}\left(\frac{am}\hbar\right)^{7/2}$. ¿Las desviaciones son consistentes con el principio de incertidumbre? Justifica tu respuesta.

(d) Determina la función energía potencial de la partícula.

# pistas

(a) $|\Psi|^2dx$ es una probabilidad, así que no tiene dimensiones.

(b) ¿Cómo depende del tiempo un autoestado de energía? Compara con $e^{-iEt/\hbar}$.

(c) $|\Psi|^2$ es par. ¿Cuánto valen $\langle x\rangle$ y $\langle p\rangle$?

(d) Pon $\Psi$ en la ecuación de Schrödinger y despeja $V(x)$.

# resultados

(a) $[C]=\text{longitud}^{-5/2}$

(b) Sí, con $E=5\hbar a$. Tu justificación debe decir que el tiempo aparece solo en la fase $e^{-iEt/\hbar}$, o que $i\hbar\,\partial_t\Psi=E\Psi$.

(c) Las desviaciones son:

$$\Delta x=C\left(\frac\pi2\right)^{1/4}\sqrt{\frac5{32}}\left(\frac\hbar{am}\right)^{7/4}$$

$$\Delta p=\sqrt{40}\left(\frac2\pi\right)^{1/4}\frac\hbar C\left(\frac{am}\hbar\right)^{7/4}$$

Son consistentes: $\Delta x\,\Delta p=\dfrac52\hbar\ge\dfrac\hbar2$.

(d) $V(x)=2ma^2x^2$

# solución

(a) La probabilidad total es $\int|\Psi|^2dx=1$, sin dimensiones. Entonces $|\Psi|^2$ tiene dimensión $1/\text{longitud}$ y $\Psi$ tiene dimensión $\text{longitud}^{-1/2}$.

El paréntesis tiene la dimensión de $x^2$, y la exponencial no tiene dimensiones:

$$[C]\,\text{longitud}^2=\text{longitud}^{-1/2}$$

$$[C]=\text{longitud}^{-5/2}$$

(b) El tiempo aparece solo en el factor $e^{-5iat}$. Al aplicar el operador energía, sale la misma función por una constante:

$$\hat H\Psi=i\hbar\frac{\partial\Psi}{\partial t}=i\hbar(-5ia)\Psi=5\hbar a\,\Psi$$

Es un autoestado de energía, con $E=5\hbar a$.

(c) **Promedios.** $|\Psi|^2$ es una función par de $x$, así que $\langle x\rangle=0$. La parte espacial de $\Psi$ es real, así que $\langle p\rangle=0$. Entonces $\Delta x=\sqrt{\langle x^2\rangle}$ y $\Delta p=\sqrt{\langle p^2\rangle}$:

$$\Delta x=C\left(\frac\pi2\right)^{1/4}\sqrt{\frac5{32}}\left(\frac\hbar{am}\right)^{7/4}$$

$$\Delta p=\sqrt{40}\left(\frac2\pi\right)^{1/4}\frac\hbar C\left(\frac{am}\hbar\right)^{7/4}$$

**Incertidumbre.** En el producto se cancelan $C$, los factores con $\pi$ y las potencias de $\hbar/am$:

$$\Delta x\,\Delta p=\sqrt{\frac5{32}\cdot40}\,\hbar=\sqrt{\frac{25}4}\,\hbar=\frac52\hbar$$

Es mayor que $\hbar/2$, como pide el principio de incertidumbre.

(d) **Ecuación de Schrödinger.** Llamamos $\psi(x)$ a la parte espacial. De $-\frac{\hbar^2}{2m}\psi''+V\psi=E\psi$ despejamos:

$$V(x)=E+\frac{\hbar^2}{2m}\frac{\psi''}\psi$$

**Segunda derivada.** Con $b=am/\hbar$, la función es $\psi=C\left(x^2-\frac1{4b}\right)e^{-bx^2}$. Derivamos una vez:

$$\psi'=C\left(\frac52x-2bx^3\right)e^{-bx^2}$$

Y otra vez:

$$\psi''=C\left(\frac52-11bx^2+4b^2x^4\right)e^{-bx^2}$$

El polinomio tiene como factor el de $\psi$:

$$\begin{aligned}&\frac52-11bx^2+4b^2x^4\\&\quad=\left(x^2-\frac1{4b}\right)(4b^2x^2-10b)\end{aligned}$$

$$\frac{\psi''}\psi=4b^2x^2-10b$$

**Potencial.** Reemplazamos $b=am/\hbar$ y $E=5\hbar a$:

$$V(x)=5\hbar a+\frac{\hbar^2}{2m}\left(\frac{4a^2m^2}{\hbar^2}x^2-\frac{10am}\hbar\right)$$

$$V(x)=5\hbar a+2ma^2x^2-5\hbar a=2ma^2x^2$$

**Comprobación.** Es un oscilador armónico: $\frac12m\omega^2=2ma^2$ da $\omega=2a$. La energía es $5\hbar a=\frac52\hbar\omega$, la del estado $n=2$.
