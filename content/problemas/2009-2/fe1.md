---
title: Gas de moléculas polares en un campo eléctrico
topics: [ensembles, probabilidad]
---

# pt

Um gás ideal de moléculas diatômicas polares, cada uma com momento de dipolo elétrico $\vec\mu$, encontra-se a uma temperatura $T$ e está sujeito a um campo elétrico $\vec{\mathcal E}$. As orientações dos dipolos são definidas pelos ângulos $\theta$ ($0\le\theta\le\pi$) e $\phi$ ($0\le\phi\le2\pi$) de um sistema de coordenadas esféricas cujo eixo-$z$ é paralelo ao campo elétrico. A probabilidade de encontrar uma molécula com orientação do dipolo dentro do elemento $d\theta d\phi$ vale $\rho\,d\theta d\phi$ onde a densidade de probabilidade $\rho(\theta,\phi)$ é dada por

$$\rho(\theta,\phi)=\frac1A\sin\theta\,e^{-\beta E},$$

e está normalizada de acordo com $\int\rho(\theta,\phi)\,d\theta d\phi=1$. A constante $A$ é um fator de normalização, $\beta=1/k_BT$, $k_B$ é a constante de Boltzmann e $E$ é a energia de interação do momento de dipolo com o campo, dada por $E=-\vec\mu\cdot\vec{\mathcal E}=-\mu\mathcal E\cos\theta$.

(a) Determine $A$ como função de $T$, $\mathcal E$ e $\mu$.

(b) O momento de dipolo médio por molécula é definido pela média $P=\mu\langle\cos\theta\rangle$. Determine $P$ como função de $T$ e $\mathcal E$.

(c) Esboce o gráfico de $P$ versus $\mathcal E$ para $T$ constante.

(d) A susceptibilidade elétrica é definida por $\chi=\partial P/\partial\mathcal E$. Determine $\chi$ a campo nulo e mostre que ela é inversamente proporcional à temperatura $T$. Notar que para pequenos valores de $x$ vale $\coth x\approx1/x+x/3$.

# es

Un gas ideal de moléculas diatómicas polares, cada una con momento dipolar eléctrico $\vec\mu$, está a una temperatura $T$ y sujeto a un campo eléctrico $\vec{\mathcal E}$. Las orientaciones de los dipolos se definen con los ángulos $\theta$ ($0\le\theta\le\pi$) y $\phi$ ($0\le\phi\le2\pi$) de un sistema de coordenadas esféricas cuyo eje $z$ es paralelo al campo eléctrico. La probabilidad de encontrar una molécula con el dipolo orientado dentro del elemento $d\theta d\phi$ vale $\rho\,d\theta d\phi$, donde la densidad de probabilidad $\rho(\theta,\phi)$ es

$$\rho(\theta,\phi)=\frac1A\sin\theta\,e^{-\beta E},$$

y está normalizada con $\int\rho(\theta,\phi)\,d\theta d\phi=1$. La constante $A$ es un factor de normalización, $\beta=1/k_BT$, $k_B$ es la constante de Boltzmann y $E$ es la energía de interacción del momento dipolar con el campo, $E=-\vec\mu\cdot\vec{\mathcal E}=-\mu\mathcal E\cos\theta$.

(a) Determina $A$ en función de $T$, $\mathcal E$ y $\mu$.

(b) El momento dipolar medio por molécula se define con el promedio $P=\mu\langle\cos\theta\rangle$. Determina $P$ en función de $T$ y $\mathcal E$.

(c) Esboza la gráfica de $P$ contra $\mathcal E$ para $T$ constante.

(d) La susceptibilidad eléctrica se define como $\chi=\partial P/\partial\mathcal E$. Determina $\chi$ a campo nulo y muestra que es inversamente proporcional a la temperatura $T$. Nota que para valores pequeños de $x$ vale $\coth x\approx1/x+x/3$.

# pistas

(a) Integra en $\theta$ con $u=\cos\theta$.

(b) Con $x=\mu\mathcal E/k_BT$, $\langle\cos\theta\rangle=\dfrac{d\ln A}{dx}$.

(c) ¿Qué pasa con los dipolos cuando el campo es muy débil y cuando es muy fuerte?

(d) Usa la aproximación de $\coth x$ en $P$ y deriva.

# resultados

(a) $A=\dfrac{4\pi k_BT}{\mu\mathcal E}\sinh\dfrac{\mu\mathcal E}{k_BT}$

(b) $P=\mu\bigg[\coth\dfrac{\mu\mathcal E}{k_BT}-\dfrac{k_BT}{\mu\mathcal E}\bigg]$

(c) Tu gráfica debe mostrar:

- una recta que sale del origen cuando $\mathcal E$ es pequeño
- una curva que siempre crece y se dobla hacia abajo
- la saturación en $P=\mu$ cuando $\mathcal E$ es grande

(d) $\chi=\dfrac{\mu^2}{3k_BT}$

# solución

(a) **Normalización.** Con $x=\dfrac{\mu\mathcal E}{k_BT}$, $e^{-\beta E}=e^{x\cos\theta}$. La integral en $\phi$ da $2\pi$:

$$A=2\pi\int_0^\pi\sin\theta\,e^{x\cos\theta}d\theta$$

**Cambio $u=\cos\theta$.**

$$A=2\pi\int_{-1}^1e^{xu}du=2\pi\,\frac{e^x-e^{-x}}x=4\pi\,\frac{\sinh x}x$$

$$A=\frac{4\pi k_BT}{\mu\mathcal E}\sinh\frac{\mu\mathcal E}{k_BT}$$

(b) **Promedio.** Derivar $e^{xu}$ respecto a $x$ baja un factor $u=\cos\theta$:

$$\langle\cos\theta\rangle=\frac{2\pi}A\int_{-1}^1u\,e^{xu}du=\frac1A\,\frac{dA}{dx}=\frac{d\ln A}{dx}$$

Con $\ln A=\ln4\pi+\ln\sinh x-\ln x$:

$$\langle\cos\theta\rangle=\coth x-\frac1x$$

$$P=\mu\bigg[\coth\frac{\mu\mathcal E}{k_BT}-\frac{k_BT}{\mu\mathcal E}\bigg]$$

(c) **Campo débil.** Para $x\ll1$, $\coth x-1/x\approx x/3$: $P$ crece en línea recta.

**Campo fuerte.** Para $x\gg1$, $\coth x\to1$ y $1/x\to0$: todos los dipolos se alinean y $P\to\mu$.

![P crece desde el origen junto a la recta x sobre 3, se dobla y se acerca a μ](fe1-langevin.svg)

(d) **Campo nulo.** Con la aproximación del enunciado:

$$P\approx\mu\,\frac x3=\frac{\mu^2\mathcal E}{3k_BT}$$

$$\chi=\frac{\partial P}{\partial\mathcal E}\bigg|_{\mathcal E=0}=\frac{\mu^2}{3k_BT}$$

Es inversamente proporcional a $T$, como en la ley de Curie: la agitación térmica desordena los dipolos.
