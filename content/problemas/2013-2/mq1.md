---
title: Partícula en una caja que se abre
topics: [potenciales-1d, formalismo]
---

# pt

Considere o problema de uma partícula de massa $m$ cujo movimento ao longo do eixo-$x$ está restrito ao intervalo $0\leq x\leq a$, isto é, ela encontra-se confinada em uma caixa com paredes colocadas nas posições $x=0$ e $x=a$.

(a) Determine a função de onda e a energia do estado fundamental.

(b) Suponha que a partícula seja descrita pela seguinte função de onda:

$$\psi(x)=A\bigg[\sin\frac{\pi x}a-3i\sin\frac{2\pi x}a\bigg],$$

onde $A$ é uma constante de normalização. Determine $A$ e calcule a probabilidade de obter o resultado $2\pi^2\hbar^2/ma^2$ para a medida da energia.

(c) Suponha agora que a partícula esteja no estado fundamental. Qual é a distribuição de probabilidades do momento da partícula nesse estado?

(d) Considerando novamente que a partícula esteja no estado fundamental, suponha que as paredes sejam removidas, de forma instantânea, deixando a partícula livre ($\hat{\mathcal H}=\hat p^2/2m$). Qual é a energia dessa partícula livre?

# es

Considera el problema de una partícula de masa $m$ cuyo movimiento a lo largo del eje $x$ está restringido al intervalo $0\leq x\leq a$, es decir, está confinada en una caja con paredes en las posiciones $x=0$ y $x=a$.

(a) Determina la función de onda y la energía del estado fundamental.

(b) Supón que la partícula se describe con la siguiente función de onda:

$$\psi(x)=A\bigg[\sin\frac{\pi x}a-3i\sin\frac{2\pi x}a\bigg],$$

donde $A$ es una constante de normalización. Determina $A$ y calcula la probabilidad de obtener el resultado $2\pi^2\hbar^2/ma^2$ al medir la energía.

(c) Supón ahora que la partícula está en el estado fundamental. ¿Cuál es la distribución de probabilidad del momento de la partícula en ese estado?

(d) Con la partícula de nuevo en el estado fundamental, supón que las paredes se quitan de forma instantánea y dejan la partícula libre ($\hat{\mathcal H}=\hat p^2/2m$). ¿Cuál es la energía de esa partícula libre?

# pistas

(a) La función de onda se anula en las dos paredes.

(b) $2\pi^2\hbar^2/ma^2$ es la energía de uno de los niveles. Escribe $\psi$ en términos de los estados normalizados.

(c) Calcula la transformada de Fourier de $\psi_1$. El resultado es el módulo al cuadrado.

(d) La función de onda no cambia en el instante en que se quitan las paredes. ¿Es un estado con energía definida de la partícula libre?

# resultados

(a) $\psi_1(x)=\sqrt{\dfrac2a}\,\sin\dfrac{\pi x}a$ y $E_1=\dfrac{\pi^2\hbar^2}{2ma^2}$

(b) $A=\dfrac1{\sqrt{5a}}$, salvo una fase, y la probabilidad es $\dfrac9{10}$

(c) $|\phi(p)|^2=\dfrac{4\pi a}\hbar\,\dfrac{\cos^2(pa/2\hbar)}{\big[\pi^2-(pa/\hbar)^2\big]^2}$

(d) No tiene una energía definida. Su valor medio es $\langle E\rangle=\dfrac{\pi^2\hbar^2}{2ma^2}$, el mismo que antes.

# solución

(a) **Ecuación dentro de la caja.**

$$-\frac{\hbar^2}{2m}\psi''=E\psi\;\Rightarrow\;\psi=C\sin kx+D\cos kx$$

con $k=\sqrt{2mE}/\hbar$.

**Paredes.** $\psi(0)=0$ da $D=0$. $\psi(a)=0$ da $ka=n\pi$, con $n=1,2,\ldots$:

