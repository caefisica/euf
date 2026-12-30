---
title: Pozo finito junto a una pared infinita
topics: [potenciales-1d]
paper: true
---
# en
Consider a particle of mass $m$ constrained to move in one dimension, whose potential energy function has the form

![Potential against x: it is −V₀ between 0 and x₀, and zero from x₀ on.](mq6a-pozo.svg)

with $V(x)\to\infty$ for $x\leq0$.

Read the three given statements and select the correct option below.

I. The wave function at position $x=0$ is always zero for all times, i.e., $\psi(x=0,t)=0$.

II. The energy spectrum can have discrete values if the condition $\tan\left[\sqrt{\frac{2m(V_0-|E|)}{\hbar^2}}\,x_0\right]\allowbreak=-\sqrt{\frac{V_0-|E|}{|E|}}$ is satisfied for some energy value in the interval $-V_0<E<0$.

III. The probability of finding the particle in the region $0\leq x<x_0$ at a given time will only be non-null if the particle has a negative expectation value of the energy, $\langle\hat H\rangle<0$.

- [x] Only statements I and II are correct.
- [ ] Only statement I is correct.
- [ ] Only statement II is correct.
- [ ] Only statement III is correct.
- [ ] Only statements I and III are correct.

# es
Una partícula de masa $m$ se mueve en una dimensión. Su energía potencial tiene la forma

![Potencial en función de x: vale −V₀ entre 0 y x₀, y cero a partir de x₀.](mq6a-pozo.svg)

con $V(x)\to\infty$ para $x\leq0$.

Lee las tres afirmaciones y elige la opción correcta.

I. La función de onda en $x=0$ es cero en todo instante, es decir, $\psi(x=0,t)=0$.

II. El espectro de energía puede tener valores discretos si la condición $\tan\left[\sqrt{\frac{2m(V_0-|E|)}{\hbar^2}}\,x_0\right]\allowbreak=-\sqrt{\frac{V_0-|E|}{|E|}}$ se cumple para algún valor de la energía en el intervalo $-V_0<E<0$.

III. La probabilidad de hallar la partícula en la región $0\leq x<x_0$ en cierto instante solo es distinta de cero si el valor esperado de su energía es negativo, $\langle\hat H\rangle<0$.

- [x] Solo las afirmaciones I y II son correctas.
- [ ] Solo la afirmación I es correcta.
- [ ] Solo la afirmación II es correcta.
- [ ] Solo la afirmación III es correcta.
- [ ] Solo las afirmaciones I y III son correctas.

# pistas
1. La función de onda es continua. ¿Cuánto vale donde el potencial es infinito?
2. Para $-V_0<E<0$, la solución es un seno dentro del pozo y una exponencial decreciente fuera.
3. ¿Se anula la función de onda dentro del pozo cuando $E>0$?

# errores
1. La I es correcta, pero la II también: es la condición de empalme en $x_0$ para los estados ligados.
2. La II es correcta, pero la I también: $\psi$ es continua y vale cero donde el potencial es infinito.
3. Con $E>0$ la partícula también pasa por el pozo. Ahí $\psi$ es un seno, no cero.
4. La I es correcta, pero la III no: un estado con energía positiva también tiene probabilidad dentro del pozo.

# solución
Resolvemos la ecuación de Schrödinger en cada región y empalmamos en $x_0$.

**Afirmación I.** Donde $V\to\infty$, la función de onda es cero. Como es continua, $\psi(0,t)=0$ en todo instante. Es **correcta**.

**Afirmación II.** Para un estado ligado, $E=-|E|$:

$$\psi=A\sin kx\ \ (0<x<x_0),\quad\psi=Ce^{-\kappa x}\ \ (x>x_0)$$

$$k=\frac{\sqrt{2m(V_0-|E|)}}{\hbar},\quad\kappa=\frac{\sqrt{2m|E|}}{\hbar}$$

La continuidad de $\psi$ y $\psi'$ en $x_0$ da $k\cot kx_0=-\kappa$, es decir,

$$\tan kx_0=-\frac k\kappa=-\sqrt{\frac{V_0-|E|}{|E|}}$$

Es la condición de la afirmación. Si alguna energía la cumple, esa energía es un nivel discreto. Es **correcta**.

**Afirmación III.** Con $E>0$, dentro del pozo la solución es $\sin k'x$, con $k'=\sqrt{2m(E+V_0)}/\hbar$. No es cero, así que un paquete con energía positiva tiene probabilidad de estar en $0\leq x<x_0$ cuando llega al pozo. Es **falsa**.

**Comprobación.** La condición de la II necesita una tangente negativa, así que $kx_0>\pi/2$. Hay algún estado ligado solo si $V_0>\pi^2\hbar^2/(8mx_0^2)$. Por eso la afirmación dice que el espectro "puede" tener valores discretos.
