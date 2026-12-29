---
title: Barrera de potencial clásica y cuántica, partícula de mayor masa
topics: [potenciales-1d]
paper: false
---
# pt
Considere a dinâmica unidimensional de uma partícula de massa $m$, que é lançada com energia $E$ de encontro a uma barreira de potencial de altura $V_0$ e largura $L$, a partir de um ponto à esquerda da barreira, como mostrado na figura abaixo (lado esquerdo). O gráfico (lado direito) mostra a probabilidade de transmissão $T$ da partícula através da barreira em função da razão $E/V_0$ para quatro casos, indicados pela função degrau em linha sólida grossa e pelas curvas em linhas sólida fina, tracejada e pontilhada. Se V corresponde a uma afirmativa verdadeira e F a uma afirmativa falsa, indique a sequência correspondente às afirmativas abaixo:

![Barreira de potencial de altura V₀ e largura L](mq3a-barrera.svg)

![Probabilidade de transmissão em função de E/V₀](mq3a-transmision.svg)

- A probabilidade de transmissão dada pela função degrau corresponde ao caso quântico, enquanto as demais correspondem ao caso clássico.
- Ao contrário de uma partícula clássica, uma partícula quântica tem uma probabilidade não nula de atravessar uma barreira de potencial mesmo quando sua energia é menor do que a altura da barreira.
- Ao contrário de uma partícula clássica, uma partícula quântica tem uma probabilidade não nula de ser refletida por uma barreira de potencial mesmo quando sua energia é maior do que a altura da barreira.
- A probabilidade de transmissão quântica se aproxima do comportamento clássico para partículas de maior massa (considerando a mesma barreira de potencial), ou seja, a probabilidade vai a zero quando $E/V_0<1$ e atinge 1 em um número cada vez maior de pontos quando $E/V_0>1$.

- [x] F, V, V, V
- [ ] F, V, V, F
- [ ] F, V, F, V
- [ ] V, F, F, F
- [ ] V, F, V, F

# es
Considera la dinámica unidimensional de una partícula de masa $m$ que se lanza con energía $E$ contra una barrera de potencial de altura $V_0$ y ancho $L$, desde un punto a la izquierda de la barrera, como muestra la primera figura. El gráfico muestra la probabilidad de transmisión $T$ de la partícula a través de la barrera en función de la razón $E/V_0$ para cuatro casos: la función escalón en línea continua gruesa y las curvas en líneas continua fina, a trazos y punteada. Si V corresponde a una afirmación verdadera y F a una falsa, indica la secuencia que corresponde a las afirmaciones siguientes:

![Barrera de potencial de altura V₀ y ancho L](mq3a-barrera.svg)

![Probabilidad de transmisión en función de E/V₀](mq3a-transmision.svg)

- La probabilidad de transmisión dada por la función escalón corresponde al caso cuántico, mientras que las demás corresponden al caso clásico.
- A diferencia de una partícula clásica, una partícula cuántica tiene una probabilidad no nula de atravesar una barrera de potencial incluso cuando su energía es menor que la altura de la barrera.
- A diferencia de una partícula clásica, una partícula cuántica tiene una probabilidad no nula de ser reflejada por una barrera de potencial incluso cuando su energía es mayor que la altura de la barrera.
- La probabilidad de transmisión cuántica se acerca al comportamiento clásico para partículas de mayor masa (con la misma barrera de potencial), es decir, la probabilidad tiende a cero cuando $E/V_0<1$ y llega a 1 en un número cada vez mayor de puntos cuando $E/V_0>1$.

# pistas
1. Una partícula clásica pasa siempre si $E>V_0$ y no pasa nunca si $E<V_0$. ¿Qué curva del gráfico es así?
2. Mira las otras curvas a los dos lados de $E/V_0=1$: ¿llegan a cero a la izquierda? ¿Valen siempre 1 a la derecha?
3. Dentro de la barrera la onda decae con $\kappa=\sqrt{2m(V_0-E)}/\hbar$. ¿Qué hace la masa con ese decaimiento?

# errores

1. Falla en la cuarta afirmación, que es verdadera. Con más masa, $\kappa$ crece, el efecto túnel se apaga y la curva se acerca al escalón clásico.
2. Falla en la tercera afirmación, que es verdadera. Una partícula cuántica puede reflejarse incluso con $E>V_0$.
3. Tiene las cuatro respuestas al revés. El escalón es el caso clásico: la partícula no pasa con $E<V_0$ y pasa siempre con $E>V_0$.
4. Solo acierta en la tercera. El escalón es el caso clásico, y atravesar la barrera con $E<V_0$ es justo el efecto túnel.

# solución
**Primera: falsa.** El escalón es el caso clásico: no pasa nada si $E<V_0$ y pasa todo si $E>V_0$. Las curvas suaves son los casos cuánticos.

**Segunda: verdadera.** Es el efecto túnel. Con $E<V_0$ la onda decae dentro de la barrera, pero no se anula, y $T>0$.

**Tercera: verdadera.** Con $E>V_0$ las curvas cuánticas bajan de 1 en muchos puntos. Ahí la probabilidad de reflexión $1-T$ no es nula.

**Cuarta: verdadera.** Con $E<V_0$ la transmisión decae más o menos como $e^{-2\kappa L}$, con

$$\kappa=\frac{\sqrt{2m(V_0-E)}}{\hbar}$$

Más masa significa menos túnel. Con $E>V_0$ la transmisión vale 1 cuando $kL=n\pi$, con $k=\sqrt{2m(E-V_0)}/\hbar$. Si $m$ crece, $k$ crece y esos puntos se juntan.

**Comprobación.** En el gráfico, la curva con más oscilaciones a la derecha de $E/V_0=1$ es también la que está más cerca de cero a la izquierda.

**Error común.** Creer que con $E>V_0$ una partícula cuántica pasa siempre. Solo pasa con certeza en las energías de resonancia.

**Un detalle del enunciado.** Las curvas de esta figura se calcularon con la fórmula exacta de la barrera rectangular. En la prueba original el dibujo no la sigue del todo: algunos mínimos son más profundos, y el escalón está un poco a la derecha de $E/V_0=1$. Las conclusiones son las mismas.
