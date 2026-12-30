---
title: Superposición de dos estados medida en otra base
topics: [formalismo]
paper: true
---
# pt
Em um espaço de Hilbert bidimensional com base ortonormal $\{\ket0,\ket1\}$, o estado de uma partícula é a superposição $\ket\psi=(\ket A+\ket B)/\sqrt2$ dos estados

$$\ket A=\frac2{\sqrt5}\ket0+\frac i{\sqrt5}\ket1,\qquad\ket B=\frac i{\sqrt5}\ket0+\frac2{\sqrt5}\ket1,$$

onde $i=\sqrt{-1}$.

Seja agora uma outra base no mesmo espaço bidimensional: $\ket+=\frac1{\sqrt2}(\ket0+\ket1)$ e $\ket-=\frac1{\sqrt2}(\ket0-\ket1)$. Qual é a probabilidade de se encontrar a partícula no estado $\ket-$?

- [x] 0 %
- [ ] 20 %
- [ ] 50 %
- [ ] 80 %
- [ ] 100 %

# es
En un espacio de Hilbert de dos dimensiones con base ortonormal $\{\ket0,\ket1\}$, el estado de una partícula es la superposición $\ket\psi=(\ket A+\ket B)/\sqrt2$ de los estados

$$\ket A=\frac2{\sqrt5}\ket0+\frac i{\sqrt5}\ket1,\qquad\ket B=\frac i{\sqrt5}\ket0+\frac2{\sqrt5}\ket1,$$

donde $i=\sqrt{-1}$.

Considera ahora otra base del mismo espacio: $\ket+=\frac1{\sqrt2}(\ket0+\ket1)$ y $\ket-=\frac1{\sqrt2}(\ket0-\ket1)$. ¿Cuál es la probabilidad de encontrar la partícula en el estado $\ket-$?

# pistas
1. Suma $\ket A$ y $\ket B$ antes de proyectar. Junta los coeficientes de $\ket0$ y los de $\ket1$.
2. La probabilidad es $|\langle-|\psi\rangle|^2$. La amplitud es proporcional a la diferencia de los dos coeficientes.

# errores

1. Es la probabilidad de hallar $\ket1$ en el estado $\ket A$. Se pide $\ket-$ en el estado $\ket\psi$.
2. Promedia las probabilidades de $\ket A$ y $\ket B$. En una superposición se suman las amplitudes, y aquí se cancelan.
3. Es la probabilidad de hallar $\ket0$ en el estado $\ket A$. Se pide $\ket-$ en el estado $\ket\psi$.
4. Es la probabilidad de hallar $\ket+$. $\ket\psi$ es $\ket+$ multiplicado por una fase.

# solución
**La suma.** Se juntan los coeficientes de $\ket0$ y los de $\ket1$:

$$\ket\psi=\frac1{\sqrt2}\left(\frac{2+i}{\sqrt5}\ket0+\frac{i+2}{\sqrt5}\ket1\right)$$

Los dos coeficientes son iguales. Se sacan de factor común:

$$\ket\psi=\frac{2+i}{\sqrt5}\cdot\frac{\ket0+\ket1}{\sqrt2}=\frac{2+i}{\sqrt5}\ket+$$

El estado de la partícula es $\ket+$, multiplicado por un número.

**La probabilidad.** Los estados $\ket+$ y $\ket-$ son ortogonales:

$$\langle-|+\rangle=\frac12\left(\langle0|0\rangle-\langle1|1\rangle\right)=\frac12(1-1)=0$$

La amplitud de encontrar $\ket-$ es cero, y la probabilidad también:

$$P_-=\left|\frac{2+i}{\sqrt5}\right|^2|\langle-|+\rangle|^2=0$$

**Comprobación.** La probabilidad de $\ket+$ debe ser 1:

$$P_+=\left|\frac{2+i}{\sqrt5}\right|^2=\frac{2^2+1^2}5=1$$

El estado está normalizado, y las dos probabilidades suman 1.

**Error común.** Sumar probabilidades y no amplitudes. Para $\ket A$ solo, $P_-=\frac12\left|\frac{2-i}{\sqrt5}\right|^2=\frac12$, y para $\ket B$ solo también. El promedio daría 50 %, que es una de las opciones. Pero en una superposición las amplitudes se suman antes de elevar al cuadrado, y aquí se cancelan.
