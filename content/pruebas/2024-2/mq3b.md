---
title: Qué dice la energía media sobre el estado de un oscilador
topics: [oscilador]
paper: false
---
# pt
Seja $\ket n$ ($n=0,1,2,\dots$) o $n$-ésimo autoestado de energia de um oscilador harmônico e $H$ o respectivo operador Hamiltoniano, tal que $H\ket n=\hbar\omega(n+1/2)\ket n$, onde $\omega$ é a frequência característica do oscilador. Sabendo que o valor esperado da energia do oscilador é, num certo instante, $1{,}5\hbar\omega$, determine se cada afirmativa abaixo é verdadeira (V) ou falsa (F) e indique a alternativa que contém a sequência correta.

( ) O oscilador não pode estar no autoestado com $n=1$.

( ) O oscilador está, com certeza, no autoestado com $n=1$.

( ) O oscilador pode estar no estado $(1/\sqrt2)\ket0+(1/\sqrt2)\ket2$.

( ) O oscilador não está no estado fundamental.

- [x] F, F, V, V.
- [ ] V, F, V, V.
- [ ] F, F, V, F.
- [ ] F, F, F, V.
- [ ] V, V, V, F.

# es
Sea $\ket n$ ($n=0,1,2,\dots$) el $n$-ésimo autoestado de energía de un oscilador armónico y $H$ su operador hamiltoniano, tal que $H\ket n=\hbar\omega(n+1/2)\ket n$, donde $\omega$ es la frecuencia característica del oscilador. Si el valor esperado de la energía del oscilador es, en cierto instante, $1{,}5\hbar\omega$, determina si cada afirmación es verdadera (V) o falsa (F) e indica la alternativa que contiene la secuencia correcta.

( ) El oscilador no puede estar en el autoestado con $n=1$.

( ) El oscilador está, con certeza, en el autoestado con $n=1$.

( ) El oscilador puede estar en el estado $(1/\sqrt2)\ket0+(1/\sqrt2)\ket2$.

( ) El oscilador no está en el estado fundamental.

# pistas
1. El valor esperado es un promedio. ¿Un mismo promedio puede salir de estados distintos?
2. En una superposición, $\mean H=\sum_n|c_n|^2\,\hbar\omega\left(n+\frac12\right)$.
3. Calcula $\mean H$ para cada estado que menciona el enunciado y compáralo con $1{,}5\hbar\omega$.

# errores

1. Falla en la primera, que lleva un "no". El autoestado con $n=1$ tiene energía $\frac32\hbar\omega$, así que sí es posible.
2. Falla en la cuarta, que lleva un "no". En el estado fundamental el valor esperado sería $\frac12\hbar\omega$, así que el oscilador no está en él.
3. Falla en la tercera. Esa superposición da $\frac12\cdot\frac12\hbar\omega+\frac12\cdot\frac52\hbar\omega=\frac32\hbar\omega$, así que es posible.
4. Se contradice: da por verdadero que el oscilador no puede estar en $n=1$ y también que está ahí con certeza.

# solución
Para un estado $\sum_nc_n\ket n$,

$$\mean H=\sum_n|c_n|^2\,\hbar\omega\left(n+\frac12\right)$$

1. **Falsa.** En $\ket1$ la energía es $\frac32\hbar\omega$, justo el valor dado. El oscilador puede estar ahí.
2. **Falsa.** Hay otros estados con el mismo promedio, como el de la afirmación siguiente.
3. **Verdadera.** En ese estado $\ket0$ y $\ket2$ tienen probabilidad $\frac12$ cada uno:

$$\mean H=\frac12\cdot\frac12\hbar\omega+\frac12\cdot\frac52\hbar\omega=\frac32\hbar\omega$$

4. **Verdadera.** En el estado fundamental $\mean H=\frac12\hbar\omega$, distinto del valor dado.

La secuencia es **F, F, V, V**.

**Comprobación.** En la superposición el promedio de $n$ es $\frac12(0+2)=1$, y $\mean H$ solo depende de ese promedio.

**Error común.** Tomar el valor esperado como el resultado seguro de una medida. En la superposición, medir la energía da $\frac12\hbar\omega$ o $\frac52\hbar\omega$, nunca $\frac32\hbar\omega$.
