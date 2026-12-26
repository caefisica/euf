---
title: Bolas que cambian de compartimento al azar (promedio y distribución)
topics: [probabilidad]
paper: false
---
# pt
Considere dois compartimentos, $A$ e $B$, contendo ao todo $N$ bolas idênticas. No instante inicial, todas as bolas estão no compartimento $A$. A dinâmica do sistema é definida da seguinte forma: a cada intervalo de tempo, escolhe-se *uma bola ao acaso* entre as $N$ bolas e ela é transferida para o outro compartimento. Seja $n$ o número de bolas no compartimento $A$. Após um número suficientemente grande de passos de tempo, o sistema atinge um regime estacionário. Nesse regime, qual das alternativas a seguir é correta?

- [x] O valor médio de $n$ é $\langle n\rangle=N/2$, e sua distribuição de probabilidades é binomial.
- [ ] O valor médio de $n$ decresce linearmente com o tempo.
- [ ] Todos os valores de $n$ entre $0$ e $N$ são igualmente prováveis.
- [ ] Os estados mais prováveis são $n=0$ e $n=N$.
- [ ] O valor médio de $n$ cresce linearmente com o tempo.

# es
Considera dos compartimentos, $A$ y $B$, que contienen en total $N$ bolas idénticas. En el instante inicial, todas las bolas están en el compartimento $A$. La dinámica del sistema es la siguiente: en cada intervalo de tiempo se elige *una bola al azar* entre las $N$ bolas y se pasa al otro compartimento. Sea $n$ el número de bolas en el compartimento $A$. Después de un número suficientemente grande de pasos, el sistema llega a un régimen estacionario. En ese régimen, ¿cuál de las siguientes alternativas es correcta?

- [x] El valor medio de $n$ es $\langle n\rangle=N/2$, y su distribución de probabilidades es binomial.
- [ ] El valor medio de $n$ decrece linealmente con el tiempo.
- [ ] Todos los valores de $n$ entre $0$ y $N$ son igual de probables.
- [ ] Los estados más probables son $n=0$ y $n=N$.
- [ ] El valor medio de $n$ crece linealmente con el tiempo.

# pistas
1. En un régimen estacionario, ¿los promedios pueden seguir cambiando con el tiempo?
2. Sigue una sola bola. Después de muchos pasos, ¿con qué probabilidad está en $A$?
3. Cuenta de cuántas maneras puede haber $n$ bolas en $A$.

# solución
Después de muchos cambios, cada bola olvidó dónde empezó: está en $A$ o en $B$ con probabilidad $\frac12$. Hay $\binom Nn$ maneras de elegir cuáles $n$ bolas están en $A$, así que

$$P(n)=\binom Nn\frac1{2^N}$$

Es una distribución binomial, con

$$\langle n\rangle=\frac N2,\qquad\sigma^2=\frac N4$$

Las otras alternativas fallan. En el régimen estacionario el promedio ya no crece ni decrece. Los estados $n=0$ y $n=N$ son los menos probables, porque cada uno se logra de una sola manera.

**Comprobación.** $P(n)$ no cambia con la dinámica. En un paso, el número de bolas en $A$ pasa de $n$ a $n+1$ con probabilidad $(N-n)/N$, y de $n+1$ a $n$ con probabilidad $(n+1)/N$. Los dos flujos son iguales:

$$P(n)\,\frac{N-n}N=P(n+1)\,\frac{n+1}N$$

**Error común.** Creer que todos los valores de $n$ son igual de probables. Lo son las $2^N$ configuraciones de las bolas, y hay muchas más con $n$ cerca de $N/2$.

**Un detalle del enunciado.** Cada paso cambia $n$ en 1, así que $n$ es par e impar por turnos. La distribución $P(n)$ describe el promedio sobre muchos pasos, no un paso fijo.
