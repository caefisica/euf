---
title: Átomos de hidrógeno excitados en una estrella
topics: [ensembles]
paper: true
---
# pt
Uma estrela composta essencialmente de hidrogênio está a uma temperatura $T$. Os níveis de energia do átomo de hidrogênio são dados por:

$$E_n=-\frac{\alpha}{n^2},\quad(n=1,2,3,\ldots).$$

A degenerescência do nível $n$ é $g_n=2n^2$. A razão entre o número de átomos no primeiro estado excitado ($n=2$) e aqueles no estado fundamental ($n=1$) é

- [x] $4e^{-\frac{3\alpha}{4\kB T}}$.
- [ ] $8e^{-\frac{2\alpha}{5\kB T}}$.
- [ ] $3e^{-\frac{2\alpha}{3\kB T}}$.
- [ ] $2e^{-\frac{5\alpha}{6\kB T}}$.
- [ ] $e^{-\frac{\alpha}{\kB T}}$.

# es
Una estrella compuesta esencialmente de hidrógeno está a una temperatura $T$. Los niveles de energía del átomo de hidrógeno son:

$$E_n=-\frac{\alpha}{n^2},\quad(n=1,2,3,\ldots).$$

La degeneración del nivel $n$ es $g_n=2n^2$. La razón entre el número de átomos en el primer estado excitado ($n=2$) y el número de átomos en el estado fundamental ($n=1$) es

# pistas
1. La población de un nivel es proporcional a su degeneración por el factor de Boltzmann, $g_n\ee^{-E_n/\kB T}$.
2. En la razón entre dos niveles, la función de partición se cancela.
3. Cuida el signo de la diferencia de energías: el nivel excitado está más arriba.

# errores

1. Usa $g_2=8$ sin dividir entre $g_1=2$. La diferencia de energía tampoco es $\frac25\alpha$, sino $\frac34\alpha$.
2. La razón de degeneraciones es $8/2=4$, no 3. La diferencia de energía es $\alpha-\frac\alpha4=\frac34\alpha$, no $\frac23\alpha$.
3. Usa $n=2$ como razón de degeneraciones, cuando $g_2/g_1=n^2=4$. La diferencia de energía tampoco es $\frac56\alpha$, sino $\frac34\alpha$.
4. Olvida la degeneración, y usa $\alpha$, la energía que hace falta para arrancar el electrón, en lugar de $\frac34\alpha$.

# solución
En equilibrio a temperatura $T$, los átomos se reparten entre sus estados según la distribución de Boltzmann: un estado de energía $E$ tiene probabilidad $\ee^{-E/\kB T}/Z$.

**Población de un nivel.** El nivel $n$ reúne $g_n$ estados con la misma energía, y sus probabilidades se suman. Con $N$ átomos en total,

$$N_n=N\,\frac{g_n\,\ee^{-E_n/\kB T}}{Z}$$

**Razón.** El total $N$ y la función de partición $Z$ se cancelan. Las exponenciales se juntan en una:

$$\frac{N_2}{N_1}=\frac{g_2}{g_1}\,\ee^{-(E_2-E_1)/\kB T}$$

**Degeneraciones.** Con $g_n=2n^2$,

$$\frac{g_2}{g_1}=\frac{2\cdot2^2}{2\cdot1^2}=\frac{8}{2}=4$$

**Diferencia de energías.** Con $E_n=-\alpha/n^2$,

$$E_2-E_1=-\frac\alpha4-(-\alpha)=\alpha\left(1-\frac1{4}\right)=\frac{3\alpha}{4}$$

**Resultado.**

$$\frac{N_2}{N_1}=4\,\ee^{-3\alpha/(4\kB T)}$$

**Comprobación.** Si $T\to\infty$, la razón tiende a 4, el cociente de las degeneraciones. Con $\alpha=13{,}6\ \mathrm{eV}$ y $T=6000\ \mathrm K$, $\kB T\approx0{,}52\ \mathrm{eV}$ y la razón es del orden de $10^{-8}$: casi todos los átomos están en el fundamental.

**Error común.** Usar $g_2=8$ sin dividir entre $g_1=2$. El fundamental también está degenerado.
