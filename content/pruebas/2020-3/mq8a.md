---
title: Superposición de los dos primeros estados del oscilador
topics: [oscilador]
paper: true
---
# en
Assume the initial state of a harmonic oscillator of mass $m$ and angular frequency $\omega$ has the wave function given by

$$\psi(x)=A\Psi_0(x)+B\Psi_1(x),$$

where $A$ and $B$ are arbitrary constants, and $\Psi_0$ and $\Psi_1$ represent the oscillator ground and first excited normalized energy eigenfunctions, respectively:

$$\Psi_0(x)=\left(\frac{m\omega}{\pi\hbar}\right)^{1/4}e^{-\frac{m\omega x^2}{2\hbar}}.$$

$$\Psi_1(x)=\left(\frac{m\omega}{\pi\hbar}\right)^{1/4}\sqrt{\frac{2m\omega}{\hbar}}\,xe^{-\frac{m\omega x^2}{2\hbar}}.$$

Read the three given statements and select the correct option below.

I. If the probability of finding the oscillator in the infinitesimal interval $\dd x$ around the position $x=0$ is zero, it is necessary that $A=0$ and $|B|=1$.

II. If the expectation value of the oscillator position is zero, $\langle\hat x\rangle=0$, then $A=-B=1/\sqrt2$.

III. The fact the expectation values of the position and the linear momentum are zero, $\langle\hat x\rangle=0$ and $\langle\hat p\rangle=0$, indicates that $\psi(x)$ is a state of minimum uncertainty.

- [x] Only statement I is correct.
- [ ] Only statement II is correct.
- [ ] Only statement III is correct.
- [ ] Only statements I and II are correct.
- [ ] Only statements I and III are correct.

# es
El estado inicial de un oscilador armónico de masa $m$ y frecuencia angular $\omega$ tiene la función de onda

$$\psi(x)=A\Psi_0(x)+B\Psi_1(x),$$

donde $A$ y $B$ son constantes arbitrarias, y $\Psi_0$ y $\Psi_1$ son las autofunciones de energía normalizadas del estado fundamental y del primer estado excitado:

$$\Psi_0(x)=\left(\frac{m\omega}{\pi\hbar}\right)^{1/4}e^{-\frac{m\omega x^2}{2\hbar}}.$$

$$\Psi_1(x)=\left(\frac{m\omega}{\pi\hbar}\right)^{1/4}\sqrt{\frac{2m\omega}{\hbar}}\,xe^{-\frac{m\omega x^2}{2\hbar}}.$$

Lee las tres afirmaciones y elige la opción correcta.

I. Si la probabilidad de hallar el oscilador en el intervalo infinitesimal $\dd x$ alrededor de $x=0$ es cero, es necesario que $A=0$ y $|B|=1$.

II. Si el valor esperado de la posición es cero, $\langle\hat x\rangle=0$, entonces $A=-B=1/\sqrt2$.

III. Que los valores esperados de la posición y del momento lineal sean cero, $\langle\hat x\rangle=0$ y $\langle\hat p\rangle=0$, indica que $\psi(x)$ es un estado de mínima incertidumbre.

- [x] Solo la afirmación I es correcta.
- [ ] Solo la afirmación II es correcta.
- [ ] Solo la afirmación III es correcta.
- [ ] Solo las afirmaciones I y II son correctas.
- [ ] Solo las afirmaciones I y III son correctas.

# pistas
1. Evalúa $\psi(0)$. ¿Qué término sobrevive?
2. $\langle\hat x\rangle$ depende del producto cruzado entre $\Psi_0$ y $\Psi_1$.
3. Prueba la III con el primer estado excitado, $A=0$.

# errores
1. Con $A=-B=1/\sqrt2$, $\langle\hat x\rangle$ no es cero: vale $-\sqrt{\hbar/(2m\omega)}$. Además, la I es correcta.
2. El primer estado excitado tiene los dos valores esperados nulos, pero $\Delta x\,\Delta p=3\hbar/2$, no $\hbar/2$.
3. La I es correcta, pero la II no: con esos valores, $\langle\hat x\rangle\neq0$.
4. La I es correcta, pero la III no: la incertidumbre depende de $\langle\hat x^2\rangle$ y $\langle\hat p^2\rangle$, no de los valores medios.

# solución
Usamos la forma de $\Psi_0$ y $\Psi_1$, y la normalización $|A|^2+|B|^2=1$.

**Afirmación I.** En $x=0$, $\Psi_1(0)=0$ y $\Psi_0(0)\neq0$:

$$|\psi(0)|^2=|A|^2\left(\frac{m\omega}{\pi\hbar}\right)^{1/2}$$

Es cero solo si $A=0$. La normalización da entonces $|B|=1$. Es **correcta**.

**Afirmación II.** $\Psi_0$ es par y $\Psi_1$ es impar, así que solo queda el término cruzado:

$$\langle\hat x\rangle=2\,\mathrm{Re}(A^*B)\,\langle\Psi_0|\hat x|\Psi_1\rangle$$

$$\langle\Psi_0|\hat x|\Psi_1\rangle=\sqrt{\frac{\hbar}{2m\omega}}$$

Es cero si $\mathrm{Re}(A^*B)=0$, por ejemplo con $A=0$ o con $B=0$. Con $A=-B=1/\sqrt2$ sale $-\sqrt{\hbar/(2m\omega)}$, que no es cero. Es **falsa**.

**Afirmación III.** La incertidumbre mínima es $\Delta x\,\Delta p=\hbar/2$. El estado $\Psi_1$ cumple $\langle\hat x\rangle=\langle\hat p\rangle=0$, pero

$$\Delta x\,\Delta p=\left(n+\tfrac12\right)\hbar=\tfrac32\hbar$$

Es **falsa**.

**Comprobación.** Con $A=-B$, los signos opuestos hacen que $\psi$ sea mayor para $x<0$. Por eso $\langle\hat x\rangle$ sale negativo.
