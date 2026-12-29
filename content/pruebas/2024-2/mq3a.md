---
title: Qué dice la energía media sobre el estado de un oscilador
topics: [oscilador]
paper: false
---
# pt
Seja $\ket n$ ($n=0,1,2,\dots$) o $n$-ésimo autoestado de energia de um oscilador harmônico e $H$ o respectivo operador Hamiltoniano, tal que $H\ket n=\hbar\omega(n+1/2)\ket n$, onde $\omega$ é a frequência característica do oscilador. Sabendo que o valor esperado da energia do oscilador é, num certo instante, $1{,}5\hbar\omega$, determine se cada afirmativa abaixo é verdadeira (V) ou falsa (F) e indique a alternativa que contém a sequência correta.

( ) O oscilador pode estar no autoestado com $n=1$.

( ) O oscilador está, com certeza, no autoestado com $n=1$.

( ) O oscilador pode estar no estado $(1/\sqrt2)\ket0+(1/\sqrt2)\ket2$.

( ) O oscilador está no estado fundamental.

- [x] V, F, V, F.
- [ ] V, F, F, F.
- [ ] F, V, F, F.
- [ ] V, V, V, F.
- [ ] F, F, F, V.

# es
Sea $\ket n$ ($n=0,1,2,\dots$) el $n$-ésimo autoestado de energía de un oscilador armónico y $H$ su operador hamiltoniano, tal que $H\ket n=\hbar\omega(n+1/2)\ket n$, donde $\omega$ es la frecuencia característica del oscilador. Si el valor esperado de la energía del oscilador es, en cierto instante, $1{,}5\hbar\omega$, determina si cada afirmación es verdadera (V) o falsa (F) e indica la alternativa que contiene la secuencia correcta.

( ) El oscilador puede estar en el autoestado con $n=1$.

( ) El oscilador está, con certeza, en el autoestado con $n=1$.

( ) El oscilador puede estar en el estado $(1/\sqrt2)\ket0+(1/\sqrt2)\ket2$.

( ) El oscilador está en el estado fundamental.

# pistas
1. El valor esperado es un promedio. ¿Un mismo promedio puede salir de estados distintos?
2. En una superposición, $\mean H=\sum_n|c_n|^2\,\hbar\omega\left(n+\frac12\right)$.
3. Calcula $\mean H$ para cada estado que menciona el enunciado y compáralo con $1{,}5\hbar\omega$.

# errores

1. Falla en la tercera. Esa superposición da $\frac12\cdot\frac12\hbar\omega+\frac12\cdot\frac52\hbar\omega=\frac32\hbar\omega$, así que también es posible.
2. Toma el valor esperado como prueba de que el estado es $n=1$. Hay superposiciones con el mismo valor esperado.
3. Falla en la segunda, y además se contradice: si el estado fuera con certeza $n=1$, no podría ser la superposición de la tercera.
4. En el estado fundamental, el valor esperado de la energía sería $\frac12\hbar\omega$, no $\frac32\hbar\omega$.

# solución
Para un estado $\sum_nc_n\ket n$,

$$\mean H=\sum_n|c_n|^2\,\hbar\omega\left(n+\frac12\right)$$

1. **Verdadera.** En $\ket1$ la energía es $\frac32\hbar\omega$, justo el valor dado. El oscilador puede estar ahí.
2. **Falsa.** Hay otros estados con el mismo promedio, como el de la afirmación siguiente.
3. **Verdadera.** En ese estado $\ket0$ y $\ket2$ tienen probabilidad $\frac12$ cada uno:

$$\mean H=\frac12\cdot\frac12\hbar\omega+\frac12\cdot\frac52\hbar\omega=\frac32\hbar\omega$$

4. **Falsa.** En el estado fundamental $\mean H=\frac12\hbar\omega$, distinto del valor dado.

La secuencia es **V, F, V, F**.

**Comprobación.** En la superposición el promedio de $n$ es $\frac12(0+2)=1$, y $\mean H$ solo depende de ese promedio.

**Error común.** Tomar el valor esperado como el resultado seguro de una medida. En la superposición, medir la energía da $\frac12\hbar\omega$ o $\frac52\hbar\omega$, nunca $\frac32\hbar\omega$.
