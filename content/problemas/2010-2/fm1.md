---
title: Átomo de Bohr con fuerza elástica y difracción de rayos X
topics: [atomos, cuantos]
---

# pt

Para os itens (a), (b) e (c), admita que no modelo de Bohr para uma partícula de massa $m$ se movendo numa órbita circular de raio $r$ e velocidade $v$, a força Coulombiana fosse substituída por uma força central atrativa de intensidade $k\,r$ (sendo $k$ uma constante). Admita que os postulados de Bohr sejam válidos para este sistema.

![Para o item (d): intensidade contra o ângulo de difração. Há picos em 0,8°, 1,2°, 1,6° e 2,4°, cada vez mais baixos](fm1-espectro.svg)

(a) Deduza a expressão para os raios $r_n$ das órbitas de Bohr permitidas neste modelo em função do número quântico $n$ e das constantes $k$, $\hbar$ e $m$. Diga quais os valores possíveis de $n$ neste caso.

(b) Lembrando que para o caso desta força central, a energia potencial correspondente é $V(r)=kr^2/2$, deduza a expressão para as energias $E_n$ das órbitas permitidas em função do número quântico $n$ e das constantes $k$, $\hbar$ e $m$. Determine a frequência irradiada quando a partícula faz uma transição de uma órbita para outra adjacente.

(c) Calcule o comprimento de onda de de Broglie associado à partícula em um estado de energia correspondente ao número quântico $n=2$ em função de $k$, $\hbar$ e $m$.

(d) Para o item (d), considere um feixe de raios X, contendo radiação de dois comprimentos de onda distintos, difratados por um cristal cuja distância entre planos de difração é 1 nm ($10^{-9}$ m). A figura apresenta o espectro de intensidade na região de pequenos ângulos (medidos em relação à direção do feixe incidente).

Determine os comprimentos de onda dos raios X presentes no feixe. Utilize $\pi=3$.

# es

Para (a), (b) y (c), supón que en el modelo de Bohr para una partícula de masa $m$ que se mueve en una órbita circular de radio $r$ y velocidad $v$, la fuerza de Coulomb se sustituye por una fuerza central atractiva de intensidad $k\,r$ (con $k$ constante). Supón que los postulados de Bohr son válidos para este sistema.

![Para (d): intensidad contra el ángulo de difracción. Hay picos en 0,8°, 1,2°, 1,6° y 2,4°, cada vez más bajos](fm1-espectro.svg)

(a) Deduce la expresión de los radios $r_n$ de las órbitas de Bohr permitidas en este modelo en función del número cuántico $n$ y de las constantes $k$, $\hbar$ y $m$. Di cuáles son los valores posibles de $n$ en este caso.

(b) La energía potencial de esta fuerza central es $V(r)=kr^2/2$. Deduce la expresión de las energías $E_n$ de las órbitas permitidas en función del número cuántico $n$ y de las constantes $k$, $\hbar$ y $m$. Determina la frecuencia irradiada cuando la partícula pasa de una órbita a otra adyacente.

(c) Calcula la longitud de onda de De Broglie asociada a la partícula en un estado de energía con número cuántico $n=2$ en función de $k$, $\hbar$ y $m$.

(d) Para (d), considera un haz de rayos X con radiación de dos longitudes de onda distintas, difractado por un cristal cuya distancia entre planos de difracción es 1 nm ($10^{-9}$ m). La figura presenta el espectro de intensidad en la región de ángulos pequeños (medidos respecto a la dirección del haz incidente).

Determina las longitudes de onda de los rayos X presentes en el haz. Usa $\pi=3$.

# pistas

(a) Combina $mv^2/r=kr$ con $mvr=n\hbar$.

(b) En estas órbitas la energía cinética es igual a la potencial.

(c) En la órbita $n$ caben $n$ longitudes de onda.

(d) El ángulo entre el haz incidente y el difractado es $2\theta$, el doble del ángulo de Bragg. ¿Qué picos son de segundo orden?

# resultados

(a) $r_n=\dfrac{\sqrt{n\hbar}}{(mk)^{1/4}}$, con $n=1,2,3,\ldots$

(b) $E_n=n\hbar\sqrt{\dfrac km}$ y $\nu=\dfrac1{2\pi}\sqrt{\dfrac km}$

(c) $\lambda=\dfrac{\pi\sqrt{2\hbar}}{(mk)^{1/4}}$

(d) $\lambda_1\approx1{,}3\times10^{-11}$ m y $\lambda_2=2{,}0\times10^{-11}$ m

# solución

(a) **Órbita circular.** La fuerza da la aceleración centrípeta:

$$\frac{mv^2}r=kr\;\Rightarrow\;v=r\sqrt{\frac km}$$

**Postulado de Bohr.**

$$mvr=n\hbar\;\Rightarrow\;r^2\sqrt{mk}=n\hbar$$

$$r_n=\frac{\sqrt{n\hbar}}{(mk)^{1/4}}$$

**Valores de $n$.** $n=1,2,3,\ldots$ Con $n=0$ el radio sería cero y no habría órbita.

(b) **Energía.** Como $mv^2=kr^2$, las dos partes son iguales:

$$E=\frac12mv^2+\frac12kr^2=kr^2$$

$$E_n=kr_n^2=n\hbar\sqrt{\frac km}$$

**Transición entre órbitas vecinas.** De $n+1$ a $n$:

$$h\nu=E_{n+1}-E_n=\hbar\sqrt{\frac km}$$

$$\nu=\frac1{2\pi}\sqrt{\frac km}$$

Es la frecuencia con que gira la partícula, la misma en todas las órbitas.

(c) **De Broglie.** $\lambda=h/mv$ y $mvr=n\hbar$:

$$\lambda=\frac{2\pi\hbar\,r_n}{n\hbar}=\frac{2\pi r_n}n$$

**Para $n=2$.**

$$\lambda=\pi r_2=\frac{\pi\sqrt{2\hbar}}{(mk)^{1/4}}$$

(d) **Ángulo de Bragg.** En la ley de Bragg, $\theta$ se mide desde los planos del cristal. El haz se desvía $2\theta$ de su dirección, que es lo que muestra la figura.

**Órdenes.** Los picos de $0{,}8°$ y $1{,}2°$ son de primer orden. Los de $1{,}6°$ y $2{,}4°$ están al doble de ángulo: son sus segundos órdenes. Con dos longitudes de onda se explican los cuatro.

**Ley de Bragg.** Para ángulos pequeños $\sin\theta\approx\theta$ en radianes:

$$\lambda=2d\sin\theta\approx d\,(2\theta)$$

**Primer pico.** $2\theta=0{,}8°$:

$$\lambda_1=(1\text{ nm})\,\frac{0{,}8\times3}{180}\approx0{,}013\text{ nm}$$

**Segundo pico.** $2\theta=1{,}2°$:

$$\lambda_2=(1\text{ nm})\,\frac{1{,}2\times3}{180}=0{,}020\text{ nm}$$

En metros, $1{,}3\times10^{-11}$ y $2{,}0\times10^{-11}$.
