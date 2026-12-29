---
title: Dos espines 1/2 acoplados, con signo positivo
topics: [momento-angular]
paper: false
---
# pt
Considere dois spins 1/2, $\vec S_1$ e $\vec S_2$, cuja interação é descrita por meio do hamiltoniano

$$H=\frac J{\hbar^2}\vec S_1\cdot\vec S_2$$

$$=\frac J{\hbar^2}\left(S_1^xS_2^x+S_1^yS_2^y+S_1^zS_2^z\right),$$

em que $J>0$ tem dimensão de energia. A energia do estado fundamental desse sistema é

- [x] $-3J/4$
- [ ] $0$
- [ ] $-J/4$
- [ ] $J/4$
- [ ] $3J/4$

# es
Considera dos espines 1/2, $\vec S_1$ y $\vec S_2$, cuya interacción se describe con el hamiltoniano

$$H=\frac J{\hbar^2}\vec S_1\cdot\vec S_2$$

$$=\frac J{\hbar^2}\left(S_1^xS_2^x+S_1^yS_2^y+S_1^zS_2^z\right),$$

donde $J>0$ tiene dimensión de energía. La energía del estado fundamental de este sistema es

# pistas
1. Define el espín total $\vec S=\vec S_1+\vec S_2$ y calcula $S^2$.
2. Despeja $\vec S_1\cdot\vec S_2$ en función de $S^2$, $S_1^2$ y $S_2^2$.
3. Dos espines 1/2 dan $S=0$ o $S=1$. Calcula la energía de cada caso y compara, con cuidado con el signo de $H$.

# errores

1. Ningún estado tiene energía cero. Los únicos niveles son $-3J/4$ y $J/4$.
2. Trata los espines como vectores clásicos opuestos de módulo $\hbar/2$. El singlete cuántico baja más, porque las tres componentes aportan.
3. Es la energía del triplete, que con $J>0$ es el nivel más alto.
4. Tiene el signo cambiado. En el singlete, $\vec S_1\cdot\vec S_2=-\frac34\hbar^2$, y con $J>0$ la energía es negativa.

# solución
Escribimos el producto con el espín total, $\vec S=\vec S_1+\vec S_2$, porque sus autovalores son conocidos. Al elevar al cuadrado,

$$S^2=S_1^2+S_2^2+2\,\vec S_1\cdot\vec S_2$$

Despejamos el producto:

$$\vec S_1\cdot\vec S_2=\frac12\left(S^2-S_1^2-S_2^2\right)$$

Los autovalores son $S(S+1)\hbar^2$ para $S^2$ y $\frac34\hbar^2$ para cada espín:

$$\vec S_1\cdot\vec S_2\to\frac{\hbar^2}2\left[S(S+1)-\frac32\right]$$

Dos espines $\frac12$ suman $S=0$, el singlete, o $S=1$, el triplete. El corchete vale $0-\frac32=-\frac32$ en el singlete y $2-\frac32=\frac12$ en el triplete. Así, el producto es $-\frac34\hbar^2$ en el primero y $+\frac14\hbar^2$ en el segundo. Las energías son

$$S=0:\quad E=-\frac{3J}4$$

$$S=1:\quad E=+\frac J4$$

Con $J>0$, el estado fundamental es el singlete, con energía $-3J/4$.

**Comprobación.** La traza de $H$ es nula, porque cada $S_i^\alpha$ tiene traza nula. La suma de los cuatro niveles lo cumple: $3\left(\frac J4\right)-\frac{3J}4=0$.

**Error común.** Responder $-J/4$ es tratar los espines como vectores clásicos opuestos de módulo $\hbar/2$. El singlete cuántico baja más, porque gana energía en las tres componentes.
