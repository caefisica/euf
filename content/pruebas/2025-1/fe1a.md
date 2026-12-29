---
title: Energía y entropía de un sistema de cinco niveles
topics: [ensembles]
paper: false
---
# pt
Considere um sistema de $N$ partículas fracamente interagentes que obedecem à estatística de Maxwell-Boltzmann. Cada partícula tem acesso a 5 níveis não degenerados de energia: $-2E$, $-E$, $0$, $E$, $2E$, com $E>0$. O sistema está em contato com um reservatório térmico à temperatura $T$. A respeito desse sistema, podemos dizer que a energia média quando $T\to0$, a entropia quando $T\to0$ e a entropia quando $T\to\infty$ são respectivamente dadas por:

- [x] $-2E$, $0$ e $N\kB\ln5$.
- [ ] $0$, $3N\kB$ e $5N\kB$.
- [ ] $-2E$, $N\kB$ e $3N\kB$.
- [ ] $0$, $3N\kB\ln5$ e $N\kB\ln5$.
- [ ] $-2E$, $0$ e $N\kB\ln3$.

# es
Considera un sistema de $N$ partículas que interactúan débilmente y obedecen la estadística de Maxwell-Boltzmann. Cada partícula tiene acceso a 5 niveles no degenerados de energía: $-2E$, $-E$, $0$, $E$, $2E$, con $E>0$. El sistema está en contacto con un reservorio térmico a la temperatura $T$. Sobre este sistema, podemos decir que la energía media cuando $T\to0$, la entropía cuando $T\to0$ y la entropía cuando $T\to\infty$ están dadas, respectivamente, por:

- [x] $-2E$, $0$ y $N\kB\ln5$.
- [ ] $0$, $3N\kB$ y $5N\kB$.
- [ ] $-2E$, $N\kB$ y $3N\kB$.
- [ ] $0$, $3N\kB\ln5$ y $N\kB\ln5$.
- [ ] $-2E$, $0$ y $N\kB\ln3$.

# pistas
1. No hace falta la función de partición. Piensa qué niveles se ocupan en cada límite.
2. $S=\kB\ln\Omega$: cuenta cuántos estados son accesibles.

# errores

1. La energía media es $0$ cuando $T\to\infty$, no cuando $T\to0$. En frío todas las partículas bajan a $-2E$ y la entropía es cero.
2. En $T\to0$ solo queda un estado posible, con todas las partículas en $-2E$, y la entropía es $\kB\ln1=0$. Además, falta el logaritmo en el otro límite.
3. La entropía en frío saldría mayor que en caliente. Al calentar, la entropía solo puede crecer.
4. Cuenta 3 niveles en lugar de 5. Cuando $T\to\infty$ los cinco son igual de probables.

# solución
La interacción es débil, así que cada partícula sigue la distribución de Boltzmann por separado. La probabilidad de que esté en el nivel $E_i$ es

$$p_i=\frac{\ee^{-E_i/\kB T}}{\sum_j\ee^{-E_j/\kB T}}$$

La entropía es $S=\kB\ln\Omega$, donde $\Omega$ es el número de microestados accesibles.

**$T\to0$: probabilidades.** Se compara un nivel $E_i$ con el más bajo, $-2E$:

$$\frac{p_i}{p_{-2E}}=\ee^{-(E_i+2E)/\kB T}$$

En los demás niveles $E_i+2E>0$, y al dividir entre $\kB T\to0$ el exponente tiende a $-\infty$. El cociente tiende a 0: todas las partículas están en $-2E$.

**$T\to0$: energía y entropía.** La energía media por partícula es $-2E$. Hay un solo microestado, el que tiene todas las partículas en ese nivel. Con $\Omega=1$,

$$S=\kB\ln1=0$$

**$T\to\infty$: probabilidades.** Los exponentes $E_i/\kB T$ tienden a 0, y todos los factores $\ee^{-E_i/\kB T}$ tienden a 1. Los cinco niveles son igual de probables, $p_i=\frac15$.

**$T\to\infty$: entropía.** Cada partícula tiene 5 opciones, sin importar lo que hagan las otras. Las opciones se multiplican:

$$\Omega=5\cdot5\cdots5=5^N$$

$$S=\kB\ln5^N=N\kB\ln5$$

**Un detalle del enunciado.** La energía media es por partícula. La del sistema completo sería $-2NE$.
