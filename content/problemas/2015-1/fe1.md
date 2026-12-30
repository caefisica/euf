---
title: Moléculas de dos niveles
topics: [entropia, ensembles]
---

# pt

Considere um sistema composto por um número grande $N$ de moléculas distinguíveis, que não interagem entre si. Cada molécula tem dois estados de energia possíveis: $0$ e $\epsilon>0$.

(a) Obtenha a densidade de entropia $S/N$ do sistema como função apenas da energia média por molécula $E/N$, de $\epsilon$ e da constante de Boltzmann $k_B$.

(b) Considerando o sistema em equilíbrio térmico à temperatura inversa $\beta=1/k_BT$, calcule $E/N$.

(c) Qual o valor máximo para $E/N$ no caso acima? Compare com o valor máximo dessa grandeza caso fosse possível que todos os elementos do sistema estivessem no estado de energia máxima.

# es

Considera un sistema formado por un número grande $N$ de moléculas distinguibles que no interactúan entre sí. Cada molécula tiene dos estados de energía posibles: $0$ y $\epsilon>0$.

(a) Obtén la densidad de entropía $S/N$ del sistema en función solo de la energía media por molécula $E/N$, de $\epsilon$ y de la constante de Boltzmann $k_B$.

(b) Con el sistema en equilibrio térmico a la temperatura inversa $\beta=1/k_BT$, calcula $E/N$.

(c) ¿Cuál es el valor máximo de $E/N$ en el caso anterior? Compáralo con el valor máximo de esa magnitud si fuera posible que todos los elementos del sistema estuvieran en el estado de energía máxima.

# pistas

(a) Con energía $E$ hay $n=E/\epsilon$ moléculas excitadas. Cuenta las formas de elegirlas y usa la fórmula de Stirling.

(b) Usa la función de partición de una molécula, o $1/T=\partial S/\partial E$ con el resultado de (a).

(c) ¿A qué tiende $E/N$ cuando $T\to\infty$?

# resultados

(a) Con $x=\dfrac{E}{N\epsilon}$: $\dfrac SN=-k_B\big[x\ln x+(1-x)\ln(1-x)\big]$

(b) $\dfrac EN=\dfrac\epsilon{e^{\beta\epsilon}+1}$

(c) $\dfrac\epsilon2$, el límite cuando $T\to\infty$: la mitad de $\epsilon$, el valor con todas las moléculas excitadas

# solución

(a) **Número de microestados.** Con energía $E$ hay $n=E/\epsilon$ moléculas excitadas. Son distinguibles, y las formas de elegirlas son:

$$\Omega=\frac{N!}{n!\,(N-n)!}$$

**Entropía.** Con $S=k_B\ln\Omega$ y la fórmula de Stirling, $\ln N!\approx N\ln N-N$, los términos lineales se cancelan:

$$\frac S{k_B}=N\ln N-n\ln n-(N-n)\ln(N-n)$$

Se escribe $n=xN$, con $x=E/N\epsilon$. Los términos con $\ln N$ se cancelan:

$$\frac SN=-k_B\big[x\ln x+(1-x)\ln(1-x)\big]$$

Con las variables del enunciado:

$$\begin{aligned}\frac SN=-k_B\bigg[&\frac E{N\epsilon}\ln\frac E{N\epsilon}\\&+\bigg(1-\frac E{N\epsilon}\bigg)\ln\bigg(1-\frac E{N\epsilon}\bigg)\bigg]\end{aligned}$$

(b) La función de partición de una molécula es $z=1+e^{-\beta\epsilon}$. Su energía media es:

$$\frac EN=\frac{0\cdot1+\epsilon e^{-\beta\epsilon}}{1+e^{-\beta\epsilon}}=\frac\epsilon{e^{\beta\epsilon}+1}$$

**Comprobación.** De (a) sale lo mismo:

$$\frac1T=\frac{\partial S}{\partial E}=\frac{k_B}\epsilon\ln\frac{1-x}x$$

Al despejar, $x=1/(e^{\beta\epsilon}+1)$.

(c) $E/N$ crece con la temperatura. Cuando $T\to\infty$, $\beta\epsilon\to0$ y los dos niveles se ocupan por igual:

$$\frac EN\to\frac\epsilon2$$

Es un límite: a temperatura finita $E/N$ siempre es menor.

**Comparación.** Con todas las moléculas en el nivel superior, $E/N=\epsilon$, el doble. En equilibrio con $T>0$ no se puede llegar ahí, porque el nivel inferior siempre está más ocupado. Para $E/N>\epsilon/2$ la entropía de (a) disminuye al aumentar la energía, lo que corresponde a una temperatura negativa.
