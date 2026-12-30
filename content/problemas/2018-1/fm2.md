---
title: Dispersión Compton inversa
topics: [cuantos, relatividad]
---

# pt

O processo de **espalhamento Compton inverso** é um dos mecanismos para a produção de fótons de alta energia a partir da colisão entre elétrons relativísticos e fótons de baixa energia. Um exemplo é o caso de elétrons de altas energias que se propagam pelo espaço e podem colidir com fótons da radiação cósmica de fundo, gerando fótons na região de raios-X.

![Inicial: um fóton de energia Ei vai para a direita e um elétron de momento pe vai para a esquerda. Final: o fóton de energia Ef vai para a esquerda e o elétron aparece com um momento menor.](fm2-choque.svg)

(a) Supondo que a radiação cósmica de fundo apresenta a distribuição espectral de um corpo negro a uma temperatura $T=2{,}9$ K, estime o comprimento de onda correspondente ao máximo da distribuição.

(b) Calcule a frequência (em Hz) e a energia (em eV) de um fóton cujo comprimento de onda corresponde ao calculado no item (a).

(c) Considere o processo de espalhamento Compton inverso entre um elétron e um fóton esquematizado na figura acima. A energia do fóton incidente é $E_i$. Após a colisão, o elétron (ainda em movimento) tem energia final *menor* do que a inicial enquanto o fóton resultante é mais energético ($E_f>E_i$).

Calcule a energia $E_f$ do fóton após o espalhamento em termos de $E_i$, do fator $\gamma$ relativístico do elétron incidente e da energia de repouso do elétron $m_ec^2$.

(d) Considere que o fóton incidente faz parte da radiação cósmica de fundo [com energia calculada no item (b)] e o elétron tenha inicialmente uma energia de 250 MeV. Calcule a energia do fóton espalhado em eV com dois algarismos significativos. Você pode utilizar $(1-x^2)^{\frac12}\approx1-\frac{x^2}{2}$ para $x\ll1$.

# es

La **dispersión Compton inversa** es uno de los mecanismos que producen fotones de alta energía a partir del choque entre electrones relativistas y fotones de baja energía. Un ejemplo son los electrones de alta energía que viajan por el espacio y pueden chocar con fotones de la radiación cósmica de fondo, lo que genera fotones en la región de los rayos X.

![Inicial: un fotón de energía Ei va hacia la derecha y un electrón de momento pe va hacia la izquierda. Final: el fotón de energía Ef va hacia la izquierda y el electrón aparece con un momento menor.](fm2-choque.svg)

(a) Supón que la radiación cósmica de fondo tiene la distribución espectral de un cuerpo negro a una temperatura $T=2{,}9$ K. Estima la longitud de onda del máximo de la distribución.

(b) Calcula la frecuencia (en Hz) y la energía (en eV) de un fotón con la longitud de onda calculada en (a).

(c) Considera la dispersión Compton inversa entre un electrón y un fotón que muestra la figura. La energía del fotón incidente es $E_i$. Después del choque, el electrón (todavía en movimiento) tiene una energía final *menor* que la inicial, mientras que el fotón resultante es más energético ($E_f>E_i$).

Calcula la energía $E_f$ del fotón después de la dispersión en términos de $E_i$, del factor relativista $\gamma$ del electrón incidente y de la energía en reposo del electrón $m_ec^2$.

(d) Considera que el fotón incidente es parte de la radiación cósmica de fondo [con la energía calculada en (b)] y que el electrón tiene inicialmente una energía de 250 MeV. Calcula la energía del fotón dispersado en eV con dos cifras significativas. Puedes usar $(1-x^2)^{\frac12}\approx1-\frac{x^2}{2}$ para $x\ll1$.

# pistas

(a) Usa la ley de Wien, $\lambda_{\text{máx}}T=2{,}9\times10^{-3}$ m K.

(b) $f=c/\lambda$ y $E=hf$.