$$E_n=\frac{n^2\pi^2\hbar^2}{2ma^2}$$

**Normalización.** La integral de $\sin^2(n\pi x/a)$ en la caja es $a/2$, así que $C=\sqrt{2/a}$.

**Estado fundamental.** Es $n=1$:

$$\psi_1(x)=\sqrt{\frac2a}\,\sin\frac{\pi x}a,\quad E_1=\frac{\pi^2\hbar^2}{2ma^2}$$

(b) **En términos de los estados normalizados.**

$$\psi=A\sqrt{\frac a2}\,\big[\psi_1-3i\,\psi_2\big]$$

**Normalización.** $\psi_1$ y $\psi_2$ son ortonormales:

$$|A|^2\,\frac a2\,(1+9)=1\;\Rightarrow\;A=\frac1{\sqrt{5a}}$$

Con ese valor, $\psi=\dfrac{\psi_1-3i\,\psi_2}{\sqrt{10}}$.

**Probabilidad.** La energía pedida es la del nivel $n=2$:

$$E_2=\frac{4\pi^2\hbar^2}{2ma^2}=\frac{2\pi^2\hbar^2}{ma^2}$$

$$P(E_2)=\bigg|\frac{-3i}{\sqrt{10}}\bigg|^2=\frac9{10}$$

(c) **Amplitud de momento.** Con $q=p/\hbar$:

$$\phi(p)=\frac1{\sqrt{2\pi\hbar}}\sqrt{\frac2a}\int_0^a\sin\frac{\pi x}a\,e^{-iqx}dx$$

**Integral.** Con $\kappa=\pi/a$ y $\sin\kappa x=(e^{i\kappa x}-e^{-i\kappa x})/2i$:

$$I=\frac1{2i}\int_0^a\big[e^{i(\kappa-q)x}-e^{-i(\kappa+q)x}\big]dx$$

Como $e^{\pm i\kappa a}=-1$, los dos numeradores son iguales salvo el signo:

$$I=\frac{1+e^{-iqa}}2\bigg[\frac1{\kappa-q}+\frac1{\kappa+q}\bigg]$$

$$I=\frac{\kappa\,(1+e^{-iqa})}{\kappa^2-q^2}$$

**Módulo al cuadrado.** Con $|1+e^{-iqa}|^2=4\cos^2(qa/2)$:

$$|\phi(p)|^2=\frac1{\pi\hbar a}\cdot\frac{4\kappa^2\cos^2(qa/2)}{(\kappa^2-q^2)^2}$$

Al multiplicar numerador y denominador por $a^4$:

$$|\phi(p)|^2=\frac{4\pi a}\hbar\,\frac{\cos^2(pa/2\hbar)}{\big[\pi^2-(pa/\hbar)^2\big]^2}$$

Es par, así que $\langle p\rangle=0$. En $p=\pm\pi\hbar/a$ el coseno también se anula y el valor es finito, $a/4\pi\hbar$. El momento no se limita a esos dos valores, porque $\psi_1$ solo existe dentro de la caja.

(d) **Justo después.** El cambio es instantáneo y la función de onda sigue siendo $\psi_1$, nula fuera de $0\leq x\leq a$. Ya no es un estado propio del nuevo hamiltoniano: la partícula libre puede dar cualquier energía $p^2/2m$, con la distribución de (c).

**Valor medio.** Dentro de la caja el hamiltoniano anterior también era solo cinético:

$$\langle E\rangle=\frac{\hbar^2}{2m}\int_0^a|\psi_1'|^2dx=\frac{\hbar^2}{2m}\cdot\frac{\pi^2}{a^2}$$

$$\langle E\rangle=\frac{\pi^2\hbar^2}{2ma^2}$$

Quitar las paredes no cambia la energía media. Como $\hat p$ conmuta con el nuevo hamiltoniano, se conserva a partir de ahí.
