---
title: Partícula libre en un anillo
topics: [potenciales-1d, formalismo]
---

# pt

Seja uma partícula livre de massa $m$ confinada a uma circunferência de perímetro $L$.

(a) Escreva a equação de Schroedinger correspondente.

(b) Calcule a função de onda *normalizada* $\psi=\psi(t,x)$, onde $x$ é a posição da partícula ($0\leq x<L$), supondo que ela tenha valores bem definidos de momento e energia: $p$ e $E$, respectivamente.

(c) Supondo que a partícula esteja em um auto-estado de energia, quais são os dois menores autovalores correspondentes (não nulos)?

(d) Seja uma partícula em um auto-estado de energia com o menor valor não nulo de energia. Escreva sua função de onda para que tenha uma densidade de probabilidade de ser encontrada entre $x$ e $x+\delta x$ igual a $(2/L)[\cos(2\pi x/L)]^2$. (Lembrar que $(\cos x)^2=(\cos2x+1)/2$.)

# es

Una partícula libre de masa $m$ está confinada a una circunferencia de perímetro $L$.

(a) Escribe la ecuación de Schrödinger correspondiente.

(b) Calcula la función de onda *normalizada* $\psi=\psi(t,x)$, donde $x$ es la posición de la partícula ($0\leq x<L$), si tiene valores bien definidos de momento y energía: $p$ y $E$, respectivamente.

(c) Si la partícula está en un autoestado de energía, ¿cuáles son los dos menores autovalores correspondientes (no nulos)?

(d) Una partícula está en un autoestado de energía con el menor valor no nulo de energía. Escribe su función de onda para que la densidad de probabilidad de encontrarla entre $x$ y $x+\delta x$ sea igual a $(2/L)[\cos(2\pi x/L)]^2$. (Recuerda que $(\cos x)^2=(\cos2x+1)/2$.)

# pistas

(a) La partícula es libre: no hay potencial. Al dar una vuelta completa se vuelve al mismo punto, y eso es una condición sobre $\psi$.

(b) Una onda plana tiene $p$ definido. La condición de periodicidad limita los valores de $p$.

(c) Sustituye los $p$ permitidos en $E=p^2/2m$.

(d) Con la menor energía no nula hay dos estados, uno en cada sentido. ¿Qué combinación da un coseno?

# resultados

(a) $i\hbar\,\dfrac{\partial\psi}{\partial t}=-\dfrac{\hbar^2}{2m}\dfrac{\partial^2\psi}{\partial x^2}$, con $\psi(t,x+L)=\psi(t,x)$

(b) $\psi=\dfrac1{\sqrt L}\,e^{i(px-Et)/\hbar}$, con $p=\dfrac{2\pi\hbar n}L$, $n$ entero y $E=\dfrac{p^2}{2m}$

(c) $E_1=\dfrac{2\pi^2\hbar^2}{mL^2}$ y $E_2=\dfrac{8\pi^2\hbar^2}{mL^2}$

(d) $\psi=\sqrt{\dfrac2L}\cos\dfrac{2\pi x}L\,e^{-iE_1t/\hbar}$, salvo una fase global

# solución

(a) La partícula es libre y $x$ se mide a lo largo de la circunferencia:

$$i\hbar\frac{\partial\psi}{\partial t}=-\frac{\hbar^2}{2m}\frac{\partial^2\psi}{\partial x^2}$$

Los puntos $x$ y $x+L$ son el mismo, así que la función de onda es periódica:

$$\psi(t,x+L)=\psi(t,x)$$

(b) **Forma.** Un estado con $p$ y $E$ definidos es una onda plana:

$$\psi=C\,e^{i(px-Et)/\hbar}$$

Al sustituirla en la ecuación de (a), $E=p^2/2m$.

**Periodicidad.** La condición exige $e^{ipL/\hbar}=1$:

$$p=\frac{2\pi\hbar}Ln,\qquad n=0,\pm1,\pm2,\dots$$

**Normalización.** Como $|\psi|^2=|C|^2$ es constante:

$$\int_0^L|\psi|^2\,dx=|C|^2L=1$$

$$\psi(t,x)=\frac1{\sqrt L}\,e^{i(px-Et)/\hbar}$$

(c) Con los momentos permitidos:

$$E_n=\frac{p^2}{2m}=\frac{2\pi^2\hbar^2n^2}{mL^2}$$

El valor $n=0$ da energía nula. Los dos siguientes son $n=\pm1$ y $n=\pm2$:

$$E_1=\frac{2\pi^2\hbar^2}{mL^2}$$

$$E_2=4E_1=\frac{8\pi^2\hbar^2}{mL^2}$$

(d) **Combinación.** Los estados $n=1$ y $n=-1$ tienen la misma energía $E_1$, y cualquier combinación de ellos también es un autoestado. La suma da un coseno:

$$e^{2\pi ix/L}+e^{-2\pi ix/L}=2\cos\frac{2\pi x}L$$

**Normalización.** Con $\cos^2u=(\cos2u+1)/2$, el término con $\cos2u$ integra cero en una vuelta:

$$\int_0^L\cos^2\frac{2\pi x}L\,dx=\frac L2$$

$$\psi(t,x)=\sqrt{\frac2L}\cos\frac{2\pi x}L\;e^{-iE_1t/\hbar}$$

Su densidad es $|\psi|^2=(2/L)[\cos(2\pi x/L)]^2$, la que pide el enunciado.
