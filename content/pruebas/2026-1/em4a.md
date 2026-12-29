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

# errores
1. Deja un $\pi$ que no queda en el promedio. Al integrar $\cos^2$ en un periodo y dividir entre el periodo, el $\pi$ se cancela y sale $\frac12$.
2. Promedia dos veces, una por $E$ y otra por $B$. Los dos campos oscilan en fase: su producto da un solo $\cos^2$, con promedio $\frac12$.
3. Junta un $\frac12$ de más con un $\pi$ que se cancela al dividir entre el periodo. El promedio de $\cos^2$ es $\frac12$.
4. Es el valor máximo de $S$, no el promedio. Falta el $\frac12$ del promedio de $\cos^2$.

# solución
El vector de Poynting, $\mathbf S=\dfrac1{\mu_0}\mathbf E\times\mathbf B$, da la energía que la onda transporta por unidad de área y de tiempo. Falta el campo magnético.

**El campo magnético.** En una onda plana en el vacío, $\mathbf E$ y $\mathbf B$ son perpendiculares entre sí, están en fase y cumplen $B=E/c$. La onda viaja hacia $+z$, así que $\mathbf B$ apunta en $\hat y$, porque $\hat x\times\hat y=\hat z$:

$$\mathbf B=\frac{E_0}c\cos(\omega t-\beta z)\,\hat y$$

**El módulo de $\mathbf S$.** Los campos son perpendiculares y el producto vectorial es el producto de los módulos:

$$S=\frac{EB}{\mu_0}=\frac{E_0^2}{c\mu_0}\cos^2(\omega t-\beta z)$$

**El promedio.** Escribimos $\cos^2u=\frac12(1+\cos2u)$. El término $\cos2u$ toma por igual valores positivos y negativos, y su promedio en un periodo es cero. El de $\cos^2$ es entonces $\dfrac12$:

$$\langle S\rangle=\frac12\,\frac{E_0^2}{c\mu_0}$$

**Comprobación.** Con $\dfrac1{\mu_0}=\varepsilon_0c^2$ queda $\langle S\rangle=c\cdot\dfrac12\varepsilon_0E_0^2$: la densidad media de energía multiplicada por la velocidad de la onda.

**Error común.** Olvidar el promedio. Sin el factor $\dfrac12$ se obtiene el valor máximo de $S$.
