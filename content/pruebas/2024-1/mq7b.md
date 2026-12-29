---
title: Energía de un estado del oscilador a partir de su gráfico
topics: [oscilador]
paper: false
---
# pt
O gráfico abaixo representa a autofunção de energia $\psi(x)$, como função da posição $x$, de um dos estados excitados de um oscilador harmônico simples unidimensional de frequência $\omega$. Qual é a energia desse estado?

![Gráfico de ψ em função de x. A curva é par: tem um máximo de cada lado e um mínimo negativo em x = 0, e cruza o eixo x duas vezes.](mq7b-onda.svg)

- [x] $5\hbar\omega/2$
- [ ] $\hbar\omega/2$
- [ ] $3\hbar\omega/2$
- [ ] $7\hbar\omega/2$
- [ ] $9\hbar\omega/2$

# es
El gráfico representa la autofunción de energía $\psi(x)$, en función de la posición $x$, de uno de los estados excitados de un oscilador armónico simple unidimensional de frecuencia $\omega$. ¿Cuál es la energía de ese estado?

![Gráfico de ψ en función de x. La curva es par: tiene un máximo a cada lado y un mínimo negativo en x = 0, y cruza el eje x dos veces.](mq7b-onda.svg)

# pistas
1. El estado fundamental no tiene nodos. ¿Cuántos se agregan con cada nivel?
2. Cuenta los cruces con el eje, sin las colas. La energía es $E_n=\hbar\omega\left(n+\frac12\right)$.

# errores

1. Es la energía del estado fundamental, $n=0$, que no cruza el eje ninguna vez.
2. Es la energía de $n=1$, que cruza el eje una sola vez y es impar. Esta curva es par.
3. Cuenta los tres extremos en lugar de los dos nodos, y toma $n=3$.
4. Es la energía de $n=4$, que cruza el eje cuatro veces. Esta curva lo cruza dos veces.

# solución
En una dimensión, la autofunción del nivel $n$ del oscilador tiene $n$ nodos. El gráfico cruza el eje dos veces, una a cada lado del origen. Las colas solo se acercan a cero, y no cuentan. Entonces $n=2$ y

$$E_2=\hbar\omega\left(2+\frac12\right)=\frac{5}{2}\hbar\omega$$

**Comprobación.** La paridad de la autofunción es la de $n$. La curva es par, así que $n$ tiene que ser par.

**Error común.** Contar los tres extremos en lugar de los nodos, o empezar la cuenta de niveles en $n=1$.
