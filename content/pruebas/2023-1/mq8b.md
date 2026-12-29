---
title: Momento medio en una mezcla de dos niveles del oscilador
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

o valor esperado $\mean{\hat p(t)}\equiv\bra{\psi(t)}\hat p\ket{\psi(t)}$ é

- [x] $-\sqrt{\dfrac{m\omega\hbar}{2}}\sen(\omega t)$
- [ ] $-\sqrt{\dfrac{m\omega\hbar}{2}}\cos(\omega t)$
- [ ] $-\sqrt{\dfrac{m\omega\hbar}{2}}\sen\left(\frac32\omega t\right)$
- [ ] $-\sqrt{\dfrac{m\omega\hbar}{2}}\cos\left(\frac32\omega t\right)$
- [ ] $-2\sqrt{\dfrac{m\omega\hbar}{2}}\sen(\omega t)$

# es
El hamiltoniano de un oscilador armónico simple está dado por

$$\hat H=\left(a^\dagger a+\frac12\right)\hbar\omega,$$

donde $\omega$ es la frecuencia angular del oscilador. El operador $a$ está dado por

$$a=\sqrt{\frac{m\omega}{2\hbar}}\hat x-i\sqrt{\frac{1}{2m\omega\hbar}}\hat p,$$

con $a^\dagger$ su conjugado hermítico, $\hat x$ el operador posición y $\hat p$ el operador momento. La acción del producto $a^\dagger a$ sobre un autoestado de energía $\ket n$ está dada por $a^\dagger a\ket n=n\ket n$. Si en el tiempo $t=0$ el sistema se prepara en el estado

$$\ket{\psi(0)}=\frac{1}{\sqrt2}\left(\ket0+\ket1\right),$$

el valor esperado $\mean{\hat p(t)}\equiv\bra{\psi(t)}\hat p\ket{\psi(t)}$ es

# pistas
1. La función de onda inicial es real. ¿Cuánto vale el momento medio en $t=0$?
2. Las fases de los dos niveles difieren en $(E_1-E_0)t/\hbar$. Esa es la frecuencia del valor medio.
3. Puedes hallar primero $\mean{\hat x(t)}$ con $a+a^\dagger$ y luego usar $\mean{\hat p}=m\,\dd\mean{\hat x}/\dd t$.

# errores

1. No es cero en $t=0$. Ahí $\mean{\hat x}$ está en su máximo, y el momento tiene que ser cero.
2. Usa la frecuencia de la energía $E_1$ sola. Lo que cuenta es la diferencia, $(E_1-E_0)/\hbar=\omega$.
3. Usa la frecuencia de $E_1$ sola en lugar de la diferencia, y no es cero en $t=0$.
4. Olvida los factores $\frac1{\sqrt2}$ del estado. Juntos dan $\frac12$ en $\mean a$ y en $\mean{a^\dagger}$.

# solución
**Estado en $t$.** Con $E_0=\frac12\hbar\omega$ y $E_1=\frac32\hbar\omega$, y sin la fase común,

$$\ket{\psi(t)}=\frac{1}{\sqrt2}\left(\ket0+e^{-i\omega t}\ket1\right)$$

**Momento.** Usamos la definición correcta de $a$, que lleva $+i$ delante de $\hat p$. Al restar $a^\dagger$ se cancela $\hat x$:

$$a-a^\dagger=2i\sqrt{\frac{1}{2m\omega\hbar}}\,\hat p$$

Despejamos $\hat p$, con $1/i=-i$:

$$\hat p=-i\sqrt{\frac{m\omega\hbar}{2}}\left(a-a^\dagger\right)$$

**Valor medio.** El operador $a$ baja un nivel: $a\ket1=\ket0$ y $a\ket0=0$. Entonces

$$a\ket{\psi(t)}=\frac{1}{\sqrt2}e^{-i\omega t}\ket0$$

Al multiplicar por $\bra{\psi(t)}$ solo cuenta su parte $\bra0$, con coeficiente $1/\sqrt2$. El valor medio de $a^\dagger$ es el conjugado:

$$\mean a=\frac12e^{-i\omega t},\qquad\mean{a^\dagger}=\frac12e^{i\omega t}$$

$$\mean a-\mean{a^\dagger}=-i\sen(\omega t)$$

$$\mean{\hat p(t)}=-\sqrt{\frac{m\omega\hbar}{2}}\sen(\omega t)$$

**Comprobación.** La posición media es $\mean{\hat x}=\sqrt{\frac{\hbar}{2m\omega}}\cos(\omega t)$, y

$$m\frac{\dd\mean{\hat x}}{\dd t}=-m\omega\sqrt{\frac{\hbar}{2m\omega}}\sen(\omega t)$$

que es el mismo resultado, porque $m\omega\sqrt{\frac{\hbar}{2m\omega}}=\sqrt{\frac{m\omega\hbar}{2}}$.

**Error común.** Usar la frecuencia $\frac32\omega$, que viene de la energía $E_1$ sola. Lo que cuenta es $(E_1-E_0)/\hbar=\omega$.

**Un detalle del enunciado.** El signo impreso en $a$ está equivocado: debe ser $+i$ delante del término con $\hat p$. Con el signo menos, ese operador sube de nivel en lugar de bajar, y no se cumple $a^\dagger a\ket n=n\ket n$. Si usas la fórmula impresa junto con $a\ket1=\ket0$, te sale el signo contrario, que no está entre las opciones.
