---
title: Función de partición de tres niveles degenerados
topics: [ensembles]
paper: false
---
# en
Consider a system of non-interacting particles where each particle can occupy one of three energy levels (divided by the Boltzmann's constant): $E/k_B=0$ K, $1$ K and $3$ K, with degeneracies respectively given by 1, 2, and 4. The system is in contact with a thermal reservoir at temperature $T=1$ K.

The partition function associated to a single particle of the system at that temperature is approximately:

- [x] $1{,}94$
- [ ] $200$
- [ ] $0$
- [ ] $7{,}34$
- [ ] $1$

# es
Considera un sistema de partículas que no interactúan, donde cada partícula puede ocupar uno de tres niveles de energía (divididos entre la constante de Boltzmann): $E/k_B=0$ K, $1$ K y $3$ K, con degeneraciones 1, 2 y 4, respectivamente. El sistema está en contacto con un reservorio térmico a temperatura $T=1$ K.

La función de partición de una partícula del sistema a esa temperatura es aproximadamente:

# pistas
1. $Z=\sum_ig_ie^{-E_i/k_BT}$, con $g_i$ la degeneración de cada nivel.
2. Como $T=1$ K, los exponentes son $0$, $-1$ y $-3$.
3. $e^{-1}\approx0{,}37$ y $e^{-3}\approx0{,}05$.

# errores
1. Es enorme para siete estados. Cada uno aporta como máximo 1, así que $Z\le7$.
2. El nivel de energía cero ya aporta 1, así que $Z$ no puede ser cero.
3. Supera 7, el número total de estados. $Z$ solo llegaría a 7 a temperatura infinita.
4. Es solo el aporte del nivel fundamental. A $T=1$ K, los otros niveles también cuentan.

# solución
Sumamos los factores de Boltzmann, cada uno por la degeneración de su nivel.

**Función de partición.** Con $T=1$ K, $E/(k_BT)$ vale 0, 1 y 3:

$$Z=1\cdot e^{0}+2\,e^{-1}+4\,e^{-3}$$

**Números.** Con $e^{-1}\approx0{,}368$ y $e^{-3}\approx0{,}050$:

$$Z\approx1+0{,}736+0{,}199\approx1{,}94$$

**Cómo elegir sin calcular.** Hay $1+2+4=7$ estados y cada uno aporta como máximo 1. $Z$ está entre 1, si solo cuenta el fundamental, y 7, si todos cuentan por igual. De las opciones, solo 1,94 está entre esos valores.
