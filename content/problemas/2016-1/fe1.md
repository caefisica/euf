---
title: Vibración de los átomos cuando un sólido se funde
topics: [ensembles, probabilidad]
---

# pt

Num modelo para um cristal sólido podemos supor que os $N$ átomos sejam equivalentes a $3N$ osciladores harmônicos clássicos, unidimensionais, independentes, de massa $m$, que oscilam com a mesma frequência angular $\omega$ em torno de sua posição de equilíbrio. A uma distância $x$ desta posição a energia potencial é dada por $U=m\omega^2x^2/2$. Conhecendo-se alguns dados experimentais, é possível estimar, em termos da distância inter-atômica a baixas temperaturas $d$, a raiz do deslocamento quadrático médio dos átomos quando ocorre a fusão. A resolução dos itens abaixo permite fazer esta estimativa. Suponha que o sólido se encontre em equilíbrio térmico a uma temperatura absoluta $T$.

(a) Considere que o número de estados numa célula do espaço de fase $(x,p)$ seja dado por $(dxdp)/h$, onde $h$ é a constante de Planck. Obtenha a função de partição para o oscilador harmônico, $Z(T,\omega)$.

(b) Calcule o número médio de osciladores cuja posição se encontra entre $x$ e $x+dx$.

(c) Obtenha uma expressão para a energia potencial média, $\langle U\rangle$ por oscilador unidimensional. Compare o resultado com o valor esperado pelo teorema da equipartição.

(d) Seja $x_0^2$ o deslocamento quadrático médio em torno do equilíbrio quando o sólido se funde e seja $f=x_0/d$. Usando $\langle U\rangle=m\omega^2x_0^2/2$, estime $f$ para um dado elemento cuja massa atômica é $m=1{,}0\times10^{-25}$ kg, a temperatura de fusão é $T_F=1400$ K, $d=(10/3)$ Å $=(10/3)\times10^{-10}$ m e a frequência é tal que $\hbar\omega/k_B=300$ K.

# es

En un modelo de cristal sólido podemos suponer que los $N$ átomos equivalen a $3N$ osciladores armónicos clásicos, unidimensionales e independientes, de masa $m$, que oscilan con la misma frecuencia angular $\omega$ alrededor de su posición de equilibrio. A una distancia $x$ de esa posición, la energía potencial es $U=m\omega^2x^2/2$. Con algunos datos experimentales se puede estimar la raíz del desplazamiento cuadrático medio de los átomos cuando el sólido se funde, en función de la distancia interatómica a bajas temperaturas, $d$. Las partes siguientes llevan a esa estimación. Supón que el sólido está en equilibrio térmico a una temperatura absoluta $T$.

(a) El número de estados en una celda del espacio de fase $(x,p)$ es $(dxdp)/h$, donde $h$ es la constante de Planck. Obtén la función de partición del oscilador armónico, $Z(T,\omega)$.

(b) Calcula el número medio de osciladores cuya posición está entre $x$ y $x+dx$.

(c) Obtén una expresión para la energía potencial media, $\langle U\rangle$, por oscilador unidimensional. Compara el resultado con el valor que da el teorema de equipartición.

(d) Sea $x_0^2$ el desplazamiento cuadrático medio alrededor del equilibrio cuando el sólido se funde, y sea $f=x_0/d$. Con $\langle U\rangle=m\omega^2x_0^2/2$, estima $f$ para un elemento de masa atómica $m=1{,}0\times10^{-25}$ kg, temperatura de fusión $T_F=1400$ K, $d=(10/3)$ Å $=(10/3)\times10^{-10}$ m y una frecuencia tal que $\hbar\omega/k_B=300$ K.

# pistas

(a) Integra el factor de Boltzmann en $x$ y en $p$. Son dos integrales gaussianas: $\int_{-\infty}^{\infty}e^{-\alpha u^2}du=\sqrt{\pi/\alpha}$.

(b) Integra solo en $p$ para tener la probabilidad en $x$. Después multiplica por el número de osciladores.

(c) Promedia $U$ con la probabilidad de (b).

(d) Iguala las dos expresiones de $\langle U\rangle$ en $T_F$ y despeja $x_0$.

# resultados

(a) $Z=\dfrac{k_BT}{\hbar\omega}$

(b) $n(x)\,dx=3N\omega\sqrt{\dfrac m{2\pi k_BT}}\allowbreak\,e^{-m\omega^2x^2/(2k_BT)}\,dx$

(c) $\langle U\rangle=\dfrac12k_BT$, igual que en el teorema de equipartición.

