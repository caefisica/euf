---
title: Probabilidad de medir un número cuántico orbital
topics: [momento-angular]
paper: false
---
# en
An atomic-molecular system is described by the wave function

$$\psi(\theta,\phi)=\frac{4Y_3^1+3Y_5^3+2Y_5^{-3}+Y_3^3}{(30)^{1/2}}$$

where $Y_\ell^m$ represents a spherical harmonic with the angular dependence of the wave function.

If angular momentum measurements are taken to determine the quantum number $\ell$, what is the probability of obtaining the result $\ell=5$?

- [x] $13/30$
- [ ] $29/30$
- [ ] $9/30$
- [ ] $5/(30)^{1/2}$
- [ ] $17/30$

# es
Un sistema atómico-molecular se describe con la función de onda

$$\psi(\theta,\phi)=\frac{4Y_3^1+3Y_5^3+2Y_5^{-3}+Y_3^3}{(30)^{1/2}}$$

donde $Y_\ell^m$ es un armónico esférico con la dependencia angular de la función de onda.

Si se mide el momento angular para determinar el número cuántico $\ell$, ¿cuál es la probabilidad de obtener $\ell=5$?

# pistas
1. Los armónicos esféricos son ortonormales. ¿Qué términos tienen $\ell=5$?
2. Suma las probabilidades de esos términos, no sus amplitudes.

# errores
1. Suma todos los términos menos $Y_3^3$. El término $4Y_3^1$ tiene $\ell=3$ y no cuenta.
2. Solo cuenta $Y_5^3$. También $Y_5^{-3}$ tiene $\ell=5$.
3. Suma las amplitudes, $3+2$, sin elevar al cuadrado. Son estados ortogonales: se suman las probabilidades.
4. Es la probabilidad de obtener $\ell=3$: $(16+1)/30$.

# solución
La probabilidad de un valor de $\ell$ es la suma de $|c_{\ell m}|^2$ sobre todos los $m$ de ese $\ell$.

**Normalización.** Los coeficientes ya están normalizados: $16+9+4+1=30$.

**Términos con $\ell=5$.** Son $3Y_5^3$ y $2Y_5^{-3}$:

$$P(\ell=5)=\frac{3^2+2^2}{30}=\frac{13}{30}$$

**Comprobación.** El único otro valor posible es $\ell=3$, con probabilidad $(16+1)/30=17/30$. Las dos suman 1.