(c) Conserva la energía y el momento en el eje $x$. Despeja la energía y el momento finales del electrón y elimínalos con $E_e^2-(p_ec)^2=(m_ec^2)^2$.

(d) Con $\gamma\gg1$, $1-\beta\approx1/(2\gamma^2)$. Compara los dos términos del denominador.

# resultados

(a) $\lambda=1{,}0\times10^{-3}\text{ m}=1{,}0$ mm

(b) $f=3{,}0\times10^{11}$ Hz y $E=1{,}2\times10^{-3}$ eV

(c) $E_f=\dfrac{\gamma m_ec^2(1+\beta)\,E_i}{\gamma m_ec^2(1-\beta)+2E_i}$, con $\beta=\sqrt{1-1/\gamma^2}$

(d) $E_f\approx1{,}2\times10^3$ eV

# solución

(a) $$\lambda=\frac{2{,}9\times10^{-3}\text{ m K}}{2{,}9\text{ K}}=1{,}0\times10^{-3}\text{ m}$$

(b) $$f=\frac c\lambda=\frac{3{,}0\times10^8}{1{,}0\times10^{-3}}=3{,}0\times10^{11}\text{ Hz}$$

Con $hc=1240$ eV nm y $\lambda=10^6$ nm:

$$E=\frac{hc}{\lambda}=\frac{1240}{10^6}=1{,}24\times10^{-3}\text{ eV}$$

(c) **Conservación.** Sean $\mathcal E=\gamma m_ec^2$ y $pc=\beta\mathcal E$ la energía y el momento iniciales del electrón. El fotón va primero hacia $+x$ y después hacia $-x$. El electrón va al principio hacia $-x$:

$$\mathcal E+E_i=\mathcal E'+E_f$$

$$-\beta\mathcal E+E_i=p'c-E_f$$

**Electrón final.** Despejamos:

$$\mathcal E'=\mathcal E+(E_i-E_f)$$

$$p'c=-\beta\mathcal E+(E_i+E_f)$$

**Eliminación.** Los dos estados del electrón cumplen $\mathcal E^2-(pc)^2=(m_ec^2)^2$, así que $\mathcal E'^2-(p'c)^2=\mathcal E^2(1-\beta^2)$. Al desarrollar los cuadrados queda

$$\begin{aligned}&2\mathcal E(E_i-E_f)+2\beta\mathcal E(E_i+E_f)\\&+(E_i-E_f)^2-(E_i+E_f)^2=0\end{aligned}$$

La segunda línea vale $-4E_iE_f$. Dividimos entre 2 y agrupamos:

$$\mathcal E(1+\beta)E_i=\left[\mathcal E(1-\beta)+2E_i\right]E_f$$

$$E_f=\frac{\gamma m_ec^2(1+\beta)\,E_i}{\gamma m_ec^2(1-\beta)+2E_i}$$

con $\beta=\sqrt{1-1/\gamma^2}$.

(d) **Factor $\gamma$.**

$$\gamma=\frac{250\text{ MeV}}{0{,}511\text{ MeV}}=489$$

**Aproximación.** Con $x=1/\gamma$, $\beta\approx1-1/(2\gamma^2)$. Entonces $1+\beta\approx2$ y

$$\gamma m_ec^2(1-\beta)\approx\frac{m_ec^2}{2\gamma}=\frac{5{,}11\times10^5}{2(489)}\approx520\text{ eV}$$

Frente a esto, $2E_i\approx2{,}5\times10^{-3}$ eV no cuenta.

**Energía.**

$$E_f\approx\frac{2\gamma m_ec^2E_i}{m_ec^2/(2\gamma)}=4\gamma^2E_i$$

$$E_f\approx4(489)^2(1{,}24\times10^{-3})\approx1{,}2\times10^3\text{ eV}$$

Es un fotón de rayos X, como anuncia el enunciado: ganó un factor de casi un millón.
