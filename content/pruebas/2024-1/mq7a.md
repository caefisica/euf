---
title: Energía de un estado del oscilador a partir de su gráfico
topics: [oscilador]
paper: false
---
# pt
O gráfico abaixo representa a autofunção de energia $\psi(x)$, como função da posição $x$, de um dos estados excitados de um oscilador harmônico simples unidimensional de frequência $\omega$. Qual é a energia desse estado?

![Gráfico de ψ em função de x. A curva é ímpar: da esquerda para a direita tem um mínimo, um máximo, um mínimo e um máximo, e cruza o eixo x três vezes, uma delas na origem.](mq7a-onda.svg)

- [x] $7\hbar\omega/2$
- [ ] $\hbar\omega/2$
- [ ] $3\hbar\omega/2$
- [ ] $5\hbar\omega/2$
- [ ] $9\hbar\omega/2$

# es
El gráfico representa la autofunción de energía $\psi(x)$, en función de la posición $x$, de uno de los estados excitados de un oscilador armónico simple unidimensional de frecuencia $\omega$. ¿Cuál es la energía de ese estado?

![Gráfico de ψ en función de x. La curva es impar: de izquierda a derecha tiene un mínimo, un máximo, un mínimo y un máximo, y cruza el eje x tres veces, una de ellas en el origen.](mq7a-onda.svg)

# pistas
1. El estado fundamental no tiene nodos. ¿Cuántos se agregan con cada nivel?
2. Cuenta los cruces con el eje, sin las colas. La energía es $E_n=\hbar\omega\left(n+\frac12\right)$.

# errores

1. Es la energía del estado fundamental, $n=0$, que no cruza el eje ninguna vez.
2. Es la energía de $n=1$, que cruza el eje una sola vez. Esta curva lo cruza tres veces.
3. Es la energía de $n=2$, que cruza el eje dos veces y es par. Esta curva es impar.
4. Cuenta los cuatro extremos en lugar de los tres nodos, y toma $n=4$.

# solución
En una dimensión, la autofunción del nivel $n$ del oscilador tiene $n$ nodos. El gráfico cruza el eje tres veces: una a la izquierda, una en el origen y una a la derecha. Las colas solo se acercan a cero, y no cuentan. Entonces $n=3$ y

$$E_3=\hbar\omega\left(3+\frac12\right)=\frac{7}{2}\hbar\omega$$

**Comprobación.** La paridad de la autofunción es la de $n$. La curva es impar, así que $n$ tiene que ser impar.

**Error común.** Contar los cuatro extremos en lugar de los nodos, o empezar la cuenta de niveles en $n=1$.
