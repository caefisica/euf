---
title: Caminata aleatoria con sesgo, varianza
topics: [probabilidad]
paper: true
---
# pt
Modelos baseados em caminhadas aleatórias têm sido amplamente empregados em Física, mais recentemente também estudados a fim de buscar um melhor entendimento sobre precisão e dissipação em processos biofísicos. Considere, por simplicidade, um modelo para caminhada aleatória unidimensional direcionada, no qual o caminhante parte da origem de um sistema de coordenadas e efetua, a cada instante de tempo $t$ ($t=1,2,\ldots,\tau$), um passo de comprimento unitário para a direita ou para a esquerda, com probabilidades $a$ e $1-a$, respectivamente. Assinale a alternativa que contém a expressão correta para a variância $\sigma^2=\mean{d^2}-\mean{d}^2$, sendo $d$ a posição do caminhante após $\tau$ passos.

- [x] $\sigma^2=4a(1-a)\tau$
- [ ] $\sigma^2=a(2a-1)\tau$
- [ ] $\sigma^2=a(1-a)\tau$
- [ ] $\sigma^2=(1-a^2)\tau$
- [ ] $\sigma^2=0$

# es
Los modelos basados en caminatas aleatorias se usan mucho en física, y hace poco también se estudian para entender mejor la precisión y la disipación en procesos biofísicos. Considera, por simplicidad, un modelo de caminata aleatoria unidimensional dirigida: el caminante parte del origen de un sistema de coordenadas y da, en cada instante de tiempo $t$ ($t=1,2,\ldots,\tau$), un paso de longitud unitaria hacia la derecha o hacia la izquierda, con probabilidades $a$ y $1-a$, respectivamente. Marca la alternativa que contiene la expresión correcta para la varianza $\sigma^2=\mean{d^2}-\mean{d}^2$, donde $d$ es la posición del caminante después de $\tau$ pasos.

# pistas
1. Escribe la posición como una suma de pasos independientes: $d=s_1+s_2+\cdots+s_\tau$, con $s_i=\pm1$.
2. Calcula $\mean{s_i}$ y $\mean{s_i^2}$ para un solo paso.
3. La varianza de una suma de variables independientes es la suma de las varianzas.

# errores

1. Es negativa cuando $a<\frac12$, y una varianza no puede serlo.
2. Es la varianza del número de pasos a la derecha, $R$. La posición es $d=2R-\tau$, y ese 2 multiplica la varianza por 4.
3. Con $a=0$ todos los pasos van a la izquierda y no hay dispersión. La varianza debe ser cero, y esta expresión da $\tau$.
4. Solo es cero si $a=0$ o $a=1$, cuando todos los pasos son iguales. En los demás casos el resultado cambia de una caminata a otra.

# solución
La posición final es la suma de los pasos, $d=s_1+s_2+\cdots+s_\tau$. Cada paso vale $s_i=+1$ con probabilidad $a$ y $s_i=-1$ con probabilidad $1-a$, sin depender de los demás.

**Promedios de un paso.** Se suma cada valor por su probabilidad:

$$\mean{s_i}=(+1)a+(-1)(1-a)=2a-1$$

$$\mean{s_i^2}=(+1)^2a+(-1)^2(1-a)=1$$

**Varianza de un paso.** Es el promedio del cuadrado menos el cuadrado del promedio:

$$\mean{s_i^2}-\mean{s_i}^2=1-(2a-1)^2$$

Se desarrolla el cuadrado:

$$1-(4a^2-4a+1)=4a-4a^2=4a(1-a)$$

**Varianza de la posición.** Para variables independientes, la varianza de la suma es la suma de las varianzas. Hay $\tau$ pasos iguales:

$$\sigma^2=\mean{d^2}-\mean d^2=4a(1-a)\tau$$

**Comprobación.** Con $a=0$ o $a=1$ no hay azar y $\sigma^2=0$. Con $a=1/2$ la varianza es máxima y vale $\tau$, la caminata simétrica.

**Error común.** $a(1-a)\tau$ es la varianza del número de pasos a la derecha, $R$. La posición es $d=2R-\tau$, y ese factor 2 multiplica la varianza por 4.
