---
title: Caminata aleatoria con sesgo, promedio de d²
topics: [probabilidad]
paper: true
---
# pt
Modelos baseados em caminhadas aleatórias têm sido amplamente empregados em Física, mais recentemente também estudados a fim de buscar um melhor entendimento sobre precisão e dissipação em processos biofísicos. Considere, por simplicidade, um modelo para caminhada aleatória unidimensional direcionada, no qual o caminhante parte da origem de um sistema de coordenadas e efetua, a cada instante de tempo $t$ ($t=1,2,\ldots,\tau$), um passo de comprimento unitário para a direita ou para a esquerda, com probabilidades $a$ e $1-a$, respectivamente. Assinale a alternativa que contém a expressão correta para $\mean{d^2}$, sendo $d$ a posição do caminhante após $\tau$ passos.

- [x] $\mean{d^2}=\tau+\tau(\tau-1)(2a-1)^2$
- [ ] $\mean{d^2}=\tau(2a-1)^2$
- [ ] $\mean{d^2}=\tau(\tau-1)(2a-1)^2$
- [ ] $\mean{d^2}=4a(1-a)\tau$
- [ ] $\mean{d^2}=\tau$

# es
Los modelos basados en caminatas aleatorias se usan mucho en física, y hace poco también se estudian para entender mejor la precisión y la disipación en procesos biofísicos. Considera, por simplicidad, un modelo de caminata aleatoria unidimensional dirigida: el caminante parte del origen de un sistema de coordenadas y da, en cada instante de tiempo $t$ ($t=1,2,\ldots,\tau$), un paso de longitud unitaria hacia la derecha o hacia la izquierda, con probabilidades $a$ y $1-a$, respectivamente. Marca la alternativa que contiene la expresión correcta para $\mean{d^2}$, donde $d$ es la posición del caminante después de $\tau$ pasos.

# pistas
1. Escribe la posición como una suma de pasos independientes: $d=s_1+s_2+\cdots+s_\tau$, con $s_i=\pm1$.
2. Calcula $\mean{s_i}$ y $\mean{s_i^2}$ para un solo paso.
3. Al desarrollar $d^2$ hay términos $s_i^2$ y términos $s_is_j$ con $i\ne j$. ¿Cuántos hay de cada tipo?

# errores

1. Con un solo paso, $d=\pm1$ y $\mean{d^2}$ debe ser 1. Esta expresión da $(2a-1)^2$.
2. Solo cuenta los productos de pasos distintos. Falta el cuadrado de cada paso, que vale 1 y suma $\tau$ en total.
3. Es la varianza, $\mean{d^2}-\mean d^2$. Falta sumar $\mean d^2=\tau^2(2a-1)^2$.
4. Solo vale sin sesgo, con $a=\frac12$. Si un lado es más probable, el caminante se aleja más.

# solución
La posición final es la suma de los pasos, $d=s_1+s_2+\cdots+s_\tau$. Cada paso vale $s_i=+1$ con probabilidad $a$ y $s_i=-1$ con probabilidad $1-a$, sin depender de los demás.

**Promedios de un paso.** Se suma cada valor por su probabilidad:

$$\mean{s_i}=(+1)a+(-1)(1-a)=2a-1$$

$$\mean{s_i^2}=(+1)^2a+(-1)^2(1-a)=1$$

**El cuadrado de la suma.** Al elevar $d$ al cuadrado aparece cada paso por sí mismo y cada paso por todos los demás:

$$\mean{d^2}=\sum_i\mean{s_i^2}+\sum_{i\ne j}\mean{s_is_j}$$

- La primera suma tiene $\tau$ términos, y cada uno vale 1. Da $\tau$.
- La segunda tiene $\tau(\tau-1)$ términos: $\tau$ maneras de elegir $i$ y, para cada una, $\tau-1$ de elegir $j$. Como los pasos son independientes, el promedio del producto es el producto de los promedios, $\mean{s_is_j}=\mean{s_i}\mean{s_j}=(2a-1)^2$.

Al juntar las dos sumas,

$$\mean{d^2}=\tau+\tau(\tau-1)(2a-1)^2$$

**Comprobación.** Con $a=1$ el caminante siempre va a la derecha, $d=\tau$, y la fórmula da $\tau+\tau(\tau-1)=\tau^2$. Con $a=1/2$ da $\tau$, la caminata simétrica.

**Error común.** $4a(1-a)\tau$ es la varianza, $\mean{d^2}-\mean{d}^2$, y no $\mean{d^2}$. Y $\mean{d^2}=\tau$ solo vale sin sesgo.
