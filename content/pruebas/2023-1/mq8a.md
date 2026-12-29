---
title: Posición media en una mezcla de dos niveles del oscilador
topics: [oscilador, evolucion]
paper: true
---
# pt
O hamiltoniano de um oscilador harmônico simples é dado por

$$\hat H=\left(a^\dagger a+\frac12\right)\hbar\omega,$$

em que $\omega$ é a frequência angular do oscilador. O operador $a$ é dado por

$$a=\sqrt{\frac{m\omega}{2\hbar}}\hat x-i\sqrt{\frac{1}{2m\omega\hbar}}\hat p,$$

com $a^\dagger$ o seu conjugado hermitiano, sendo $\hat x$ o operador posição e $\hat p$ o operador momento. A ação do produto $a^\dagger a$ sobre um autoestado de energia $\ket n$ é dada por $a^\dagger a\ket n=n\ket n$. Supondo que no tempo $t=0$ o sistema seja preparado no estado

$$\ket{\psi(0)}=\frac{1}{\sqrt2}\left(\ket0+\ket1\right),$$

o valor esperado $\mean{\hat x(t)}\equiv\bra{\psi(t)}\hat x\ket{\psi(t)}$ é

- [x] $\sqrt{\dfrac{\hbar}{2m\omega}}\cos(\omega t)$
- [ ] $\sqrt{\dfrac{\hbar}{2m\omega}}\sen(\omega t)$
- [ ] $\sqrt{\dfrac{\hbar}{2m\omega}}\cos\left(\frac32\omega t\right)$
- [ ] $\sqrt{\dfrac{\hbar}{2m\omega}}\sen\left(\frac32\omega t\right)$
- [ ] $2\sqrt{\dfrac{\hbar}{2m\omega}}\cos(\omega t)$

# es
El hamiltoniano de un oscilador armónico simple está dado por

$$\hat H=\left(a^\dagger a+\frac12\right)\hbar\omega,$$

donde $\omega$ es la frecuencia angular del oscilador. El operador $a$ está dado por

$$a=\sqrt{\frac{m\omega}{2\hbar}}\hat x-i\sqrt{\frac{1}{2m\omega\hbar}}\hat p,$$

con $a^\dagger$ su conjugado hermítico, $\hat x$ el operador posición y $\hat p$ el operador momento. La acción del producto $a^\dagger a$ sobre un autoestado de energía $\ket n$ está dada por $a^\dagger a\ket n=n\ket n$. Si en el tiempo $t=0$ el sistema se prepara en el estado

$$\ket{\psi(0)}=\frac{1}{\sqrt2}\left(\ket0+\ket1\right),$$

el valor esperado $\mean{\hat x(t)}\equiv\bra{\psi(t)}\hat x\ket{\psi(t)}$ es

# pistas
1. Suma $a$ y $a^\dagger$ para despejar $\hat x$.
2. Pon la fase de cada nivel, $e^{-iE_nt/\hbar}$. En los valores medios solo queda la diferencia de energías.
3. $a\ket1=\ket0$ y $a\ket0=0$. Calcula primero $\mean a$ y luego súmale su conjugado.

# errores

1. Da cero en $t=0$. Ahí $\ket0$ y $\ket1$ están en fase, y $\mean{\hat x}$ tiene su valor máximo.
2. Usa la frecuencia de la energía $E_1$ sola. Lo que cuenta es la diferencia, $(E_1-E_0)/\hbar=\omega$.
3. Usa la frecuencia de $E_1$ sola en lugar de la diferencia, y da cero en $t=0$, cuando $\mean{\hat x}$ es máximo.
4. Olvida los factores $\frac1{\sqrt2}$ del estado. Juntos dan $\frac12$ en $\mean a$ y en $\mean{a^\dagger}$.

# solución
**Estado en $t$.** Con $E_0=\frac12\hbar\omega$ y $E_1=\frac32\hbar\omega$, y sin la fase común,

$$\ket{\psi(t)}=\frac{1}{\sqrt2}\left(\ket0+e^{-i\omega t}\ket1\right)$$

**Posición.** Al sumar $a$ y $a^\dagger$ se cancela $\hat p$:

$$a+a^\dagger=2\sqrt{\frac{m\omega}{2\hbar}}\,\hat x$$

Despejamos $\hat x$:

$$\hat x=\sqrt{\frac{\hbar}{2m\omega}}\left(a+a^\dagger\right)$$

**Valor medio.** El operador $a$ baja un nivel: $a\ket1=\ket0$ y $a\ket0=0$. Entonces

$$a\ket{\psi(t)}=\frac{1}{\sqrt2}e^{-i\omega t}\ket0$$

Al multiplicar por $\bra{\psi(t)}$ solo cuenta su parte $\bra0$, con coeficiente $1/\sqrt2$. El valor medio de $a^\dagger$ es el conjugado:

$$\mean a=\frac12e^{-i\omega t},\qquad\mean{a^\dagger}=\frac12e^{i\omega t}$$

La suma de las dos exponenciales es $\cos(\omega t)$:

$$\mean{\hat x(t)}=\sqrt{\frac{\hbar}{2m\omega}}\cos(\omega t)$$

**Comprobación.** El valor medio debe cumplir la ecuación clásica del oscilador, así que oscila con frecuencia $\omega$, no $\frac32\omega$. En $t=0$ es máximo: $\psi_0+\psi_1$ se refuerza en el lado $x>0$.

**Error común.** Usar la frecuencia $\frac32\omega$, que viene de la energía $E_1$ sola. Lo que cuenta es $(E_1-E_0)/\hbar=\omega$.

**Un detalle del enunciado.** El signo impreso en $a$ está equivocado: debe ser $+i$ delante del término con $\hat p$. Con el signo menos, ese operador sube de nivel en lugar de bajar, y no se cumple $a^\dagger a\ket n=n\ket n$. Aquí el resultado no cambia, porque $\hat x$ solo depende de la suma $a+a^\dagger$.
