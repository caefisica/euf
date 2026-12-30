---
title: Un pozo de profundidad finita
topics: [potenciales-1d]
---

# pt

Considere a dinâmica quântica unidimensional (eixo $x$) de uma partícula de massa $m$ sujeita a um potencial de poço finito dado por ($V_0>0$)

$$V(x)=\begin{cases}0,&\text{se }0<x<a,\\V_0,&\text{se }x<0\text{ ou }x>a.\end{cases}$$

Nos itens abaixo considere a situação em que a energia $E$ é tal que $E<V_0$.

(a) Escreva a equação de Schrödinger independente do tempo nas três regiões do espaço e suas soluções gerais.

(b) Quais são as condições de contorno que a função de onda deve satisfazer em $x=0$ e $x=a$?

(c) Existe uma probabilidade não nula de encontrar a partícula no intervalo entre $x=a$ e $x=a+b$, onde $b>0$? Justifique sua resposta.

(d) Em uma medida de energia total da partícula, é possível encontrar **qualquer** valor pertencente ao intervalo $[0,V_0]$? Justifique sua resposta.

(e) Determine os autovalores de energia no caso do poço infinito, ou seja, se $V_0\to\infty$.

# es

Considera la dinámica cuántica unidimensional (eje $x$) de una partícula de masa $m$ en un pozo de potencial finito dado por ($V_0>0$)

$$V(x)=\begin{cases}0,&\text{si }0<x<a,\\V_0,&\text{si }x<0\text{ o }x>a.\end{cases}$$

En todas las partes, considera que la energía $E$ cumple $E<V_0$.

(a) Escribe la ecuación de Schrödinger independiente del tiempo en las tres regiones del espacio y sus soluciones generales.

(b) ¿Qué condiciones de contorno debe cumplir la función de onda en $x=0$ y $x=a$?

(c) ¿Hay una probabilidad no nula de encontrar la partícula en el intervalo entre $x=a$ y $x=a+b$, con $b>0$? Justifica tu respuesta.

(d) En una medida de la energía total de la partícula, ¿se puede encontrar **cualquier** valor del intervalo $[0,V_0]$? Justifica tu respuesta.

(e) Determina los autovalores de la energía en el caso del pozo infinito, es decir, si $V_0\to\infty$.

# pistas

(a) Compara el signo de $E-V$ dentro y fuera. ¿Dónde oscila la solución y dónde es exponencial?

(b) El potencial tiene un salto finito en los bordes.

(c) ¿Puede anularse la función de onda en todo ese intervalo?

(d) Cuenta las condiciones y las constantes libres que quedan después de exigir que $\psi$ no crezca sin límite.

(e) Fuera del pozo la función de onda se anula. ¿Qué pasa entonces en los bordes?

# resultados

(a) Con $k=\sqrt{2mE}/\hbar$ y $\kappa=\sqrt{2m(V_0-E)}/\hbar$:

- Fuera, $\psi''=\kappa^2\psi$. Para $x<0$, $\psi=Ae^{\kappa x}+Be^{-\kappa x}$. Para $x>a$, $\psi=Fe^{\kappa x}+Ge^{-\kappa x}$.
- Dentro, $\psi''=-k^2\psi$ y $\psi=C\sin kx+D\cos kx$.

Si ya usaste que $\psi$ no puede crecer sin límite, $B=F=0$.

(b) $\psi$ y $\psi'$ son continuas en $x=0$ y en $x=a$.

(c) Sí. Tu respuesta debe decir que allí $\psi=Ge^{-\kappa x}$ con $G\ne0$, y que la integral de $|\psi|^2$ en el intervalo es positiva.

(d) No. Tu respuesta debe decir que las condiciones de (b) solo se cumplen para un conjunto discreto de energías.

(e) $E_n=\dfrac{n^2\pi^2\hbar^2}{2ma^2}$, con $n=1,2,3,\ldots$

# solución

(a) **Dentro**, $0<x<a$, con $V=0$:

$$-\frac{\hbar^2}{2m}\psi''=E\psi\;\Rightarrow\;\psi''=-k^2\psi$$

$$k=\frac{\sqrt{2mE}}{\hbar},\quad\psi=C\sin kx+D\cos kx$$

**Fuera**, $x<0$ o $x>a$, con $V=V_0$:

$$-\frac{\hbar^2}{2m}\psi''+V_0\psi=E\psi\;\Rightarrow\;\psi''=\kappa^2\psi$$

$$\kappa=\frac{\sqrt{2m(V_0-E)}}{\hbar}$$

Como $E<V_0$, $\kappa$ es real y las soluciones son exponenciales:

- $x<0$: $\psi=Ae^{\kappa x}+Be^{-\kappa x}$
- $x>a$: $\psi=Fe^{\kappa x}+Ge^{-\kappa x}$

**Lejos del pozo.** $\psi$ debe poder normalizarse. $e^{-\kappa x}$ crece sin límite cuando $x\to-\infty$ y $e^{\kappa x}$ cuando $x\to\infty$, así que $B=0$ y $F=0$.

(b) El salto del potencial es finito, así que $\psi''$ también lo es. Por eso $\psi$ y $\psi'$ son continuas en los dos bordes:

- En $x=0$: $A=D$ y $\kappa A=kC$
- En $x=a$, para $\psi$: $C\sin ka+D\cos ka=Ge^{-\kappa a}$
- En $x=a$, para $\psi'$: $k(C\cos ka-D\sin ka)=-\kappa Ge^{-\kappa a}$

(c) Sí. En esa región $\psi=Ge^{-\kappa x}$, y la probabilidad es

$$P=\int_a^{a+b}|G|^2e^{-2\kappa x}\,dx$$

$$P=\frac{|G|^2}{2\kappa}e^{-2\kappa a}\left(1-e^{-2\kappa b}\right)$$

Es positiva si $G\ne0$. Y $G$ no puede ser cero: tendríamos $\psi(a)=\psi'(a)=0$, y entonces $\psi$ sería nula en todo el espacio.

Clásicamente la partícula no podría estar ahí, porque su energía es menor que $V_0$.

(d) No. Hay cuatro condiciones para las constantes $A$, $C$, $D$ y $G$. Las dos de $x=0$ dan $D=A$ y $C=\kappa A/k$. En $x=a$ dividimos la condición de $\psi'$ entre la de $\psi$:

$$k\,\frac{\kappa\cos ka-k\sin ka}{\kappa\sin ka+k\cos ka}=-\kappa$$

$$2k\kappa\cos ka=(k^2-\kappa^2)\sin ka$$

$$\tan ka=\frac{2k\kappa}{k^2-\kappa^2}$$

Como $k$ y $\kappa$ dependen de $E$, esta ecuación solo se cumple para algunos valores aislados de la energía. Una medida que dé un valor menor que $V_0$ da siempre uno de ellos.

(e) Cuando $V_0\to\infty$, $\kappa\to\infty$ y $\psi$ se anula fuera del pozo. Por continuidad, también en los bordes:

$$\psi(0)=0\;\Rightarrow\;D=0$$

$$\psi(a)=C\sin ka=0\;\Rightarrow\;ka=n\pi$$

Con $n=0$ la función sería nula, así que $n=1,2,3,\ldots$:

$$E_n=\frac{\hbar^2k^2}{2m}=\frac{n^2\pi^2\hbar^2}{2ma^2}$$
