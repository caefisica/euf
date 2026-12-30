---
title: Afirmaciones sobre potenciales en una dimensión, túnel en una barrera
topics: [potenciales-1d]
paper: false
---
# pt
Considere as seguintes afirmações sobre potenciais unidimensionais $V(x)$ e assinale abaixo a alternativa correta.

I. Potenciais confinantes, i.e., $V(|x|\to\infty)\to\infty$, sempre apresentam algum estado ligado com autovalor de energia negativo.
II. Uma partícula incidindo em uma barreira de potencial com energia menor do que a altura da barreira sempre tem probabilidade de tunelá-la, desde que essa altura não seja infinita e a largura seja finita.
III. Espectro de energia contínuo ocorre apenas se o potencial não crescer indefinidamente em pelo menos um dos sentidos de $x$, por exemplo, $V(x\to\infty)\to$ constante.

- [x] Apenas as afirmações II e III estão corretas.
- [ ] Apenas a afirmação I está correta.
- [ ] Apenas a afirmação II está correta.
- [ ] Apenas a afirmação III está correta.
- [ ] Apenas as afirmações I e III estão corretas.

# es
Considera las siguientes afirmaciones sobre potenciales unidimensionales $V(x)$ y marca la alternativa correcta.

I. Los potenciales confinantes, es decir, $V(|x|\to\infty)\to\infty$, siempre tienen algún estado ligado con autovalor de energía negativo.
II. Una partícula que incide en una barrera de potencial con energía menor que la altura de la barrera siempre tiene probabilidad de atravesarla por efecto túnel, si esa altura no es infinita y el ancho es finito.
III. El espectro de energía continuo aparece solo si el potencial no crece indefinidamente en al menos uno de los sentidos de $x$, por ejemplo, $V(x\to\infty)\to$ constante.

- [x] Solo las afirmaciones II y III son correctas.
- [ ] Solo la afirmación I es correcta.
- [ ] Solo la afirmación II es correcta.
- [ ] Solo la afirmación III es correcta.
- [ ] Solo las afirmaciones I y III son correctas.

# pistas
1. Para la primera, prueba con el potencial confinante más conocido: el oscilador armónico. ¿Qué signo tienen sus energías?
2. Para la segunda, piensa en la función de onda dentro de la barrera. ¿Llega a ser exactamente cero al otro lado?
3. Para la tercera, piensa si la partícula puede escapar hacia el infinito.

# errores

1. La I es falsa: el oscilador armónico es confinante y todas sus energías son positivas. Además, la II y la III son correctas.
2. Falta la III. Si el potencial crece sin límite hacia los dos lados, todos los estados son ligados y el espectro es discreto.
3. Falta la II. Dentro de una barrera finita la función de onda decae, pero no llega a cero, y una parte sale al otro lado.
4. La I es falsa: el oscilador armónico es confinante y todas sus energías son positivas. Y falta la II, el efecto túnel.

# solución
Se revisa cada afirmación por separado.

**I es falsa.** Basta un contraejemplo. El oscilador armónico, $V=\frac12m\omega^2x^2$, es confinante y todas sus energías, $\hbar\omega(n+\frac12)$, son positivas. Un estado es ligado cuando la partícula no puede escapar, y el signo de su energía depende de dónde se pone el cero del potencial.

**II es verdadera.** Dentro de una barrera de altura $V_0>E$, la ecuación de Schrödinger es

$$\frac{\dd^2\psi}{\dd x^2}=\kappa^2\psi,\qquad\kappa=\frac{\sqrt{2m(V_0-E)}}{\hbar}$$

Sus soluciones son $e^{-\kappa x}$ y $e^{\kappa x}$. La función de onda decae, pero no llega a cero si $\kappa$ es finito. Si además el ancho $L$ es finito, al otro lado queda una amplitud distinta de cero. Para una barrera ancha, la probabilidad de atravesarla va con el cuadrado de $e^{-\kappa L}$:

$$T\sim e^{-2\kappa L}$$

**III es verdadera.** Si el potencial crece sin límite en los dos sentidos, una partícula de cualquier energía $E$ queda encerrada entre dos puntos de retorno, y la función de onda debe tender a cero a los dos lados. Solo algunas energías lo permiten, y el espectro es discreto. Para tener un espectro continuo, la partícula debe poder llegar al infinito al menos por un lado, y eso pide que el potencial no crezca sin límite allí.

Solo II y III son correctas.

**Comprobación.** En la fórmula de $T$, si $V_0\to\infty$ o $L\to\infty$, $T\to0$. Son justo los dos casos que excluye el enunciado.

**Error común.** Creer que "ligado" quiere decir energía negativa. Eso vale cuando el potencial tiende a cero en el infinito, como en el átomo de hidrógeno.
