---
title: Afirmaciones sobre potenciales en una dimensión, reflexión en una barrera
topics: [potenciales-1d]
paper: false
---
# pt
Considere as seguintes afirmações sobre potenciais unidimensionais $V(x)$ e assinale abaixo a alternativa correta.

I. Potenciais confinantes, i.e., $V(|x|\to\infty)\to\infty$, nem sempre apresentam algum estado ligado com autovalor de energia negativo.
II. Uma partícula incidindo em uma barreira de potencial com energia maior do que a altura da barreira sempre tem probabilidade de ser refletida.
III. Espectro de energia contínuo ocorre apenas se o potencial não crescer indefinidamente em pelo menos um dos sentidos de $x$, por exemplo, $V(x\to\infty)\to$ constante.

- [x] Apenas as afirmações I e III estão corretas.
- [ ] Apenas a afirmação I está correta.
- [ ] Apenas a afirmação II está correta.
- [ ] Apenas a afirmação III está correta.
- [ ] Apenas as afirmações II e III estão corretas.

# es
Considera las siguientes afirmaciones sobre potenciales unidimensionales $V(x)$ y marca la alternativa correcta.

I. Los potenciales confinantes, es decir, $V(|x|\to\infty)\to\infty$, no siempre tienen algún estado ligado con autovalor de energía negativo.
II. Una partícula que incide en una barrera de potencial con energía mayor que la altura de la barrera siempre tiene probabilidad de ser reflejada.
III. El espectro de energía continuo aparece solo si el potencial no crece indefinidamente en al menos uno de los sentidos de $x$, por ejemplo, $V(x\to\infty)\to$ constante.

- [x] Solo las afirmaciones I y III son correctas.
- [ ] Solo la afirmación I es correcta.
- [ ] Solo la afirmación II es correcta.
- [ ] Solo la afirmación III es correcta.
- [ ] Solo las afirmaciones II y III son correctas.

# pistas
1. Para la primera, prueba con el potencial confinante más conocido: el oscilador armónico. ¿Qué signo tienen sus energías?
2. Para la segunda, piensa en las ondas que rebotan en los dos bordes de una barrera rectangular. ¿Pueden cancelarse?
3. Para la tercera, piensa si la partícula puede escapar hacia el infinito.

# errores

1. Falta la III. Si el potencial crece sin límite hacia los dos lados, todos los estados son ligados y el espectro es discreto.
2. La II es falsa: cuando $\sen(k_2L)=0$ la barrera deja pasar todo y no hay reflexión. Además, la I y la III son correctas.
3. Falta la I. El oscilador armónico es confinante y todas sus energías son positivas.
4. La II es falsa: cuando $\sen(k_2L)=0$ la barrera deja pasar todo y no hay reflexión. Y falta la I, como muestra el oscilador armónico.

# solución
Se revisa cada afirmación por separado.

**I es verdadera.** Basta un ejemplo. El oscilador armónico, $V=\frac12m\omega^2x^2$, es confinante y todas sus energías, $\hbar\omega(n+\frac12)$, son positivas. Un potencial confinante siempre tiene estados ligados, pero el signo de su energía depende de dónde se pone el cero del potencial.

**II es falsa.** Normalmente hay algo de reflexión, pero no siempre. En una barrera rectangular de altura $V_0$ y ancho $L$, con $E>V_0$, la probabilidad de transmisión es

$$T=\left[1+\frac{V_0^2\sen^2(k_2L)}{4E(E-V_0)}\right]^{-1}$$

con $k_2=\sqrt{2m(E-V_0)}/\hbar$, el número de onda sobre la barrera. Si $k_2L=n\pi$, el seno se anula y $T=1$. La probabilidad de reflexión es $1-T=0$: a esas energías la partícula nunca se refleja.

**III es verdadera.** Si el potencial crece sin límite en los dos sentidos, una partícula de cualquier energía $E$ queda encerrada entre dos puntos de retorno, y la función de onda debe tender a cero a los dos lados. Solo algunas energías lo permiten, y el espectro es discreto. Para tener un espectro continuo, la partícula debe poder llegar al infinito al menos por un lado, y eso pide que el potencial no crezca sin límite allí.

Solo I y III son correctas.

**Comprobación.** Para $k_2L=n\pi$, el ancho es un número entero de medias longitudes de onda. Las ondas reflejadas en los dos bordes se cancelan, como en una capa antirreflectante.

**Error común.** Creer que "ligado" quiere decir energía negativa. Eso vale cuando el potencial tiende a cero en el infinito, como en el átomo de hidrógeno.
