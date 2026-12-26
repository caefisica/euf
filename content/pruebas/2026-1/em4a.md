---
title: Intensidad de una onda plana a partir del campo eléctrico
topics: [ondas]
paper: false
---
# pt
O campo elétrico de uma onda eletromagnética plana, no vácuo, propagando-se na direção $+z$, é dado por

$$\mathbf E(z,t)=E_0\cos(\omega t-\beta z)\,\hat x.$$

Qual é o valor de $\langle S\rangle$, a média temporal do módulo do vetor de Poynting?

- [x] $\langle S\rangle=\dfrac12\,\dfrac{E_0^2}{c\mu_0}$
- [ ] $\langle S\rangle=\dfrac1{2\pi}\,\dfrac{E_0^2}{c\mu_0}$
- [ ] $\langle S\rangle=\dfrac14\,\dfrac{E_0^2}{c\mu_0}$
- [ ] $\langle S\rangle=\dfrac1{4\pi}\,\dfrac{E_0^2}{c\mu_0}$
- [ ] $\langle S\rangle=\dfrac{E_0^2}{c\mu_0}$

# es
El campo eléctrico de una onda electromagnética plana, en el vacío, que se propaga en la dirección $+z$, está dado por

$$\mathbf E(z,t)=E_0\cos(\omega t-\beta z)\,\hat x.$$

¿Cuál es el valor de $\langle S\rangle$, el promedio temporal del módulo del vector de Poynting?

# pistas
1. Escribe el vector de Poynting en función de los dos campos. ¿Cuánto vale el campo magnético de esta onda?
2. En una onda plana en el vacío, $B=E/c$ y los dos campos son perpendiculares.
3. El módulo de $\mathbf S$ queda proporcional a $\cos^2(\omega t-\beta z)$. ¿Cuál es el promedio de un coseno al cuadrado en un periodo?

# solución
El vector de Poynting es $\mathbf S=\dfrac1{\mu_0}\mathbf E\times\mathbf B$. En una onda plana en el vacío, $\mathbf E$ y $\mathbf B$ son perpendiculares, están en fase y cumplen $B=E/c$. Entonces

$$S=\frac{EB}{\mu_0}=\frac{E_0^2}{c\mu_0}\cos^2(\omega t-\beta z)$$

El promedio de $\cos^2$ en un periodo es $\dfrac12$:

$$\langle S\rangle=\frac12\,\frac{E_0^2}{c\mu_0}$$

**Comprobación.** Con $\dfrac1{\mu_0}=\varepsilon_0c^2$ queda $\langle S\rangle=c\cdot\dfrac12\varepsilon_0E_0^2$: la densidad media de energía multiplicada por la velocidad de la onda.

**Error común.** Olvidar el promedio. Sin el factor $\dfrac12$ se obtiene el valor máximo de $S$.