(d) $f=\dfrac1{\omega d}\sqrt{\dfrac{k_BT_F}m}\approx0{,}03$

# solución

(a) La energía de un oscilador es $\dfrac{p^2}{2m}+\dfrac12m\omega^2x^2$. La función de partición suma el factor de Boltzmann en todos los estados, con $dx\,dp/h$ estados por celda:

$$Z=\frac1h\int_{-\infty}^{\infty}e^{-p^2/(2mk_BT)}\,dp\allowbreak\int_{-\infty}^{\infty}e^{-m\omega^2x^2/(2k_BT)}\,dx$$

Las dos integrales son gaussianas, $\int_{-\infty}^{\infty}e^{-\alpha u^2}du=\sqrt{\pi/\alpha}$:

$$\int_{-\infty}^{\infty}e^{-p^2/(2mk_BT)}\,dp=\sqrt{2\pi mk_BT}$$

$$\int_{-\infty}^{\infty}e^{-m\omega^2x^2/(2k_BT)}\,dx=\sqrt{\frac{2\pi k_BT}{m\omega^2}}$$

Al multiplicarlas se cancela $m$:

$$Z=\frac1h\cdot\frac{2\pi k_BT}\omega=\frac{k_BT}{\hbar\omega}$$

donde usamos $\hbar=h/2\pi$.

(b) La probabilidad de que un oscilador esté entre $x$ y $x+dx$, con cualquier momento, sale de integrar en $p$ el factor de Boltzmann dividido entre $Z$:

$$P(x)\,dx=\frac{dx}{hZ}\,e^{-m\omega^2x^2/(2k_BT)}\allowbreak\int_{-\infty}^{\infty}e^{-p^2/(2mk_BT)}\,dp$$

Con $hZ=2\pi k_BT/\omega$ y la integral de (a):

$$P(x)=\frac\omega{2\pi k_BT}\sqrt{2\pi mk_BT}\;e^{-m\omega^2x^2/(2k_BT)}=\omega\sqrt{\frac m{2\pi k_BT}}\;e^{-m\omega^2x^2/(2k_BT)}$$

Hay $3N$ osciladores independientes, así que el número medio es $3N$ veces la probabilidad:

$$n(x)\,dx=3N\omega\sqrt{\frac m{2\pi k_BT}}\;e^{-m\omega^2x^2/(2k_BT)}\,dx$$

(c) Promediamos $U=\frac12m\omega^2x^2$ con la probabilidad de (b):

$$\langle U\rangle=\frac12m\omega^2\int_{-\infty}^{\infty}x^2P(x)\,dx=\frac12m\omega^2\langle x^2\rangle$$

Para una gaussiana $e^{-\alpha x^2}$, el valor medio de $x^2$ es $1/(2\alpha)$. Aquí $\alpha=m\omega^2/(2k_BT)$:

$$\langle x^2\rangle=\frac{k_BT}{m\omega^2}$$

$$\langle U\rangle=\frac12m\omega^2\cdot\frac{k_BT}{m\omega^2}=\frac12k_BT$$

**Equipartición.** Cada término cuadrático de la energía aporta $\frac12k_BT$. La energía potencial es un solo término cuadrático, en $x$, así que los dos resultados coinciden.

(d) A la temperatura de fusión, igualamos las dos expresiones de $\langle U\rangle$:

$$\frac12m\omega^2x_0^2=\frac12k_BT_F\Rightarrow x_0=\frac1\omega\sqrt{\frac{k_BT_F}m}$$

$$f=\frac{x_0}d=\frac1{\omega d}\sqrt{\frac{k_BT_F}m}$$

**Frecuencia.** De $\hbar\omega/k_B=300$ K, con $k_B=1{,}38\times10^{-23}$ J/K y $\hbar=1{,}05\times10^{-34}$ J·s:

$$\omega=\frac{300\,k_B}\hbar\approx3{,}9\times10^{13}\ \text{s}^{-1}$$

**Raíz.**

$$\sqrt{\frac{k_BT_F}m}=\sqrt{\frac{1{,}38\times10^{-23}\cdot1400}{1{,}0\times10^{-25}}}\approx4{,}4\times10^2\ \text{m/s}$$

**Resultado.**

$$x_0\approx\frac{4{,}4\times10^2}{3{,}9\times10^{13}}\approx1{,}1\times10^{-11}\ \text{m}$$

$$f\approx\frac{1{,}1\times10^{-11}}{3{,}3\times10^{-10}}\approx0{,}03$$

El sólido se funde cuando los átomos vibran apenas un 3 % de la distancia que los separa.
