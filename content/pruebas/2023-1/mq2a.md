---
title: Densidad de probabilidad en el pozo infinito
topics: [potenciales-1d, evolucion]
paper: false
---
# pt
Considere uma partícula num poço de potencial quadrado infinito unidimensional, denotando-se por $E_n$ os seus possíveis autovalores de energia e por $\psi_n$ as correspondentes autofunções. Analise as três afirmações abaixo sobre esse sistema e escolha a alternativa correta.

I. Se o sistema é descrito pela função de onda $\psi_1$ no instante $t=0$, então a *densidade de probabilidade* de encontrar a partícula em uma determinada posição não varia no tempo.
II. Se o sistema é descrito pela função de onda $\frac{1}{\sqrt2}(\psi_1+\psi_2)$ no instante $t=0$, então a *densidade de probabilidade* de encontrar a partícula em uma determinada posição varia no tempo.
III. A *densidade de probabilidade* de encontrar a partícula em uma determinada posição varia mais rapidamente no tempo se a função de onda em $t=0$ for $\frac{1}{\sqrt2}(\psi_2+\psi_3)$ do que se ela for $\frac{1}{\sqrt2}(\psi_1-\psi_4)$.

- [x] Apenas as afirmações I e II estão corretas
- [ ] Apenas a afirmação I está correta
- [ ] Apenas a afirmação II está correta
- [ ] Apenas a afirmação III está correta
- [ ] Apenas as afirmações II e III estão corretas

# es
Considera una partícula en un pozo de potencial cuadrado infinito de una dimensión. Llamamos $E_n$ a sus posibles autovalores de energía y $\psi_n$ a las autofunciones correspondientes. Analiza las tres afirmaciones de abajo sobre ese sistema y elige la alternativa correcta.

I. Si el sistema se describe por la función de onda $\psi_1$ en el instante $t=0$, entonces la *densidad de probabilidad* de encontrar la partícula en una posición determinada no varía en el tiempo.
II. Si el sistema se describe por la función de onda $\frac{1}{\sqrt2}(\psi_1+\psi_2)$ en el instante $t=0$, entonces la *densidad de probabilidad* de encontrar la partícula en una posición determinada varía en el tiempo.
III. La *densidad de probabilidad* de encontrar la partícula en una posición determinada varía más rápido en el tiempo si la función de onda en $t=0$ es $\frac{1}{\sqrt2}(\psi_2+\psi_3)$ que si es $\frac{1}{\sqrt2}(\psi_1-\psi_4)$.

- [x] Solo las afirmaciones I y II son correctas
- [ ] Solo la afirmación I es correcta
- [ ] Solo la afirmación II es correcta
- [ ] Solo la afirmación III es correcta
- [ ] Solo las afirmaciones II y III son correctas

# pistas
1. Cada autofunción gana con el tiempo una fase $e^{-iE_nt/\hbar}$. ¿Cuándo desaparece esa fase en $|\psi|^2$?
2. Con dos niveles aparece un término cruzado que oscila con frecuencia $(E_n-E_m)/\hbar$.
3. En el pozo infinito $E_n=n^2E_1$. Compara las diferencias de energía de la tercera afirmación.

# errores

1. Falta la II. Dos energías distintas dan una fase relativa que cambia con el tiempo, y la densidad oscila.
2. Falta la I. Un estado estacionario solo cambia de fase global, y la densidad no la nota.
3. La III es falsa. La rapidez depende de la diferencia de energías: $5E_1$ entre los niveles 2 y 3, y $15E_1$ entre el 1 y el 4.
4. La III es falsa, porque $5E_1$ es menor que $15E_1$. Además, falta la I.

# solución
**I es verdadera.** $\psi_1$ solo gana una fase global, $e^{-iE_1t/\hbar}$, que desaparece en $|\psi|^2$. Es un estado estacionario.

**II es verdadera.** Con dos niveles, cada término gana su propia fase:

$$\psi=\frac{1}{\sqrt2}\left(\psi_1e^{-iE_1t/\hbar}+\psi_2e^{-iE_2t/\hbar}\right)$$

Al calcular $\psi^*\psi$, las fases se cancelan en $\psi_1^2$ y $\psi_2^2$. En los dos productos cruzados queda la diferencia de fases, y como $\psi_1$ y $\psi_2$ son reales, suman $e^{i\omega_{21}t}+e^{-i\omega_{21}t}=2\cos\omega_{21}t$:

$$|\psi|^2=\frac12\left(\psi_1^2+\psi_2^2\right)+\psi_1\psi_2\cos\omega_{21}t$$

con $\omega_{21}=(E_2-E_1)/\hbar$. La densidad oscila.

**III es falsa.** Con $E_n=n^2E_1$, las frecuencias son

$$\omega_{32}=\frac{(9-4)E_1}{\hbar}=\frac{5E_1}{\hbar}$$

$$\omega_{41}=\frac{(16-1)E_1}{\hbar}=\frac{15E_1}{\hbar}$$

La mezcla de $\psi_1$ y $\psi_4$ oscila 3 veces más rápido, no más lento.

**Comprobación.** El signo menos de $\psi_1-\psi_4$ solo cambia el signo del término cruzado. No cambia la frecuencia, así que no afecta la comparación.

**Error común.** Mirar solo que los niveles 2 y 3 son más altos que el 1. Lo que cuenta es la diferencia entre las dos energías.
