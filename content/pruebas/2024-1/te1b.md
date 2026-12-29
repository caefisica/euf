---
title: Temperatura a lo largo de una barra entre dos gases
topics: [procesos]
paper: false
---
# pt
Sabe-se que a transferência de energia entre as partes adjacentes de um corpo, em consequência da diferença entre suas temperaturas, ocorre da parte mais quente para a mais fria. Considere então uma barra cilíndrica e homogênea disposta entre dois reservatórios térmicos, cada um deles contendo um mol de gás ideal. O primeiro sustenta uma pressão $p_1=p_0$ e possui volume $V_1=V_0$, enquanto o outro sustenta uma pressão $p_2=4p_0$ e possui volume $V_2=2V_0$, conforme a figura abaixo:

![Uma barra de comprimento L e seção A liga dois recipientes com gás. O da esquerda tem pressão p2 e volume V2; o da direita, p1 e V1. A posição x é medida a partir do recipiente da esquerda.](te1b-barra.svg)

No estado estacionário, sabe-se que, nesse caso, a taxa de transferência de calor, $dQ/dt$, não deve depender de $x$, a variável de posição indicada na figura. Portanto, a temperatura deve depender linearmente de $x$, segundo uma expressão dada por:

- [x] $\dfrac{p_0V_0}{R}\left(-\dfrac{7}{L}x+8\right)$
- [ ] $\dfrac{p_0V_0}{R}\left(-\dfrac{5}{L}x+6\right)$
- [ ] $\dfrac{p_0V_0}{R}\left(x+1\right)$
- [ ] $\dfrac{p_0V_0}{R}x$
- [ ] $\dfrac{p_0V_0}{R}\left(-\dfrac{7}{L}x+7\right)$

# es
Se sabe que la transferencia de energía entre partes vecinas de un cuerpo, debida a la diferencia entre sus temperaturas, ocurre de la parte más caliente a la más fría. Considera entonces una barra cilíndrica y homogénea colocada entre dos reservorios térmicos, cada uno con un mol de gas ideal. El primero mantiene una presión $p_1=p_0$ y tiene volumen $V_1=V_0$, mientras que el otro mantiene una presión $p_2=4p_0$ y tiene volumen $V_2=2V_0$, como muestra la figura:

![Una barra de longitud L y sección A une dos recipientes con gas. El de la izquierda tiene presión p2 y volumen V2; el de la derecha, p1 y V1. La posición x se mide desde el recipiente de la izquierda.](te1b-barra.svg)

En el estado estacionario se sabe que, en este caso, la tasa de transferencia de calor, $dQ/dt$, no debe depender de $x$, la variable de posición indicada en la figura. Por lo tanto, la temperatura debe depender linealmente de $x$, según una expresión dada por:

# pistas
1. La ecuación de estado del gas ideal te da la temperatura de cada reservorio.
2. Una recta queda fijada por dos puntos. ¿Cuánto vale $T$ en $x=0$ y en $x=L$?
3. Mira en la figura desde qué reservorio se mide $x$.

# errores

1. Suma los factores de la presión y del volumen, $4+2=6$, en vez de multiplicarlos. La temperatura en $x=0$ es $p_2V_2/R=8\,p_0V_0/R$.
2. Crece con $x$, pero el reservorio más caliente está en $x=0$. Además, suma una longitud y un número, porque falta dividir $x$ entre $L$.
3. Da temperatura cero en $x=0$, donde está el reservorio más caliente. Tampoco divide $x$ entre $L$.
4. Pone en $x=0$ la diferencia de temperaturas, $7\,p_0V_0/R$, en vez de la temperatura. En $x=L$ daría cero.

# solución
Primero se hallan las temperaturas de los extremos con la ecuación del gas ideal. Después, la ley de Fourier dice cómo varía la temperatura entre ellos.

**Extremos.** De $pV=nRT$ con $n=1$ sale $T=pV/R$. Cada extremo de la barra tiene la temperatura del gas que toca:

- en $x=0$, a la izquierda: $T_2=\dfrac{(4p_0)(2V_0)}{R}=8\,\dfrac{p_0V_0}{R}$;
- en $x=L$, a la derecha: $T_1=\dfrac{p_0V_0}{R}$.

**Forma de $T(x)$.** Por la ley de Fourier, el calor que cruza la sección $A$ por segundo es

$$\frac{\dd Q}{\dd t}=-\kappa A\frac{\dd T}{\dd x}$$

La conductividad $\kappa$ y el área $A$ son iguales en toda la barra. Si $\dd Q/\dd t$ no depende de $x$, entonces $\dd T/\dd x$ tampoco, y $T(x)$ es una recta:

$$T(x)=a+bx$$

**Constantes.** En $x=0$ la recta vale $T_2$, así que $a=T_2$. En $x=L$ vale $T_1$:

$$T_2+bL=T_1\quad\Rightarrow\quad b=\frac{T_1-T_2}{L}$$

La diferencia es $T_1-T_2=(1-8)\,p_0V_0/R$, y entonces

$$b=-\frac7L\,\frac{p_0V_0}{R}$$

**Resultado.** Con $p_0V_0/R$ como factor común,

$$T(x)=\frac{p_0V_0}{R}\left(-\frac{7}{L}x+8\right)$$

**Comprobación.** En $x=L$ el paréntesis vale $-7+8=1$, que es $T_1$. La pendiente es negativa: el calor fluye hacia la derecha, del reservorio caliente al frío.

**Error común.** Confundir la diferencia de temperaturas, $7\,p_0V_0/R$, con el valor en $x=0$. Con ese término la barra llegaría a $T=0$ en $x=L$.
