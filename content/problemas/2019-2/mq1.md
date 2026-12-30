---
title: Pozo infinito con una parábola como estado inicial
topics: [potenciales-1d, formalismo]
---

# pt

Considere a dinâmica quântica unidimensional de uma partícula de massa $m$ sujeita ao potencial

$$V(x)=\begin{cases}0,&0\le x\le a,\\+\infty,&x<0\ \text{e}\ x>a,\end{cases}$$

onde $a$ é uma constante positiva.

(a) Escreva a equação de Schrödinger para o sistema e determine os autovalores de energia e as respectivas autofunções. Não é necessário normalizar as autofunções.

(b) Considere agora que no instante inicial, $t=0$, a função de onda da partícula é dada por

$$\begin{aligned}&\psi(x,0)=\\&\begin{cases}A(Bx-x^2),&0\le x\le a,\\0,&x<0\ \text{e}\ x>a,\end{cases}\end{aligned}$$

onde $A$ e $B$ são constantes reais. Determine o valor da constante $B$ em termos de $a$ de modo que $\psi(x,0)$ seja uma possível função de onda para a partícula.

(c) Determine a constante $A$ em termos de $a$.

(d) Determine o valor esperado da energia cinética da partícula no instante inicial.

# es

Considera la dinámica cuántica unidimensional de una partícula de masa $m$ sujeta al potencial

$$V(x)=\begin{cases}0,&0\le x\le a,\\+\infty,&x<0\ \text{y}\ x>a,\end{cases}$$

donde $a$ es una constante positiva.

(a) Escribe la ecuación de Schrödinger del sistema y determina los autovalores de energía y sus autofunciones. No es necesario normalizarlas.

(b) Ahora, en el instante inicial $t=0$, la función de onda de la partícula es

$$\begin{aligned}&\psi(x,0)=\\&\begin{cases}A(Bx-x^2),&0\le x\le a,\\0,&x<0\ \text{y}\ x>a,\end{cases}\end{aligned}$$

donde $A$ y $B$ son constantes reales. Determina el valor de $B$ en términos de $a$ para que $\psi(x,0)$ sea una función de onda posible para la partícula.

(c) Determina la constante $A$ en términos de $a$.

(d) Determina el valor esperado de la energía cinética de la partícula en el instante inicial.

# pistas

(a) Dentro del pozo la partícula es libre. ¿Cuánto debe valer la función de onda en las paredes?

(b) La función de onda debe ser continua en $x=0$ y en $x=a$.

(c) La probabilidad total de encontrar la partícula en el pozo es 1.

(d) Aplica $-\dfrac{\hbar^2}{2m}\dfrac{d^2}{dx^2}$ a la parábola. La segunda derivada es una constante.

# resultados

(a) Dentro del pozo:

$$-\frac{\hbar^2}{2m}\frac{d^2\varphi}{dx^2}=E\varphi$$

$$E_n=\frac{n^2\pi^2\hbar^2}{2ma^2},\quad\varphi_n(x)\propto\sin\frac{n\pi x}a$$

con $n=1,2,3,\ldots$ Fuera del pozo, $\varphi_n=0$.

(b) $B=a$

(c) $A=\sqrt{\dfrac{30}{a^5}}$. También vale con signo menos.

(d) $\langle K\rangle=\dfrac{5\hbar^2}{ma^2}$

# solución

(a) **Ecuación.** Fuera del pozo el potencial es infinito y $\varphi=0$. Dentro, $V=0$:

$$-\frac{\hbar^2}{2m}\frac{d^2\varphi}{dx^2}=E\varphi$$

Con $k=\sqrt{2mE}/\hbar$, queda $\varphi''=-k^2\varphi$, y la solución general es:

$$\varphi(x)=C\sin kx+D\cos kx$$

**Paredes.** La función de onda es continua, así que se anula en las dos paredes. En $x=0$:

$$\varphi(0)=D=0$$

En $x=a$, con $C\ne0$:

$$C\sin ka=0\Rightarrow ka=n\pi,\quad n=1,2,3,\ldots$$

El valor $n=0$ da $\varphi=0$ en todas partes, y los negativos solo cambian el signo de $\varphi$.

**Energías.** Despejamos $E$ de $k=n\pi/a$:

$$E_n=\frac{\hbar^2k^2}{2m}=\frac{n^2\pi^2\hbar^2}{2ma^2}$$

$$\varphi_n(x)=C\sin\frac{n\pi x}a$$

(b) La función $\psi(x,0)$ debe anularse en las dos paredes. En $x=0$ ya se cumple. En $x=a$:

$$A(Ba-a^2)=0\Rightarrow B=a$$

(c) Normalizamos $\psi(x,0)=A(ax-x^2)$:

$$A^2\int_0^a(ax-x^2)^2dx=1$$

Desarrollamos el cuadrado e integramos:

$$\int_0^a(a^2x^2-2ax^3+x^4)\,dx\allowbreak=a^5\left(\frac13-\frac12+\frac15\right)=\frac{a^5}{30}$$

$$A=\sqrt{\frac{30}{a^5}}$$

(d) **Operador.** La energía cinética es $K=-\dfrac{\hbar^2}{2m}\dfrac{d^2}{dx^2}$. La segunda derivada de $ax-x^2$ es $-2$:

$$K\psi=-\frac{\hbar^2}{2m}(-2A)=\frac{\hbar^2A}m$$

**Valor esperado.** Integramos $\psi K\psi$:

$$\langle K\rangle=\frac{\hbar^2A^2}m\int_0^a(ax-x^2)\,dx$$

La integral vale $\dfrac{a^3}2-\dfrac{a^3}3=\dfrac{a^3}6$:

$$\langle K\rangle=\frac{\hbar^2}m\cdot\frac{30}{a^5}\cdot\frac{a^3}6=\frac{5\hbar^2}{ma^2}$$

**Comprobación.** El nivel más bajo es $E_1=\dfrac{\pi^2}2\dfrac{\hbar^2}{ma^2}\approx4{,}93\dfrac{\hbar^2}{ma^2}$. El valor esperado queda apenas por encima, como debe ser: la parábola se parece mucho a $\sin(\pi x/a)$.
