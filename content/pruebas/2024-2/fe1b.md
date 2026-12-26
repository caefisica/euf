---
title: Ruido de una trampa que captura y emite electrones
topics: [probabilidad]
paper: true
---
# pt
O ruído “flicker” ocorre em dispositivos semicondutores, como transistores CMOS (Complementary Metal-Oxide-Semiconductor), devido a captura e emissão de elétrons por armadilhas na interface entre o óxido e o silício. A figura ilustra o efeito típico causado por uma dessas armadilhas, onde a alternância de um elétron capturado e um elétron emitido pode ser representada por uma variável aleatória $I$.

![Sinal I em função do tempo t: alterna entre os valores 1 e 0, com intervalos de duração irregular.](fe1b-senal.svg)

O valor dessa variável binária é 0 quando o elétron está capturado e 1 quando ele é emitido. O valor esperado da $k$-ésima potência de $I$ é

$$\mean{I^k}=\sum_I I^kP(I),$$

onde a probabilidade de $I$ assumir o valor 1 é $P(1)=q$ enquanto a probabilidade de $I$ assumir o valor 0 é o complementar $P(0)=1-q$, com $0<q<1$. Para essa única armadilha, a dispersão $\sqrt{\mean{I^2}-\mean I^2}$ será igual à metade do valor esperado $\mean I$ se:

- [x] $q=\frac45$.
- [ ] $q=\frac23$.
- [ ] $q=\frac12$.
- [ ] $q=\frac14$.
- [ ] $q=1$.

# es
El ruido “flicker” aparece en dispositivos semiconductores, como los transistores CMOS (Complementary Metal-Oxide-Semiconductor), por la captura y emisión de electrones en trampas de la interfaz entre el óxido y el silicio. La figura ilustra el efecto típico de una de esas trampas, donde la alternancia entre un electrón capturado y un electrón emitido se puede representar con una variable aleatoria $I$.

![Señal I en función del tiempo t: alterna entre los valores 1 y 0, con intervalos de duración irregular.](fe1b-senal.svg)

El valor de esta variable binaria es 0 cuando el electrón está capturado y 1 cuando es emitido. El valor esperado de la $k$-ésima potencia de $I$ es

$$\mean{I^k}=\sum_I I^kP(I),$$

donde la probabilidad de que $I$ tome el valor 1 es $P(1)=q$ y la probabilidad de que tome el valor 0 es la complementaria, $P(0)=1-q$, con $0<q<1$. Para esta única trampa, la dispersión $\sqrt{\mean{I^2}-\mean I^2}$ será igual a la mitad del valor esperado $\mean I$ si:

# pistas
1. $I$ solo toma los valores 0 y 1. ¿Cuánto valen $0^k$ y $1^k$?
2. Calcula $\mean I$ y $\mean{I^2}$ con la suma del enunciado. Los dos salen en función de $q$.
3. Iguala la dispersión a lo que pide el enunciado y eleva al cuadrado.

# solución
Como $0^k=0$ y $1^k=1$, todas las potencias tienen el mismo valor esperado:

$$\mean I=\mean{I^2}=q$$

La dispersión es

$$\sqrt{\mean{I^2}-\mean I^2}=\sqrt{q-q^2}=\sqrt{q(1-q)}$$

La condición, con $q\neq0$, es

$$\sqrt{q(1-q)}=\frac q2\quad\Rightarrow\quad1-q=\frac q4$$

$$q=\frac45$$

**Comprobación.** Con $q=\frac45$, la varianza es $\frac45\cdot\frac15=\frac4{25}$ y la dispersión $\frac25$, la mitad de $\mean I=\frac45$.

**Error común.** Igualar la varianza, y no su raíz, a la mitad del valor esperado: $q(1-q)=\frac q2$ da $q=\frac12$.
