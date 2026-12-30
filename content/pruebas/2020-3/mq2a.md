---
title: Paquete gaussiano libre y fase que depende de la posición
topics: [evolucion]
paper: false
---
# en
Suppose the wave function of a particle of mass $m$ is given by

$$\begin{aligned}\psi(x,t)={}&\left(\frac2\pi\right)^{1/4}\frac{1}{\sqrt{1+\frac{2i\hbar t}{m}}}\\&\times\exp\left[-\frac{(x-a)^2}{1+\left(\frac{2\hbar t}{m}\right)^2}\right]\\&\times\exp\left[i\frac t\hbar\left(\frac{2m\hbar^2(x-a)^2}{m^2+4\hbar^2t^2}\right)\right],\end{aligned}$$

where $a$ is a real physical constant, and $i=\sqrt{-1}$.

Read the three given statements and select the correct option below.

I. The function $\Phi(x,t)=\left(\frac2\pi\right)^{1/4}\frac{1}{\sqrt{1+\frac{2i\hbar t}{m}}}\allowbreak\exp\left[-\frac{(x-a)^2}{1+\left(\frac{2\hbar t}{m}\right)^2}\right]$ also represents the same physical state associated with $\psi(x,t)$ since the term $\exp\left[i\frac t\hbar\left(\frac{2m\hbar^2(x-a)^2}{m^2+4\hbar^2t^2}\right)\right]$ is only a phase factor.

II. The wave function $\psi(x,t)$ is a stationary state.

III. The expectation value of the linear momentum is $\hbar/a$ at $t=0$.

- [x] None of the statements are correct.
- [ ] Only statement I is correct.
- [ ] Only statement II is correct.
- [ ] Only statement III is correct.
- [ ] Only statements I and II are correct.

# es
Supón que la función de onda de una partícula de masa $m$ es

$$\begin{aligned}\psi(x,t)={}&\left(\frac2\pi\right)^{1/4}\frac{1}{\sqrt{1+\frac{2i\hbar t}{m}}}\\&\times\exp\left[-\frac{(x-a)^2}{1+\left(\frac{2\hbar t}{m}\right)^2}\right]\\&\times\exp\left[i\frac t\hbar\left(\frac{2m\hbar^2(x-a)^2}{m^2+4\hbar^2t^2}\right)\right],\end{aligned}$$

donde $a$ es una constante física real e $i=\sqrt{-1}$.

Lee las tres afirmaciones y elige la opción correcta.

I. La función $\Phi(x,t)=\left(\frac2\pi\right)^{1/4}\frac{1}{\sqrt{1+\frac{2i\hbar t}{m}}}\allowbreak\exp\left[-\frac{(x-a)^2}{1+\left(\frac{2\hbar t}{m}\right)^2}\right]$ representa el mismo estado físico que $\psi(x,t)$, porque el término $\exp\left[i\frac t\hbar\left(\frac{2m\hbar^2(x-a)^2}{m^2+4\hbar^2t^2}\right)\right]$ es solo un factor de fase.

II. La función de onda $\psi(x,t)$ es un estado estacionario.

III. El valor esperado del momento lineal es $\hbar/a$ en $t=0$.

- [x] Ninguna de las afirmaciones es correcta.
- [ ] Solo la afirmación I es correcta.
- [ ] Solo la afirmación II es correcta.
- [ ] Solo la afirmación III es correcta.
- [ ] Solo las afirmaciones I y II son correctas.

# pistas
1. Una fase no cambia el estado solo si es la misma en todos los puntos. ¿Depende esta de $x$?
2. En un estado estacionario, $|\psi|^2$ no cambia con el tiempo.
3. ¿Cuánto vale $\langle\hat p\rangle$ si la función de onda es real?

# errores
1. La fase depende de $x$, así que no es global. $\Phi$ y $\psi$ dan distribuciones de momento distintas.
2. El ancho de $|\psi|^2$ crece con el tiempo. En un estado estacionario no cambiaría.
3. En $t=0$ la función es real, y una función real que se anula en el infinito tiene $\langle\hat p\rangle=0$.
4. La fase de la I depende de $x$ y el paquete de la II se ensancha. Las dos son falsas.

# solución
La función es un paquete gaussiano libre centrado en $a$. Revisamos cada afirmación.

**Afirmación I.** Dos funciones representan el mismo estado si difieren en una fase global, igual en todo el espacio. Aquí la fase es

$$\varphi(x,t)=\frac{2m\hbar t\,(x-a)^2}{m^2+4\hbar^2t^2}$$

Depende de $x$. Al derivar para hallar el momento aparece un término $\hbar\,\partial\varphi/\partial x$, que $\Phi$ no tiene. La afirmación es **falsa**.

**Afirmación II.** La densidad de probabilidad es

$$|\psi|^2=\sqrt{\frac2\pi}\frac{1}{\sqrt{1+\tau^2}}\exp\left[-\frac{2(x-a)^2}{1+\tau^2}\right]$$

con $\tau=2\hbar t/m$. Se ensancha con el tiempo, así que el estado no es estacionario. La afirmación es **falsa**.

**Afirmación III.** En $t=0$, $\psi=(2/\pi)^{1/4}e^{-(x-a)^2}$ es real:

$$\langle\hat p\rangle=-i\hbar\int\psi\,\frac{\dd\psi}{\dd x}\,\dd x=-\frac{i\hbar}{2}\Big[\psi^2\Big]_{-\infty}^{\infty}=0$$

La afirmación es **falsa**. Ninguna es correcta.

**Comprobación.** El centro del paquete es $\langle x\rangle=a$ en todo instante. Si $\langle\hat p\rangle$ fuera $\hbar/a$, el centro se movería con velocidad $\hbar/(ma)$.
