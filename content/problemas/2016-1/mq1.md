---
title: Oscilador con operadores escalera
topics: [oscilador, evolucion]
---

# pt

Considere a dinâmica quântica unidimensional de uma partícula de massa $m$ sob a ação de um potencial harmônico. Seu Hamiltoniano é dado por

$$\hat H=\frac{\hat p^2}{2m}+\frac12m\omega^2\hat x^2=\hbar\omega\left(\hat a^\dagger\hat a+\frac12\right),$$

onde $\omega$ é a frequência angular do oscilador e

$$\hat a=\sqrt{\frac{m\omega}{2\hbar}}\,\hat x+\frac i{\sqrt{2m\omega\hbar}}\,\hat p.$$

Os auto-estados $|n\rangle$ $(n=0,1,\ldots)$ do Hamiltoniano são não-degenerados, são auto-estados do operador número $\hat N=\hat a^\dagger\hat a$ e satisfazem as relações $\hat a|n\rangle=\sqrt n\,|n-1\rangle$ e $\hat a^\dagger|n\rangle=\sqrt{n+1}\,|n+1\rangle$.

(a) Calcule os elementos de matriz dos operadores $\hat x$ e $\hat p$ na base dos auto-estados do Hamiltoniano.

(b) Calcule o valor esperado do operador $\hat x^2$ para um auto-estado qualquer $|n\rangle$.

(c) Calcule a razão entre a energia total média e a energia potencial média para um auto-estado qualquer $|n\rangle$.

(d) Use a equação de movimento dos operadores na representação de Heisenberg

$$i\hbar\frac{d\hat O_H(t)}{dt}=\left[\hat O_H(t),\hat H\right],$$

onde $\hat O_H(t)=e^{i\hat Ht/\hbar}\,\hat O\,e^{-i\hat Ht/\hbar}$, para obter a evolução temporal do operador $\hat a_H(t)$.

# es

Considera la dinámica cuántica en una dimensión de una partícula de masa $m$ en un potencial armónico. Su hamiltoniano es

$$\hat H=\frac{\hat p^2}{2m}+\frac12m\omega^2\hat x^2=\hbar\omega\left(\hat a^\dagger\hat a+\frac12\right),$$

donde $\omega$ es la frecuencia angular del oscilador y

$$\hat a=\sqrt{\frac{m\omega}{2\hbar}}\,\hat x+\frac i{\sqrt{2m\omega\hbar}}\,\hat p.$$

Los autoestados $|n\rangle$ $(n=0,1,\ldots)$ del hamiltoniano no son degenerados, son autoestados del operador número $\hat N=\hat a^\dagger\hat a$ y cumplen $\hat a|n\rangle=\sqrt n\,|n-1\rangle$ y $\hat a^\dagger|n\rangle=\sqrt{n+1}\,|n+1\rangle$.

(a) Calcula los elementos de matriz de los operadores $\hat x$ y $\hat p$ en la base de autoestados del hamiltoniano.

(b) Calcula el valor esperado del operador $\hat x^2$ para un autoestado cualquiera $|n\rangle$.

(c) Calcula la razón entre la energía total media y la energía potencial media para un autoestado cualquiera $|n\rangle$.

(d) Usa la ecuación de movimiento de los operadores en la representación de Heisenberg

$$i\hbar\frac{d\hat O_H(t)}{dt}=\left[\hat O_H(t),\hat H\right],$$

donde $\hat O_H(t)=e^{i\hat Ht/\hbar}\,\hat O\,e^{-i\hat Ht/\hbar}$, para obtener la evolución temporal del operador $\hat a_H(t)$.

# pistas

(a) Escribe $\hat a^\dagger$ y despeja $\hat x$ y $\hat p$ con la suma y la resta de $\hat a$ y $\hat a^\dagger$.

(b) Eleva al cuadrado $\hat a+\hat a^\dagger$ sin cambiar el orden. Solo cuentan los términos que devuelven el estado $|n\rangle$.

(c) La energía potencial media sale directamente de $\langle\hat x^2\rangle$.

(d) Calcula primero $[\hat a,\hat H]$ con $[\hat a,\hat a^\dagger]=1$.

# resultados

(a) $\langle n'|\hat x|n\rangle=\sqrt{\dfrac\hbar{2m\omega}}\,\big(\sqrt n\,\delta_{n',n-1}\allowbreak+\sqrt{n+1}\,\delta_{n',n+1}\big)$

$\langle n'|\hat p|n\rangle=i\sqrt{\dfrac{\hbar m\omega}2}\,\big(\sqrt{n+1}\,\delta_{n',n+1}\allowbreak-\sqrt n\,\delta_{n',n-1}\big)$

(b) $\langle n|\hat x^2|n\rangle=\dfrac\hbar{m\omega}\left(n+\dfrac12\right)$

(c) La razón es $2$, para cualquier $n$.

(d) $\hat a_H(t)=\hat a\,e^{-i\omega t}$

# solución

(a) Como $\hat x$ y $\hat p$ son hermíticos, el adjunto de $\hat a$ solo cambia el signo de $i$:

$$\hat a^\dagger=\sqrt{\frac{m\omega}{2\hbar}}\,\hat x-\frac i{\sqrt{2m\omega\hbar}}\,\hat p$$

**Suma y resta.**

$$\hat a+\hat a^\dagger=2\sqrt{\frac{m\omega}{2\hbar}}\,\hat x\Rightarrow\hat x=\sqrt{\frac\hbar{2m\omega}}\,(\hat a+\hat a^\dagger)$$

$$\hat a-\hat a^\dagger=\frac{2i}{\sqrt{2m\omega\hbar}}\,\hat p\Rightarrow\hat p=i\sqrt{\frac{\hbar m\omega}2}\,(\hat a^\dagger-\hat a)$$

**Elementos de $\hat a$ y $\hat a^\dagger$.** Los autoestados son ortonormales, $\langle n'|n\rangle=\delta_{n',n}$:

