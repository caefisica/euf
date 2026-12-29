---
title: Probabilidad de hallar la partícula en un intervalo
topics: [formalismo]
paper: false
---
# pt
Seja $\psi(x)$ uma autofunção de energia normalizada, que descreve o estado de uma partícula em um certo sistema quântico unidimensional. Qual é a probabilidade de encontrarmos um valor no intervalo $-a/2<x<a/2$ em uma medida da posição da partícula? Aqui, $a$ é uma constante com unidades de comprimento.

- [x] $\displaystyle\int_{-a/2}^{a/2}|\psi(x)|^2\,dx$
- [ ] $\displaystyle\int_{-a/2}^{a/2}|\psi(x)|\,dx$
- [ ] $\displaystyle\int_{-a/2}^{a/2}x|\psi(x)|^2\,dx$
- [ ] $\displaystyle\int_{-\infty}^{\infty}|\psi(x)|^2\,dx$
- [ ] $\displaystyle\int_{-\infty}^{\infty}x|\psi(x)|^2\,dx$

# es
Sea $\psi(x)$ una autofunción de energía normalizada que describe el estado de una partícula en cierto sistema cuántico unidimensional. ¿Cuál es la probabilidad de encontrar un valor en el intervalo $-a/2<x<a/2$ al medir la posición de la partícula? Aquí, $a$ es una constante con unidades de longitud.

# pistas
1. ¿Qué representa $|\psi(x)|^2$? ¿Qué unidades tiene?

# errores

1. Falta el cuadrado. La densidad de probabilidad es $|\psi|^2$; con $|\psi|$ la integral ni siquiera queda sin unidades.
2. El factor $x$ sirve para calcular la posición media, no una probabilidad. El resultado tendría unidades de longitud.
3. Integra sobre todo el espacio. Eso da 1 siempre, porque $\psi$ está normalizada.
4. Es el valor esperado de la posición, $\mean{x}$. Tiene unidades de longitud, no es una probabilidad.

# solución
Según la regla de Born, $|\psi(x)|^2$ es la densidad de probabilidad de la posición. La probabilidad de hallar la partícula entre $x$ y $x+\dd x$ es $|\psi(x)|^2\,\dd x$, y en el intervalo se suman todas:

$$P=\int_{-a/2}^{a/2}|\psi(x)|^2\,\dd x$$

Las otras integrales son otras cosas:

- $\int_{-\infty}^{\infty}|\psi|^2\,\dd x=1$ es la normalización.
- $\int_{-\infty}^{\infty}x|\psi|^2\,\dd x=\mean x$ es la posición promedio.
- Con un factor $x$ el resultado tiene unidades de longitud, y con $|\psi|$ sin cuadrado, de raíz de longitud. Una probabilidad no tiene unidades.
