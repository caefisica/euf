---
title: Estado fundamental del oscilador armónico
topics: [oscilador]
---

# pt

Uma partícula de massa $m$ executa oscilações harmônicas, em uma dimensão, num potencial $U(x)=m\omega^2x^2/2$. Considere a partícula num estado cuja função de onda é $\psi(x)=Ae^{-bx^2}$, onde $A$ e $b$ são constantes.

(a) Escreva a equação de Schrödinger independente do tempo para este potencial.

(b) Determine o valor de $b$ para que $\psi(x)$ seja solução desta equação de Schrödinger, e o valor da energia associada a esta função de onda.

(c) Calcule a constante de normalização $A$.

(d) Classicamente, esta partícula oscilaria dentro do intervalo simétrico $[-x_{max},x_{max}]$, onde $x_{max}=[\hbar/m\omega]^{1/2}$. Calcule, usando a Mecânica Quântica, a probabilidade de se encontrar esta partícula no intervalo $[-x_{max},x_{max}]$. Compare este resultado com o esperado pela Mecânica Clássica.

# es

Una partícula de masa $m$ realiza oscilaciones armónicas, en una dimensión, en un potencial $U(x)=m\omega^2x^2/2$. Considera la partícula en un estado cuya función de onda es $\psi(x)=Ae^{-bx^2}$, donde $A$ y $b$ son constantes.

(a) Escribe la ecuación de Schrödinger independiente del tiempo para este potencial.

(b) Determina el valor de $b$ para que $\psi(x)$ sea solución de esta ecuación de Schrödinger, y el valor de la energía asociada a esta función de onda.

(c) Calcula la constante de normalización $A$.

(d) Clásicamente, esta partícula oscilaría dentro del intervalo simétrico $[-x_{max},x_{max}]$, donde $x_{max}=[\hbar/m\omega]^{1/2}$. Calcula, con la mecánica cuántica, la probabilidad de encontrar esta partícula en el intervalo $[-x_{max},x_{max}]$. Compara este resultado con el esperado por la mecánica clásica.

# pistas

(a) Reemplaza $p$ por $-i\hbar\,d/dx$ en $H=p^2/2m+U$.

(b) Sustituye $\psi$. Los términos en $x^2$ y los constantes deben cumplirse por separado.

(c) Usa $\int_{-\infty}^\infty e^{-\alpha x^2}dx=\sqrt{\pi/\alpha}$.

(d) Con $u=x/x_{max}$, queda la integral de $e^{-u^2}$ entre 0 y 1. Desarrolla la exponencial en serie.

# resultados

(a) $-\dfrac{\hbar^2}{2m}\dfrac{d^2\psi}{dx^2}+\dfrac12m\omega^2x^2\psi=E\psi$

(b) $b=\dfrac{m\omega}{2\hbar}$ y $E=\dfrac{\hbar\omega}2$

(c) $A=\bigg(\dfrac{m\omega}{\pi\hbar}\bigg)^{1/4}$

(d) $P=\dfrac2{\sqrt\pi}\displaystyle\int_0^1e^{-u^2}du\approx0{,}84$

Clásicamente sería 1. Hay cerca de un 16 % de probabilidad de encontrarla en la región prohibida.

# solución

(a) Con $p\to-i\hbar\,d/dx$:

$$-\frac{\hbar^2}{2m}\frac{d^2\psi}{dx^2}+\frac12m\omega^2x^2\psi=E\psi$$

(b) **Derivadas.**

$$\psi'=-2bx\,\psi$$

$$\psi''=(4b^2x^2-2b)\,\psi$$

**Sustitución.** Se divide entre $\psi$:

$$-\frac{\hbar^2}{2m}(4b^2x^2-2b)+\frac12m\omega^2x^2=E$$

**Términos en $x^2$.** La igualdad vale para todo $x$, así que su coeficiente es nulo:

$$\frac{2\hbar^2b^2}m=\frac{m\omega^2}2\;\Rightarrow\;b=\frac{m\omega}{2\hbar}$$

La raíz negativa no sirve, porque $\psi$ crecería sin límite.

**Término constante.**

$$E=\frac{\hbar^2b}m=\frac{\hbar\omega}2$$

Es la energía del estado fundamental.

(c) **Normalización.** Con $2b=m\omega/\hbar$:

$$|A|^2\int_{-\infty}^\infty e^{-2bx^2}dx=|A|^2\sqrt{\frac{\pi\hbar}{m\omega}}=1$$

$$A=\bigg(\frac{m\omega}{\pi\hbar}\bigg)^{1/4}$$

(d) **Probabilidad.** El integrando es par:

$$P=2\sqrt{\frac{m\omega}{\pi\hbar}}\int_0^{x_{max}}e^{-m\omega x^2/\hbar}\,dx$$

Con $u=x/x_{max}$:

$$P=\frac2{\sqrt\pi}\int_0^1e^{-u^2}du$$

**Integral.** Se integra la serie de $e^{-u^2}$ término a término:

$$\int_0^1e^{-u^2}du=1-\frac13+\frac1{10}-\frac1{42}+\frac1{216}-\cdots$$

$$\int_0^1e^{-u^2}du\approx0{,}747$$

$$P\approx1{,}128\cdot0{,}747\approx0{,}84$$

**Comparación.** En $x_{max}$, $U=\hbar\omega/2=E$: es el punto de retorno clásico, y una partícula clásica está siempre dentro del intervalo, con probabilidad 1. En la mecánica cuántica la función de onda entra en la región con $U>E$, y queda un 16 % de probabilidad fuera.
