---
title: Segundo estado excitado de un pozo infinito
topics: [potenciales-1d]
---

# pt

Uma partícula de massa $m$ confinada em um poço de potencial unidimensional possui função de onda dada por:

$$\psi(x)=\begin{cases}0&x<-L/2\\A\cos\dfrac{3\pi x}L&-L/2<x<L/2\\0&x>L/2\end{cases}$$

(a) Calcule a constante de normalização $A$.

(b) Calcule a probabilidade de encontrar a partícula no intervalo entre $-L/4<x<L/4$.

(c) Através da solução da equação de Schrödinger independente do tempo para esta partícula no referido poço de potencial, ache a energia correspondente à função de onda, em termos de $m$, $L$ e $h$.

(d) Calcule o comprimento de onda do fóton emitido na transição desta partícula para o estado fundamental, em termos de $m$, $L$ e $h$.

# es

Una partícula de masa $m$ confinada en un pozo de potencial unidimensional tiene la función de onda:

$$\psi(x)=\begin{cases}0&x<-L/2\\A\cos\dfrac{3\pi x}L&-L/2<x<L/2\\0&x>L/2\end{cases}$$

(a) Calcula la constante de normalización $A$.

(b) Calcula la probabilidad de encontrar la partícula en el intervalo $-L/4<x<L/4$.

(c) Mediante la solución de la ecuación de Schrödinger independiente del tiempo para esta partícula en ese pozo de potencial, halla la energía correspondiente a la función de onda, en términos de $m$, $L$ y $h$.

(d) Calcula la longitud de onda del fotón emitido en la transición de esta partícula al estado fundamental, en términos de $m$, $L$ y $h$.

# pistas

(a) Usa $\cos^2\alpha=\frac12(1+\cos2\alpha)$.

(b) Es la misma integral con otros límites. $\sin(3\pi/2)=-1$.

(c) Dentro del pozo $V=0$. Deriva $\psi$ dos veces.

(d) ¿Qué coseno sin nodos se anula en $x=\pm L/2$? El resultado también lleva $c$.

# resultados

(a) $A=\sqrt{\dfrac2L}$

(b) $P=\dfrac12-\dfrac1{3\pi}\approx0{,}39$

(c) $E=\dfrac{9h^2}{8mL^2}$

(d) $\lambda=\dfrac{mcL^2}h$, donde $c$ es la velocidad de la luz

# solución

(a) **Normalización.** Con $\cos^2\alpha=\frac12(1+\cos2\alpha)$:

$$|A|^2\int_{-L/2}^{L/2}\cos^2\frac{3\pi x}L\,dx=1$$

$$\frac{|A|^2}2\bigg[x+\frac L{6\pi}\sin\frac{6\pi x}L\bigg]_{-L/2}^{L/2}=1$$

El seno vale $\sin(\pm3\pi)=0$:

$$\frac{|A|^2L}2=1\;\Rightarrow\;A=\sqrt{\frac2L}$$

(b) **Misma primitiva, entre $-L/4$ y $L/4$.**

$$P=\frac1L\bigg[x+\frac L{6\pi}\sin\frac{6\pi x}L\bigg]_{-L/4}^{L/4}$$

$$P=\frac1L\bigg[\frac L2+\frac L{3\pi}\sin\frac{3\pi}2\bigg]$$

$$P=\frac12-\frac1{3\pi}\approx0{,}39$$

(c) **Ecuación de Schrödinger.** Dentro del pozo $V=0$:

$$-\frac{\hbar^2}{2m}\frac{d^2\psi}{dx^2}=E\psi$$

**Derivada.**

$$\frac{d^2\psi}{dx^2}=-\bigg(\frac{3\pi}L\bigg)^2\psi$$

$$E=\frac{\hbar^2}{2m}\cdot\frac{9\pi^2}{L^2}=\frac{9h^2}{8mL^2}$$

La última igualdad usa $\hbar=h/2\pi$. $\psi$ se anula en $x=\pm L/2$, como pide el pozo infinito.

(d) **Estado fundamental.** La función sin nodos que se anula en $\pm L/2$ es $\cos(\pi x/L)$:

$$E_1=\frac{\hbar^2}{2m}\cdot\frac{\pi^2}{L^2}=\frac{h^2}{8mL^2}$$

**Fotón.** Se lleva la diferencia de energía:

$$\frac{hc}\lambda=E-E_1=\frac{9h^2-h^2}{8mL^2}=\frac{h^2}{mL^2}$$

$$\lambda=\frac{mcL^2}h$$
