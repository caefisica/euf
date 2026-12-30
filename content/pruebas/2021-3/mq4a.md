---
title: Oscilador después de medir su energía
topics: [oscilador, formalismo]
paper: false
---
# pt
Em um certo instante, o estado de um oscilador harmônico unidimensional de frequência angular $\omega$ é dado por

$$\ket\psi=\frac14\ket0+\frac34\ket1+\frac{1}{2\sqrt2}\ket2+\frac12\ket3,$$

onde os estados $\ket n$, $n=0,1,2,\ldots$ são autoestados de energia do sistema. Uma medida da energia é realizada nesse instante e o valor encontrado é $E=5\hbar\omega/2$. Considere o estado do sistema imediatamente após a realização da medida da energia e determine o valor esperado $\langle x^2\rangle$ do quadrado do operador posição,

$$x^2=A\left[(\hat a^\dagger)^2+2\hat a^\dagger\hat a+(\hat a)^2+1\right],$$

onde $A$ é uma constante real e positiva e $\hat a^\dagger$ e $\hat a$ são os operadores escada associados ao oscilador.

- [x] $\langle x^2\rangle=5A$
- [ ] $\langle x^2\rangle=A$
- [ ] $\langle x^2\rangle=3A$
- [ ] $\langle x^2\rangle=7A$
- [ ] $\langle x^2\rangle=9A$

# es
En cierto instante, el estado de un oscilador armónico unidimensional de frecuencia angular $\omega$ es

$$\ket\psi=\frac14\ket0+\frac34\ket1+\frac{1}{2\sqrt2}\ket2+\frac12\ket3,$$

donde los estados $\ket n$, $n=0,1,2,\ldots$ son autoestados de energía del sistema. En ese instante se mide la energía y se encuentra el valor $E=5\hbar\omega/2$. Considera el estado del sistema inmediatamente después de la medida de la energía y determina el valor esperado $\langle x^2\rangle$ del cuadrado del operador posición,

$$x^2=A\left[(\hat a^\dagger)^2+2\hat a^\dagger\hat a+(\hat a)^2+1\right],$$

donde $A$ es una constante real y positiva, y $\hat a^\dagger$ y $\hat a$ son los operadores escalera del oscilador.

# pistas
1. ¿En qué estado queda el oscilador después de medir $E=5\hbar\omega/2$? Usa $E_n=(n+\frac12)\hbar\omega$.
2. $\hat a^2$ y $(\hat a^\dagger)^2$ cambian $n$ en dos unidades. ¿Cuánto vale su promedio en un estado $\ket n$?
3. $\hat a^\dagger\hat a\ket n=n\ket n$.

# errores

1. Es el valor en el estado $\ket0$. La energía medida, $\frac52\hbar\omega$, corresponde a $\ket2$.
2. Es el valor en el estado $\ket1$. También sale con $\ket2$ si se olvida el $2$ que multiplica a $\hat a^\dagger\hat a$.
3. Es el valor en el estado $\ket3$. La energía medida, $\frac52\hbar\omega$, corresponde a $\ket2$.
4. Es el valor en el estado $\ket4$, que ni siquiera aparece en $\ket\psi$. Después de la medida el estado es $\ket2$.

# solución
La medida cambia el estado. El valor esperado se calcula en el estado que queda después.

**El estado después de la medida.** Las energías del oscilador son $E_n=\left(n+\frac12\right)\hbar\omega$. El valor medido dice qué $n$ es:

$$n+\frac12=\frac52\quad\Rightarrow\quad n=2$$

Ese nivel no está degenerado, así que el estado se proyecta sobre él y queda $\ket2$. Los coeficientes de $\ket\psi$ solo decían con qué probabilidad salía cada energía, y ya no importan.

**Los términos que cambian $n$.** El operador $\hat a^2$ lleva $\ket2$ a un múltiplo de $\ket0$, y $(\hat a^\dagger)^2$ lo lleva a un múltiplo de $\ket4$. Los dos son ortogonales a $\ket2$:

$$\bra2\hat a^2\ket2=0,\qquad \bra2(\hat a^\dagger)^2\ket2=0$$

**Los términos que quedan.** $\hat a^\dagger\hat a$ es el operador número, con $\hat a^\dagger\hat a\ket2=2\ket2$:

$$\bra22\hat a^\dagger\hat a\ket2=2\cdot2=4,\qquad \bra2 1\ket2=1$$

**Resultado.**

$$\langle x^2\rangle=A\,(0+4+0+1)=5A$$

**Comprobación.** En un estado $\ket n$, la energía potencial media es la mitad de la total: $\frac12m\omega^2\langle x^2\rangle=\frac12\left(n+\frac12\right)\hbar\omega$. De ahí $\langle x^2\rangle=(2n+1)\hbar/2m\omega$. La constante del enunciado es $A=\hbar/2m\omega$, y con $n=2$ da $5A$.

**Error común.** Calcular el promedio en el estado $\ket\psi$ del enunciado. Ese es el estado de antes de la medida.
