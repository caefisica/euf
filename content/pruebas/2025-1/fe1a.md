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

# solución
**$T\to0$.** Todas las partículas caen al nivel más bajo, $-2E$. Esa es la energía media por partícula. Hay un solo estado posible, $\Omega=1$, y $S=\kB\ln1=0$.

**$T\to\infty$.** Los factores $\ee^{-E_i/\kB T}$ tienden todos a 1: los cinco niveles son igual de probables. Cada partícula tiene 5 opciones, así que $\Omega=5^N$ y

$$S=\kB\ln5^N=N\kB\ln5$$

**Un detalle del enunciado.** La energía media es por partícula. La del sistema completo sería $-2NE$.
