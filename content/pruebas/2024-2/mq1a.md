---
title: Estados ligados y libres en un pozo finito
topics: [potenciales-1d]
paper: false
---
# pt
Uma partícula quântica está submetida a um poço de potencial unidimensional $V(x)$ de largura $L$ e profundidade $-V$, representado na figura. O poço é suficientemente profundo para que existam estados ligados. Se $E$ representa um possível auto-valor da energia da partícula, determine se cada afirmativa abaixo é verdadeira (V) ou falsa (F) e indique a alternativa que contém a sequência correta.

![Potencial V(x): zero para |x| maior que L/2 e igual a -V entre -L/2 e L/2.](mq1a-pozo.svg)

( ) $E>0$ pertence à parte discreta do espectro de energias e $E<0$ à parte contínua.

( ) Se $E<0$, a função de onda da partícula só pode ser nula para valores discretos de $x$ na região $|x|<L/2$, mas decai exponencialmente a zero com a distância às bordas do poço na região $|x|>L/2$.

( ) Se $E<0$, a função de onda da partícula é estritamente confinada à região $|x|<L/2$, isto é, ela é zero nas bordas e fora do poço.

( ) Se $E>0$, a função de onda da partícula é estendida ao longo de todo o eixo $x$.

- [x] F, V, F, V.
- [ ] F, V, F, F.
- [ ] V, F, V, F.
- [ ] V, F, V, V.
- [ ] V, F, F, V.

# es
Una partícula cuántica está sometida a un pozo de potencial unidimensional $V(x)$ de ancho $L$ y profundidad $-V$, representado en la figura. El pozo es lo bastante profundo para que existan estados ligados. Si $E$ representa un posible autovalor de la energía de la partícula, determina si cada afirmación es verdadera (V) o falsa (F) e indica la alternativa que contiene la secuencia correcta.

![Potencial V(x): cero para |x| mayor que L/2 e igual a -V entre -L/2 y L/2.](mq1a-pozo.svg)

( ) $E>0$ pertenece a la parte discreta del espectro de energías y $E<0$ a la parte continua.

( ) Si $E<0$, la función de onda de la partícula solo puede ser nula para valores discretos de $x$ en la región $|x|<L/2$, pero decae exponencialmente a cero con la distancia a los bordes del pozo en la región $|x|>L/2$.

( ) Si $E<0$, la función de onda de la partícula está estrictamente confinada a la región $|x|<L/2$, es decir, es cero en los bordes y fuera del pozo.

( ) Si $E>0$, la función de onda de la partícula se extiende a lo largo de todo el eje $x$.

# pistas
1. El potencial vale cero lejos del pozo. Compara $E$ con ese valor para saber si la partícula puede escapar.
2. Fuera del pozo, $\psi''=-\dfrac{2mE}{\hbar^2}\psi$. ¿Qué forma tiene la solución con cada signo de $E$?
3. ¿En qué se diferencia un pozo de paredes finitas de uno de paredes infinitas?

# errores

1. Falla en la cuarta. Con $E>0$ la función de onda oscila también fuera del pozo y se extiende por todo el eje.
2. Tiene las cuatro respuestas al revés. Los estados ligados, con $E<0$, son los discretos.
3. Falla en las tres primeras. La tercera pide $\psi=0$ en los bordes, que solo vale para un pozo infinito.
4. Falla en las dos primeras. Los estados ligados, con $E<0$, son los discretos, y fuera del pozo decaen de forma exponencial.

# solución
Fuera del pozo $V(x)=0$ y la ecuación de Schrödinger es

$$\psi''=-\frac{2mE}{\hbar^2}\,\psi$$

Si $E<0$, la solución es una exponencial, con $\kappa=\sqrt{-2mE}/\hbar$. Si $E>0$, es una onda, con $k=\sqrt{2mE}/\hbar$.

1. **Falsa.** Está al revés: los estados ligados, con $E<0$, tienen energías discretas, y con $E>0$ se permite cualquier energía.
2. **Verdadera.** Dentro, la solución es un seno o un coseno, que solo se anula en puntos aislados. Fuera decae como $\ee^{-\kappa|x|}$.
3. **Falsa.** Eso pasa en el pozo infinito. Aquí la pared es finita y la función de onda penetra en la región prohibida.
4. **Verdadera.** Fuera del pozo la solución es una onda con número de onda real, que no decae.

La secuencia es **F, V, F, V**.

**Comprobación.** Si las paredes se hacen infinitas, $\kappa\to\infty$ y la función de onda se anula en los bordes. Con paredes finitas, $\kappa$ es finito y queda una cola fuera del pozo.

**Error común.** Aplicar al pozo finito la condición $\psi=0$ en los bordes, que solo vale para el pozo infinito.
