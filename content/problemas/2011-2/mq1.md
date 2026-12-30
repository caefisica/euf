---
title: Electrón en el tercer estado de un pozo infinito
topics: [potenciales-1d]
---

# pt

Considere um elétron que se encontra confinado dentro de um poço de potencial unidimensional $V(x)$ dado por

$$V(x)=\begin{cases}+\infty&,x<0\\0&,0<x<d\\+\infty&,x>d\end{cases}$$

(a) Escreva a equação de Schrödinger para este elétron e as condições de contorno que devem ser satisfeitas pelas funções de onda.

(b) Obtenha as funções de onda normalizadas e determine os valores das energias permitidas para este elétron.

(c) Admita agora que este elétron se encontre no estado quântico cuja função de onda dentro do poço é dada por

$$\psi(x)=\sqrt{\frac2d}\,\sin\bigg(\frac{3\pi x}d\bigg).$$

Determine o número quântico $n$ do estado ocupado por este elétron e seu comprimento de onda nesse estado.

(d) Determine a probabilidade de encontrar este elétron entre $x=0$ e $x=d/6$.

# es

Considera un electrón confinado dentro de un pozo de potencial unidimensional $V(x)$ dado por

$$V(x)=\begin{cases}+\infty&,x<0\\0&,0<x<d\\+\infty&,x>d\end{cases}$$

(a) Escribe la ecuación de Schrödinger para este electrón y las condiciones de contorno que deben cumplir las funciones de onda.

(b) Obtén las funciones de onda normalizadas y determina los valores de las energías permitidas para este electrón.

(c) Supón ahora que este electrón está en el estado cuántico cuya función de onda dentro del pozo es

$$\psi(x)=\sqrt{\frac2d}\,\sin\bigg(\frac{3\pi x}d\bigg).$$

Determina el número cuántico $n$ del estado que ocupa este electrón y su longitud de onda en ese estado.

(d) Determina la probabilidad de encontrar este electrón entre $x=0$ y $x=d/6$.

# pistas

(a) Donde el potencial es infinito, $\psi=0$. La función de onda es continua.

(b) Impón las dos condiciones a $A\sin kx+B\cos kx$.

(c) Compara con $\psi_n$ de (b). La longitud de onda es $2\pi/k$.

(d) Divide el pozo según los ceros y los máximos de $|\psi|^2$. ¿Cuántos tramos iguales hay?

# resultados

(a) $-\dfrac{\hbar^2}{2m}\dfrac{d^2\psi}{dx^2}=E\psi$ para $0<x<d$, con $\psi(0)=\psi(d)=0$

(b) Con $n=1,2,3,\ldots$:

- $\psi_n(x)=\sqrt{\dfrac2d}\sin\dfrac{n\pi x}d$
- $E_n=\dfrac{n^2\pi^2\hbar^2}{2md^2}$

(c) $n=3$ y $\lambda=\dfrac{2d}3$

(d) $\dfrac16$

# solución

(a) **Dentro del pozo.** $V=0$:

$$-\frac{\hbar^2}{2m}\frac{d^2\psi}{dx^2}=E\psi,\qquad0<x<d$$

**Contorno.** Fuera $\psi=0$. Como $\psi$ es continua, $\psi(0)=\psi(d)=0$.

(b) **Solución general.** Con $k=\sqrt{2mE}/\hbar$:

$$\psi(x)=A\sin kx+B\cos kx$$

$\psi(0)=0$ da $B=0$. $\psi(d)=0$ da $\sin kd=0$:

$$k_n=\frac{n\pi}d,\qquad n=1,2,3,\ldots$$

**Energías.**

$$E_n=\frac{\hbar^2k_n^2}{2m}=\frac{n^2\pi^2\hbar^2}{2md^2}$$

**Normalización.**

$$|A|^2\int_0^d\sin^2\frac{n\pi x}d\,dx=|A|^2\,\frac d2=1$$

$$\psi_n(x)=\sqrt{\frac2d}\sin\frac{n\pi x}d$$

(c) **Número cuántico.** $3\pi x/d=n\pi x/d$ da $n=3$.

**Longitud de onda.** Con $k=3\pi/d$:

$$\lambda=\frac{2\pi}k=\frac{2d}3$$

En el pozo caben tres medias ondas.

(d) **Integral.** Con $\sin^2u=\frac12(1-\cos2u)$:

$$P=\frac2d\int_0^{d/6}\sin^2\frac{3\pi x}d\,dx$$

$$P=\frac1d\bigg[x-\frac d{6\pi}\sin\frac{6\pi x}d\bigg]_0^{d/6}$$

En $x=d/6$, $\sin\pi=0$:

$$P=\frac16$$

**Comprobación.** $|\psi|^2$ tiene tres lóbulos iguales y simétricos. De $0$ a $d/6$ hay medio lóbulo, un sexto del total.
