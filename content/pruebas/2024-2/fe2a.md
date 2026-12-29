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

# errores

1. Usa $n=3$ como razón de degeneraciones, cuando $g_3/g_1=n^2=9$. La diferencia de energía tampoco es $\frac45\alpha$, sino $\frac89\alpha$.
2. La razón de degeneraciones es $18/2=9$, no 6. El exponente $\frac29\alpha$ tampoco es la diferencia entre los niveles 1 y 3.
3. El 4 es la razón de degeneraciones del nivel $n=2$, el primer estado excitado. Aquí se pide el segundo, $n=3$.
4. Pide una energía de $\frac83\alpha$, mayor que la que hace falta para arrancar el electrón, $\alpha$. Ningún nivel está tan lejos del fundamental.

# solución
En equilibrio a temperatura $T$, los átomos se reparten entre sus estados según la distribución de Boltzmann: un estado de energía $E$ tiene probabilidad $\ee^{-E/\kB T}/Z$.

**Población de un nivel.** El nivel $n$ reúne $g_n$ estados con la misma energía, y sus probabilidades se suman. Con $N$ átomos en total,

$$N_n=N\,\frac{g_n\,\ee^{-E_n/\kB T}}{Z}$$

**Razón.** El total $N$ y la función de partición $Z$ se cancelan. Las exponenciales se juntan en una:

$$\frac{N_3}{N_1}=\frac{g_3}{g_1}\,\ee^{-(E_3-E_1)/\kB T}$$

**Degeneraciones.** Con $g_n=2n^2$,

$$\frac{g_3}{g_1}=\frac{2\cdot3^2}{2\cdot1^2}=\frac{18}{2}=9$$

**Diferencia de energías.** Con $E_n=-\alpha/n^2$,

$$E_3-E_1=-\frac\alpha9-(-\alpha)=\alpha\left(1-\frac1{9}\right)=\frac{8\alpha}{9}$$

**Resultado.**

$$\frac{N_3}{N_1}=9\,\ee^{-8\alpha/(9\kB T)}$$

**Comprobación.** Si $T\to\infty$, la razón tiende a 9, el cociente de las degeneraciones. Con $\alpha=13{,}6\ \mathrm{eV}$ y $T=6000\ \mathrm K$, $\kB T\approx0{,}52\ \mathrm{eV}$ y la razón es del orden de $10^{-9}$: casi todos los átomos están en el fundamental.

**Error común.** Olvidar la degeneración y quedarse solo con la exponencial. El factor de Boltzmann vale para cada estado, y el nivel $n=3$ tiene 9 veces más estados que el fundamental.
