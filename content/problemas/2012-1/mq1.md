---
title: Pozo infinito con una pequeña corrección
topics: [potenciales-1d, perturbaciones]
---

# pt

Considere o problema unidimensional quântico de uma partícula de massa $m$ sujeita ao potencial

$$V(x)=\begin{cases}+\infty&,x<0\\0&,0<x<a\\+\infty&,x>a\end{cases}$$

(a) Escreva a equação de Schrödinger independente do tempo para este problema.

(b) Resolva a equação, achando todas as soluções aceitáveis independentes. Isto é: determine todos os valores possíveis para a energia, $E_n$, e as funções de onda normalizadas correspondentes, $\psi_n(x)$.

(c) Suponha agora que, na verdade, o potencial total tenha a forma $V_{total}(x)=V(x)+W(x)$, sendo $W(x)$ uma pequena correção dada por

$$W(x)=\begin{cases}0&,x<0\\W_0\sin\frac{\pi x}a&,0<x<a\\0&,x>a\end{cases}$$

Usando teoria de perturbações de primeira ordem, calcule a correção para a energia do estado fundamental obtida no item anterior.

# es

Considera el problema cuántico unidimensional de una partícula de masa $m$ sujeta al potencial

$$V(x)=\begin{cases}+\infty&,x<0\\0&,0<x<a\\+\infty&,x>a\end{cases}$$

(a) Escribe la ecuación de Schrödinger independiente del tiempo para este problema.

(b) Resuelve la ecuación y halla todas las soluciones aceptables independientes. Es decir: determina todos los valores posibles de la energía, $E_n$, y las funciones de onda normalizadas correspondientes, $\psi_n(x)$.

(c) Supón ahora que, en realidad, el potencial total tiene la forma $V_{total}(x)=V(x)+W(x)$, donde $W(x)$ es una pequeña corrección dada por

$$W(x)=\begin{cases}0&,x<0\\W_0\sin\frac{\pi x}a&,0<x<a\\0&,x>a\end{cases}$$

Con teoría de perturbaciones de primer orden, calcula la corrección a la energía del estado fundamental obtenida en la parte anterior.

# pistas

(a) ¿Cuánto vale $\psi$ donde el potencial es infinito?

(b) Las soluciones son senos y cosenos. Impón $\psi(0)=\psi(a)=0$.

(c) $\Delta E_1=\langle\psi_1|W|\psi_1\rangle$. Para integrar $\sin^3$, usa $\sin^3u=\sin u\,(1-\cos^2u)$.

# resultados

(a) $-\dfrac{\hbar^2}{2m}\dfrac{d^2\psi}{dx^2}=E\psi$ para $0<x<a$, con $\psi=0$ fuera y en los bordes

(b) Con $n=1,2,3,\ldots$:

- $E_n=\dfrac{n^2\pi^2\hbar^2}{2ma^2}$
- $\psi_n(x)=\sqrt{\dfrac2a}\sin\dfrac{n\pi x}a$ dentro del pozo

(c) $\Delta E_1=\dfrac{8W_0}{3\pi}\approx0{,}85\,W_0$

# solución

(a) **Dentro del pozo.** $V=0$:

$$-\frac{\hbar^2}{2m}\frac{d^2\psi}{dx^2}=E\psi,\qquad0<x<a$$

**Fuera.** El potencial es infinito y $\psi=0$. Por continuidad, $\psi(0)=\psi(a)=0$.

(b) **Solución general.** Con $k=\sqrt{2mE}/\hbar$:

$$\psi(x)=A\sin kx+B\cos kx$$

**Bordes.** $\psi(0)=0$ da $B=0$. $\psi(a)=0$ da $\sin ka=0$:

$$ka=n\pi,\qquad n=1,2,3,\ldots$$

$n=0$ da $\psi=0$, y un $n$ negativo solo cambia el signo de $\psi$. Si $E\leq0$, ninguna solución se anula en los dos bordes.

**Energías.**

$$E_n=\frac{\hbar^2k^2}{2m}=\frac{n^2\pi^2\hbar^2}{2ma^2}$$

**Normalización.**

$$|A|^2\int_0^a\sin^2\frac{n\pi x}a\,dx=|A|^2\,\frac a2=1$$

$$\psi_n(x)=\sqrt{\frac2a}\sin\frac{n\pi x}a$$

(c) **Primer orden.**

$$\Delta E_1=\int_0^a|\psi_1|^2\,W\,dx=\frac{2W_0}a\int_0^a\sin^3\frac{\pi x}a\,dx$$

**Cambio de variable.** Con $u=\pi x/a$, $dx=(a/\pi)\,du$:

$$\Delta E_1=\frac{2W_0}\pi\int_0^\pi\sin^3u\,du$$

**Integral.** Con $\sin^3u=\sin u\,(1-\cos^2u)$:

$$\int_0^\pi\sin^3u\,du=\bigg[-\cos u+\frac{\cos^3u}3\bigg]_0^\pi=\frac43$$

**Corrección.**

$$\Delta E_1=\frac{2W_0}\pi\cdot\frac43=\frac{8W_0}{3\pi}\approx0{,}85\,W_0$$

Es casi $W_0$, porque en el estado fundamental la partícula está sobre todo en el centro, donde $W$ es máximo.
