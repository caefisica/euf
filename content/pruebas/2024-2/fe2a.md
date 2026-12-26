---
title: Átomos de hidrógeno excitados en una estrella
topics: [ensembles]
paper: true
---
# pt
Uma estrela composta essencialmente de hidrogênio está a uma temperatura $T$. Os níveis de energia do átomo de hidrogênio são dados por:

$$E_n=-\frac{\alpha}{n^2},\quad(n=1,2,3,\ldots).$$

A degenerescência do nível $n$ é $g_n=2n^2$. A razão entre o número de átomos no segundo estado excitado ($n=3$) e aqueles no estado fundamental ($n=1$) é

- [x] $9e^{-\frac{8\alpha}{9\kB T}}$.
- [ ] $3e^{-\frac{4\alpha}{5\kB T}}$.
- [ ] $6e^{-\frac{2\alpha}{9\kB T}}$.
- [ ] $4e^{-\frac{\alpha}{2\kB T}}$.
- [ ] $2e^{-\frac{8\alpha}{3\kB T}}$.

# es
Una estrella compuesta esencialmente de hidrógeno está a una temperatura $T$. Los niveles de energía del átomo de hidrógeno son:

$$E_n=-\frac{\alpha}{n^2},\quad(n=1,2,3,\ldots).$$

La degeneración del nivel $n$ es $g_n=2n^2$. La razón entre el número de átomos en el segundo estado excitado ($n=3$) y el número de átomos en el estado fundamental ($n=1$) es

# pistas
1. La población de un nivel es proporcional a su degeneración por el factor de Boltzmann, $g_n\ee^{-E_n/\kB T}$.
2. En la razón entre dos niveles, la función de partición se cancela.
3. Cuida el signo de la diferencia de energías: el nivel excitado está más arriba.

# solución
La población del nivel $n$ es proporcional a $g_n\ee^{-E_n/\kB T}$. La razón es

$$\frac{N_3}{N_1}=\frac{g_3}{g_1}\,\ee^{-(E_3-E_1)/\kB T}$$

Las degeneraciones dan

$$\frac{g_3}{g_1}=\frac{18}{2}=9$$

y las energías

$$E_3-E_1=\alpha\left(1-\frac1{9}\right)=\frac{8\alpha}{9}$$

Entonces

$$\frac{N_3}{N_1}=9\,\ee^{-8\alpha/(9\kB T)}$$

**Comprobación.** Si $T\to\infty$, la razón tiende a 9, el cociente de las degeneraciones. Con $\alpha=13{,}6\ \mathrm{eV}$ y $T=6000\ \mathrm K$, $\kB T\approx0{,}52\ \mathrm{eV}$ y la razón es del orden de $10^{-9}$: casi todos los átomos están en el fundamental.

**Error común.** Olvidar la degeneración y quedarse solo con la exponencial. El factor de Boltzmann vale para cada estado, y el nivel $n=3$ tiene 9 veces más estados que el fundamental.
