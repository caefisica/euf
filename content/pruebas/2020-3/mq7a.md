---
title: Energías posibles de un sistema de dos niveles
topics: [formalismo]
paper: false
---
# en
A two-level system is represented by the Hamiltonian

$$H=\mathcal E\left(|1\rangle\langle1|+|2\rangle\langle2|-|1\rangle\langle2|-|2\rangle\langle1|\right)$$

where $\mathcal E$ is a constant with dimension of energy, and the vectors $|1\rangle$ and $|2\rangle$ constitute an orthonormal basis for the system's Hilbert space.

What are the possible values to be obtained in a measurement of the system's energy?

- [x] $2\mathcal E$ and $0$
- [ ] $\mathcal E$ and $-\mathcal E$
- [ ] $2\mathcal E$ and $-2\mathcal E$
- [ ] $0$ and $-2\mathcal E$
- [ ] $\sqrt2\,\mathcal E$ and $-\sqrt2\,\mathcal E$

# es
Un sistema de dos niveles se representa con el hamiltoniano

$$H=\mathcal E\left(|1\rangle\langle1|+|2\rangle\langle2|-|1\rangle\langle2|-|2\rangle\langle1|\right)$$

donde $\mathcal E$ es una constante con dimensión de energía, y los vectores $|1\rangle$ y $|2\rangle$ forman una base ortonormal del espacio de Hilbert del sistema.

¿Qué valores se pueden obtener al medir la energía del sistema?

- [x] $2\mathcal E$ y $0$
- [ ] $\mathcal E$ y $-\mathcal E$
- [ ] $2\mathcal E$ y $-2\mathcal E$
- [ ] $0$ y $-2\mathcal E$
- [ ] $\sqrt2\,\mathcal E$ y $-\sqrt2\,\mathcal E$

# pistas
1. Escribe $H$ como una matriz de $2\times2$ en la base $|1\rangle$, $|2\rangle$.
2. Los valores posibles son los autovalores. Su suma es la traza y su producto, el determinante.

# errores
1. Son los autovalores de la parte no diagonal sola. Los términos diagonales suman $\mathcal E$ a cada uno.
2. Su suma es cero, pero la traza de $H$ es $2\mathcal E$.
3. Tiene el signo contrario: su suma es $-2\mathcal E$ y la traza de $H$ es $+2\mathcal E$.
4. Son los autovalores con $+\mathcal E$ y $-\mathcal E$ en la diagonal. Aquí los dos elementos diagonales son $+\mathcal E$.

# solución
Los resultados posibles son los autovalores de $H$. Lo escribimos como matriz.

**Matriz.**

$$H=\mathcal E\begin{pmatrix}1&-1\\-1&1\end{pmatrix}$$

**Autovalores.**

$$(\mathcal E-\lambda)^2-\mathcal E^2=0\quad\Rightarrow\quad\lambda=0,\ 2\mathcal E$$

**Comprobación.** La suma es $2\mathcal E$, igual a la traza, y el producto es $0$, igual al determinante. Los autoestados son $(|1\rangle+|2\rangle)/\sqrt2$, con energía $0$, y $(|1\rangle-|2\rangle)/\sqrt2$, con energía $2\mathcal E$.
