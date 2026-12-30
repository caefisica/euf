---
title: Poblaciones en el orto y parahidrógeno
topics: [ensembles]
paper: false
---
# pt
O hidrogênio gasoso pode existir em dois conjuntos de estados ligeiramente distintos, chamados orto- e para-hidrogênio. Sua energia rotacional é dada por $\varepsilon_J=\hbar^2J(J+1)/(2I)$, onde $I$ é um momento de inércia. Os estados do orto-hidrogênio têm degenerescência 3 e $J$ pode assumir apenas os valores pares 0, 2, 4, ..., enquanto no caso do para-hidrogênio os estados têm degenerescência 1 e $J$ assume apenas valores inteiros ímpares, 1, 3, 5, .... Os graus de liberdade não rotacionais são os mesmos para os dois conjuntos. No equilíbrio a uma temperatura $T$, qual é a razão entre as populações $P_{\mathrm{1exc}}$ de moléculas de hidrogênio no *primeiro* estado excitado e $P_{\mathrm{fund}}$ no estado fundamental?

- [x] $\dfrac{P_{\mathrm{1exc}}}{P_{\mathrm{fund}}}=\dfrac13\exp\left(-\dfrac{\hbar^2}{I\kB T}\right)$
- [ ] $\dfrac{P_{\mathrm{1exc}}}{P_{\mathrm{fund}}}=3\exp\left(\dfrac{\hbar^2}{I\kB T}\right)$
- [ ] $\dfrac{P_{\mathrm{1exc}}}{P_{\mathrm{fund}}}=\exp\left(-\dfrac{3\hbar^2}{I\kB T}\right)$
- [ ] $\dfrac{P_{\mathrm{1exc}}}{P_{\mathrm{fund}}}=\exp\left(\dfrac{3\hbar^2}{I\kB T}\right)$
- [ ] $\dfrac{P_{\mathrm{1exc}}}{P_{\mathrm{fund}}}=1$

# es
El hidrógeno gaseoso puede existir en dos conjuntos de estados ligeramente distintos, llamados ortohidrógeno y parahidrógeno. Su energía rotacional es $\varepsilon_J=\hbar^2J(J+1)/(2I)$, donde $I$ es un momento de inercia. Los estados del ortohidrógeno tienen degeneración 3 y $J$ solo puede tomar los valores pares 0, 2, 4, ..., mientras que en el parahidrógeno los estados tienen degeneración 1 y $J$ solo toma valores enteros impares, 1, 3, 5, .... Los grados de libertad no rotacionales son los mismos para los dos conjuntos. En equilibrio a una temperatura $T$, ¿cuál es la razón entre las poblaciones $P_{\mathrm{1exc}}$ de moléculas de hidrógeno en el *primer* estado excitado y $P_{\mathrm{fund}}$ en el estado fundamental?

# pistas
1. Junta los dos conjuntos y ordena los niveles por energía. ¿Qué $J$ tiene el fundamental y cuál el primer excitado?
2. En equilibrio, la población de un nivel es proporcional a $g\,e^{-\varepsilon/\kB T}$, donde $g$ es su degeneración.
3. Toma las degeneraciones que da el enunciado, 3 y 1.

# errores

1. Es la razón invertida, $P_{\mathrm{fund}}/P_{\mathrm{1exc}}$. El estado excitado debe estar menos poblado.
2. Pasa de $J=0$ a $J=2$, sin salir del ortohidrógeno. Entre los dos está $J=1$, que es el primer estado excitado.
3. Salta de $J=0$ a $J=2$ y además invierte la razón. El estado excitado saldría más poblado que el fundamental.
4. Las poblaciones no son iguales. Ni siquiera a temperatura muy alta: allí la razón tiende a $\frac13$, por las degeneraciones.

# solución
En equilibrio a temperatura $T$, la población de un nivel de energía $\varepsilon$ con degeneración $g$ es proporcional a $g\,e^{-\varepsilon/\kB T}$. Falta saber qué niveles son el fundamental y el primer excitado.

**Ordenar los niveles.** La energía $\varepsilon_J=\hbar^2J(J+1)/2I$ crece con $J$. Se juntan los dos conjuntos:

- $J=0$, del ortohidrógeno: $\varepsilon_0=0$, con $g_0=3$.
- $J=1$, del parahidrógeno: $\varepsilon_1=\dfrac{\hbar^2(1)(2)}{2I}=\dfrac{\hbar^2}{I}$, con $g_1=1$.
- $J=2$, del ortohidrógeno: $\varepsilon_2=\dfrac{\hbar^2(2)(3)}{2I}=\dfrac{3\hbar^2}{I}$, con $g_2=3$.

El estado fundamental es $J=0$ y el primer excitado es $J=1$.

**La razón.** La constante de proporcionalidad es la misma y se cancela:

$$\frac{P_{\mathrm{1exc}}}{P_{\mathrm{fund}}}=\frac{g_1e^{-\varepsilon_1/\kB T}}{g_0e^{-\varepsilon_0/\kB T}}$$

Con $e^0=1$ en el denominador,

$$\frac{P_{\mathrm{1exc}}}{P_{\mathrm{fund}}}=\frac13\exp\left(-\frac{\hbar^2}{I\kB T}\right)$$

**Comprobación.** Cuando $T\to0$ la razón tiende a cero, porque todas las moléculas caen al fundamental. Cuando $T\to\infty$ tiende a $\frac13$, la razón de las degeneraciones.

**Error común.** Quedarse solo con el ortohidrógeno y pasar de $J=0$ a $J=2$. Eso da $\exp(-3\hbar^2/I\kB T)$, pero entre los dos está $J=1$.

**Un detalle del enunciado.** En la naturaleza es al revés: el ortohidrógeno tiene $J$ impar y el parahidrógeno, $J$ par. Además, cada nivel tiene $2J+1$ orientaciones, que el enunciado no menciona. Con ese factor y los datos del enunciado la razón sería $\exp(-\hbar^2/I\kB T)$, que no está entre las opciones. La respuesta oficial usa solo las degeneraciones 3 y 1.
