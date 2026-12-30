---
title: Entropía de dos espines de Ising acoplados
topics: [ensembles]
paper: true
---
# pt
Considere dois spins de Ising, $\sigma_i=\pm1$ $(i=1,2)$, em equilíbrio térmico com um reservatório à temperatura $T$. O hamiltoniano do sistema é

$$\mathcal H=-J\sigma_1\sigma_2,\quad J>0.$$

Considerando que $\beta=1/k_BT$, qual das alternativas abaixo fornece corretamente a entropia do sistema?

- [x] $S=k_B\big[\ln(4\cosh(\beta J))\allowbreak-\beta J\tanh(\beta J)\big]$
- [ ] $S=k_B\ln[4\cosh(\beta J)]$
- [ ] $S=k_B\big[\ln(4\cosh(\beta J))\allowbreak+\beta J\tanh(\beta J)\big]$
- [ ] $S=k_B\beta J\tanh(\beta J)$
- [ ] $S=2k_B\ln2$

# es
Considera dos espines de Ising, $\sigma_i=\pm1$ $(i=1,2)$, en equilibrio térmico con un reservorio a temperatura $T$. El hamiltoniano del sistema es

$$\mathcal H=-J\sigma_1\sigma_2,\quad J>0.$$

Con $\beta=1/k_BT$, ¿cuál de las siguientes alternativas da correctamente la entropía del sistema?

# pistas
1. Hay cuatro configuraciones. Escribe la energía de cada una y suma los factores de Boltzmann.
2. $S=k_B(\ln Z+\beta U)$, con $U=-\partial\ln Z/\partial\beta$.
3. Revisa los límites: a temperatura muy alta las cuatro configuraciones son igual de probables, y a temperatura muy baja solo quedan dos.

# errores
1. Es solo $k_B\ln Z$. Falta el término $k_B\beta U$, que es negativo.
2. Suma $\beta J\tanh(\beta J)$ en lugar de restarlo. La energía media es negativa, $U=-J\tanh(\beta J)$, y a baja temperatura esta entropía crecería sin límite.
3. Es $-U/T$, sin el término $k_B\ln Z$. A temperatura muy alta daría cero, y la entropía tiene que ser $k_B\ln4$.
4. Es el valor a temperatura infinita, cuando las cuatro configuraciones son igual de probables. A otra temperatura, los espines alineados son más probables.

# solución
Calculamos la función de partición, y de ella la energía media y la entropía.

**Función de partición.** Hay cuatro configuraciones:

- espines iguales, $\sigma_1\sigma_2=1$: dos configuraciones con energía $-J$;
- espines opuestos, $\sigma_1\sigma_2=-1$: dos configuraciones con energía $+J$.

$$Z=2e^{\beta J}+2e^{-\beta J}=4\cosh(\beta J)$$

**Energía media.**

$$U=-\frac{\partial\ln Z}{\partial\beta}=-\frac{J\sinh(\beta J)}{\cosh(\beta J)}=-J\tanh(\beta J)$$

**Entropía.** De $F=U-TS$ y $F=-k_BT\ln Z$:

$$S=\frac{U-F}{T}=k_B(\beta U+\ln Z)$$

Reemplazamos $U$ y $Z$:

$$S=k_B\big[\ln(4\cosh(\beta J))-\beta J\tanh(\beta J)\big]$$

**Comprobación.** Si $T\to\infty$, $\beta J\to0$ y $S\to k_B\ln4$: cuatro configuraciones igual de probables. Si $T\to0$, $\ln(4\cosh\beta J)\to\ln2+\beta J$ y $\tanh\to1$, así que $S\to k_B\ln2$: quedan las dos con los espines alineados.
