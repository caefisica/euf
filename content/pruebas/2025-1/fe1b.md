---
title: Energía y entropía de un sistema de tres niveles
topics: [ensembles]
paper: false
---
# pt
Considere um sistema de $N$ partículas fracamente interagentes que obedecem à estatística de Maxwell-Boltzmann. Cada partícula tem acesso a 3 níveis não degenerados de energia: $-E$, $0$, $E$, com $E>0$. O sistema está em contato com um reservatório térmico à temperatura $T$. A respeito desse sistema, podemos dizer que a energia média quando $T\to0$, a entropia quando $T\to0$ e a entropia quando $T\to\infty$ são respectivamente dadas por:

- [x] $-E$, $0$ e $N\kB\ln3$.
- [ ] $0$, $2N\kB$ e $3N\kB$.
- [ ] $-E$, $N\kB$ e $2N\kB$.
- [ ] $0$, $2N\kB\ln3$ e $N\kB\ln3$.
- [ ] $-E$, $0$ e $N\kB\ln2$.

# es
Considera un sistema de $N$ partículas que interactúan débilmente y obedecen la estadística de Maxwell-Boltzmann. Cada partícula tiene acceso a 3 niveles no degenerados de energía: $-E$, $0$, $E$, con $E>0$. El sistema está en contacto con un reservorio térmico a la temperatura $T$. Sobre este sistema, podemos decir que la energía media cuando $T\to0$, la entropía cuando $T\to0$ y la entropía cuando $T\to\infty$ están dadas, respectivamente, por:

- [x] $-E$, $0$ y $N\kB\ln3$.
- [ ] $0$, $2N\kB$ y $3N\kB$.
- [ ] $-E$, $N\kB$ y $2N\kB$.
- [ ] $0$, $2N\kB\ln3$ y $N\kB\ln3$.
- [ ] $-E$, $0$ y $N\kB\ln2$.

# pistas
1. No hace falta la función de partición. Piensa qué niveles se ocupan en cada límite.
2. $S=\kB\ln\Omega$: cuenta cuántos estados son accesibles.

# errores

1. La energía media es $0$ cuando $T\to\infty$, no cuando $T\to0$. En frío todas las partículas bajan a $-E$ y la entropía es cero.
2. En $T\to0$ solo queda un estado posible, con todas las partículas en $-E$, y la entropía es $\kB\ln1=0$. Además, falta el logaritmo en el otro límite.
3. La entropía en frío saldría mayor que en caliente. Al calentar, la entropía solo puede crecer.
4. Cuenta 2 niveles en lugar de 3. Cuando $T\to\infty$ los tres son igual de probables.

# solución
La interacción es débil, así que cada partícula sigue la distribución de Boltzmann por separado. La probabilidad de que esté en el nivel $E_i$ es

$$p_i=\frac{\ee^{-E_i/\kB T}}{\sum_j\ee^{-E_j/\kB T}}$$

La entropía es $S=\kB\ln\Omega$, donde $\Omega$ es el número de microestados accesibles.

**$T\to0$: probabilidades.** Se compara un nivel $E_i$ con el más bajo, $-E$:

$$\frac{p_i}{p_{-E}}=\ee^{-(E_i+E)/\kB T}$$

En los demás niveles $E_i+E>0$, y al dividir entre $\kB T\to0$ el exponente tiende a $-\infty$. El cociente tiende a 0: todas las partículas están en $-E$.

**$T\to0$: energía y entropía.** La energía media por partícula es $-E$. Hay un solo microestado, el que tiene todas las partículas en ese nivel. Con $\Omega=1$,

$$S=\kB\ln1=0$$

**$T\to\infty$: probabilidades.** Los exponentes $E_i/\kB T$ tienden a 0, y todos los factores $\ee^{-E_i/\kB T}$ tienden a 1. Los tres niveles son igual de probables, $p_i=\frac13$.

**$T\to\infty$: entropía.** Cada partícula tiene 3 opciones, sin importar lo que hagan las otras. Las opciones se multiplican:

$$\Omega=3\cdot3\cdots3=3^N$$

$$S=\kB\ln3^N=N\kB\ln3$$

**Un detalle del enunciado.** La energía media es por partícula. La del sistema completo sería $-NE$.
