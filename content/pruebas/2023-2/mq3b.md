---
title: Barrera de potencial clásica y cuántica, partícula de menor masa
topics: [potenciales-1d]
paper: false
---
# pt
Considere a dinâmica unidimensional de uma partícula de massa $m$, que é lançada com energia $E$ de encontro a uma barreira de potencial de altura $V_0$ e largura $L$, a partir de um ponto à esquerda da barreira, como mostrado na figura abaixo (lado esquerdo). O gráfico (lado direito) mostra a probabilidade de transmissão $T$ da partícula através da barreira em função da razão $E/V_0$ para quatro casos, indicados pela função degrau em linha sólida grossa e pelas curvas em linhas sólida fina, tracejada e pontilhada. Se V corresponde a uma afirmativa verdadeira e F a uma afirmativa falsa, indique a sequência correspondente às afirmativas abaixo:

![Barreira de potencial de altura V₀ e largura L](mq3a-barrera.svg)

![Probabilidade de transmissão em função de E/V₀](mq3a-transmision.svg)

- A probabilidade de transmissão dada pela função degrau corresponde ao caso clássico, enquanto as demais correspondem ao caso quântico.
- Ao contrário de uma partícula quântica, uma partícula clássica tem uma probabilidade nula de atravessar uma barreira de potencial se sua energia for menor do que a altura da barreira.
- Ao contrário de uma partícula quântica, uma partícula clássica tem uma probabilidade não nula de ser refletida por uma barreira de potencial se sua energia for maior do que a altura da barreira.
- A probabilidade de transmissão quântica se aproxima do comportamento clássico para partículas de menor massa (considerando a mesma barreira de potencial), ou seja, a probabilidade vai a zero quando $E/V_0<1$ e atinge 1 em um número cada vez maior de pontos quando $E/V_0>1$.

- [x] V, V, F, F
- [ ] V, F, F, F
- [ ] F, F, V, V
- [ ] V, V, V, F
- [ ] V, F, V, F

# es
Considera la dinámica unidimensional de una partícula de masa $m$ que se lanza con energía $E$ contra una barrera de potencial de altura $V_0$ y ancho $L$, desde un punto a la izquierda de la barrera, como muestra la primera figura. El gráfico muestra la probabilidad de transmisión $T$ de la partícula a través de la barrera en función de la razón $E/V_0$ para cuatro casos: la función escalón en línea continua gruesa y las curvas en líneas continua fina, a trazos y punteada. Si V corresponde a una afirmación verdadera y F a una falsa, indica la secuencia que corresponde a las afirmaciones siguientes:

![Barrera de potencial de altura V₀ y ancho L](mq3a-barrera.svg)

![Probabilidad de transmisión en función de E/V₀](mq3a-transmision.svg)

- La probabilidad de transmisión dada por la función escalón corresponde al caso clásico, mientras que las demás corresponden al caso cuántico.
- A diferencia de una partícula cuántica, una partícula clásica tiene una probabilidad nula de atravesar una barrera de potencial si su energía es menor que la altura de la barrera.
- A diferencia de una partícula cuántica, una partícula clásica tiene una probabilidad no nula de ser reflejada por una barrera de potencial si su energía es mayor que la altura de la barrera.
- La probabilidad de transmisión cuántica se acerca al comportamiento clásico para partículas de menor masa (con la misma barrera de potencial), es decir, la probabilidad tiende a cero cuando $E/V_0<1$ y llega a 1 en un número cada vez mayor de puntos cuando $E/V_0>1$.

# pistas
1. Una partícula clásica pasa siempre si $E>V_0$ y no pasa nunca si $E<V_0$. ¿Qué curva del gráfico es así?
2. Mira las otras curvas a los dos lados de $E/V_0=1$: ¿llegan a cero a la izquierda? ¿Valen siempre 1 a la derecha?
3. Dentro de la barrera la onda decae con $\kappa=\sqrt{2m(V_0-E)}/\hbar$. ¿Qué hace la masa con ese decaimiento?

# errores

1. Falla en la segunda afirmación, que es verdadera. Una partícula clásica nunca atraviesa la barrera con $E<V_0$.
2. Tiene las cuatro respuestas al revés. El escalón es el caso clásico, y al comportamiento clásico se llega con más masa, no con menos.
3. Falla en la tercera afirmación, que es falsa. Con $E>V_0$, la partícula clásica pasa siempre, y la que puede reflejarse es la cuántica.
4. Falla en la segunda y en la tercera. La partícula clásica nunca pasa con $E<V_0$ y nunca se refleja con $E>V_0$.

# solución
**Primera: verdadera.** El escalón es el caso clásico: no pasa nada si $E<V_0$ y pasa todo si $E>V_0$. Las curvas suaves son los casos cuánticos.

**Segunda: verdadera.** Una partícula clásica con $E<V_0$ rebota siempre. La cuántica puede atravesar por efecto túnel.

**Tercera: falsa.** Está al revés. Con $E>V_0$ la partícula clásica pasa siempre, y es la cuántica la que puede reflejarse: sus curvas bajan de 1 en muchos puntos.

**Cuarta: falsa.** El límite clásico llega con mayor masa, no con menor. Con $E<V_0$ la transmisión decae más o menos como $e^{-2\kappa L}$, con

$$\kappa=\frac{\sqrt{2m(V_0-E)}}{\hbar}$$

Menos masa significa más túnel. Y con $E>V_0$ los puntos donde $T=1$ cumplen $kL=n\pi$, con $k=\sqrt{2m(E-V_0)}/\hbar$: si $m$ baja, esos puntos se separan.

**Comprobación.** Un electrón atraviesa barreras de un nanómetro. Una pelota nunca atraviesa una pared.

**Error común.** Leer deprisa la tercera afirmación. El enunciado intercambia los papeles de la partícula clásica y la cuántica.

**Un detalle del enunciado.** Las curvas de esta figura se calcularon con la fórmula exacta de la barrera rectangular. En la prueba original el dibujo no la sigue del todo: algunos mínimos son más profundos, y el escalón está un poco a la derecha de $E/V_0=1$. Las conclusiones son las mismas.
