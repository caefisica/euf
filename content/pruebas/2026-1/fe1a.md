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

# errores
1. Eso describe el comienzo, cuando las bolas salen de $A$. En el régimen estacionario el promedio ya no cambia.
2. Confunde las configuraciones con los valores de $n$. Las $2^N$ configuraciones son igual de probables, pero hay muchas más con $n$ cerca de $N/2$.
3. Son los menos probables: cada uno se logra de una sola manera, con todas las bolas del mismo lado.
4. El promedio empieza en su valor máximo, $N$, y baja hasta $N/2$. En el régimen estacionario ya no cambia.

# solución
Se sigue primero a una sola bola y después se cuentan todas.

**Una bola.** Sea $q$ la probabilidad de que cierta bola esté en $A$. En cada paso la eligen con probabilidad $1/N$, y entonces cambia de lado. Después del paso,

$$q'=q\left(1-\frac1N\right)+(1-q)\frac1N$$

Se resta $\frac12$ de los dos lados:

$$q'-\frac12=\left(1-\frac2N\right)\left(q-\frac12\right)$$

La diferencia con $\frac12$ se multiplica en cada paso por $1-2/N$, que es menor que 1 en valor absoluto si $N>1$. Después de muchos pasos la bola está en $A$ o en $B$ con probabilidad $\frac12$, sin importar dónde empezó.

**Todas las bolas.** En el régimen estacionario, las $2^N$ maneras de repartir las bolas son igual de probables. En $\binom Nn$ de ellas hay $n$ bolas en $A$, porque ese es el número de maneras de elegir cuáles son. Entonces

$$P(n)=\binom Nn\frac1{2^N}$$

Es la distribución binomial de $N$ intentos con probabilidad $p=\frac12$. Su promedio es $Np$ y su varianza es $Np(1-p)$:

$$\langle n\rangle=\frac N2,\qquad\sigma^2=\frac N4$$

**Las otras alternativas fallan.** En el régimen estacionario el promedio ya no crece ni decrece. Los estados $n=0$ y $n=N$ son los menos probables, porque cada uno se logra de una sola manera.

**Comprobación.** $P(n)$ no cambia con la dinámica. En un paso, el número de bolas en $A$ pasa de $n$ a $n+1$ con probabilidad $(N-n)/N$, y de $n+1$ a $n$ con probabilidad $(n+1)/N$. Los dos flujos son iguales:

$$P(n)\,\frac{N-n}N=P(n+1)\,\frac{n+1}N$$

**Error común.** Creer que todos los valores de $n$ son igual de probables. Lo son las $2^N$ configuraciones de las bolas, y hay muchas más con $n$ cerca de $N/2$.

**Un detalle del enunciado.** Cada paso cambia $n$ en 1, así que $n$ es par e impar por turnos. La distribución $P(n)$ describe el promedio sobre muchos pasos, no un paso fijo.