$$\langle n'|\hat a|n\rangle=\sqrt n\,\langle n'|n-1\rangle=\sqrt n\,\delta_{n',n-1}$$

$$\langle n'|\hat a^\dagger|n\rangle=\sqrt{n+1}\,\langle n'|n+1\rangle=\sqrt{n+1}\,\delta_{n',n+1}$$

**Resultado.**

$$\langle n'|\hat x|n\rangle=\sqrt{\frac\hbar{2m\omega}}\,\big(\sqrt n\,\delta_{n',n-1}\allowbreak+\sqrt{n+1}\,\delta_{n',n+1}\big)$$

$$\langle n'|\hat p|n\rangle=i\sqrt{\frac{\hbar m\omega}2}\,\big(\sqrt{n+1}\,\delta_{n',n+1}\allowbreak-\sqrt n\,\delta_{n',n-1}\big)$$

(b) Elevamos $\hat x$ al cuadrado sin cambiar el orden de los operadores, porque no conmutan:

$$\hat x^2=\frac\hbar{2m\omega}\big(\hat a^2+\hat a\hat a^\dagger\allowbreak+\hat a^\dagger\hat a+(\hat a^\dagger)^2\big)$$

Calculamos cada término en el estado $|n\rangle$:

- $\hat a^2$ lleva a $|n-2\rangle$, que es ortogonal a $|n\rangle$. Su valor esperado es $0$.
- $(\hat a^\dagger)^2$ lleva a $|n+2\rangle$. También da $0$.
- $\hat a\hat a^\dagger|n\rangle=\sqrt{n+1}\,\hat a|n+1\rangle\allowbreak=(n+1)|n\rangle$. Da $n+1$.
- $\hat a^\dagger\hat a|n\rangle=\sqrt n\,\hat a^\dagger|n-1\rangle\allowbreak=n|n\rangle$. Da $n$.

Sumamos:

$$\langle n|\hat x^2|n\rangle=\frac\hbar{2m\omega}(2n+1)=\frac\hbar{m\omega}\left(n+\frac12\right)$$

(c) **Energía total.** El estado $|n\rangle$ es autoestado de $\hat a^\dagger\hat a$ con valor $n$:

$$\langle\hat H\rangle=\hbar\omega\left(n+\frac12\right)$$

**Energía potencial.** Con el resultado de (b):

$$\langle\hat V\rangle=\frac12m\omega^2\langle\hat x^2\rangle=\frac12m\omega^2\cdot\frac\hbar{m\omega}\left(n+\frac12\right)=\frac{\hbar\omega}2\left(n+\frac12\right)$$

**Razón.**

$$\frac{\langle\hat H\rangle}{\langle\hat V\rangle}=2$$

La mitad de la energía es potencial y la otra mitad es cinética, como dice el teorema del virial para el oscilador.

(d) **Conmutador.** La constante $\frac12$ conmuta con todo, así que:

$$[\hat a,\hat H]=\hbar\omega[\hat a,\hat a^\dagger\hat a]=\hbar\omega(\hat a\hat a^\dagger\hat a-\hat a^\dagger\hat a\hat a)=\hbar\omega[\hat a,\hat a^\dagger]\hat a$$

Las relaciones del enunciado dan $\hat a\hat a^\dagger|n\rangle=(n+1)|n\rangle$ y $\hat a^\dagger\hat a|n\rangle=n|n\rangle$. Su diferencia es $1$ en todos los estados, es decir, $[\hat a,\hat a^\dagger]=1$. Entonces:

$$[\hat a,\hat H]=\hbar\omega\,\hat a$$

**En la representación de Heisenberg.** $\hat H$ conmuta con $e^{\pm i\hat Ht/\hbar}$, así que las exponenciales salen del conmutador:

$$[\hat a_H,\hat H]=e^{i\hat Ht/\hbar}[\hat a,\hat H]e^{-i\hat Ht/\hbar}=\hbar\omega\,\hat a_H$$

**Ecuación de movimiento.**

$$i\hbar\frac{d\hat a_H}{dt}=\hbar\omega\,\hat a_H\Rightarrow\frac{d\hat a_H}{dt}=-i\omega\,\hat a_H$$

Es una ecuación de primer orden, cuya solución es una exponencial. En $t=0$, $\hat a_H(0)=\hat a$:

$$\hat a_H(t)=\hat a\,e^{-i\omega t}$$
