---
title: Presión de un gas de red
topics: [ensembles, potenciales]
paper: true
---
# en
A lattice gas consists of $N$ particles which are distributed among $V$ cells ($N\le V$). Suppose that each cell can be empty or occupied. Thus, the number of microstates of the system is given by $\Omega(N,V)=\frac{V!}{N!(V-N)!}$. Considering that $V,N\gg1$, the entropy of the system is calculated according to:

$$\begin{aligned}S&=k_B\ln\Omega\\&\approx k_B\big[V\ln V-(V-N)\ln(V-N)\\&\qquad-N\ln N\big].\end{aligned}$$

In that case, the pressure of the system as a function of the density of particles $\rho=N/V$ is

- [x] $-k_BT\ln(1-\rho)$
- [ ] $\dfrac{k_BT}{V}$
- [ ] $k_BT\rho$
- [ ] $0$ for all values of $\rho$
- [ ] $k_BT\ln\rho$

# es
Un gas de red tiene $N$ partículas distribuidas en $V$ celdas ($N\le V$). Cada celda puede estar vacía u ocupada, así que el número de microestados del sistema es $\Omega(N,V)=\frac{V!}{N!(V-N)!}$. Con $V,N\gg1$, la entropía del sistema es:

$$\begin{aligned}S&=k_B\ln\Omega\\&\approx k_B\big[V\ln V-(V-N)\ln(V-N)\\&\qquad-N\ln N\big].\end{aligned}$$

En ese caso, la presión del sistema en función de la densidad de partículas $\rho=N/V$ es

- [x] $-k_BT\ln(1-\rho)$
- [ ] $\dfrac{k_BT}{V}$
- [ ] $k_BT\rho$
- [ ] $0$ para todo valor de $\rho$
- [ ] $k_BT\ln\rho$

# pistas
1. De $\dd U=T\dd S-p\,\dd V+\mu\,\dd N$ sale la presión como una derivada de $S$.
2. $\dfrac pT=\left(\dfrac{\partial S}{\partial V}\right)_{U,N}$.
3. Escribe el resultado como un logaritmo de $V/(V-N)$.

# errores
1. No depende de $\rho$ y se anula para un sistema grande. La presión es intensiva: no puede depender solo de $V$.
2. Es la presión del gas ideal, que aquí solo vale a densidad baja. No tiene en cuenta que cada celda admite una sola partícula.
3. La entropía aumenta con $V$, porque hay más celdas donde repartir las partículas. Por eso la presión no es cero.
4. Es negativa para $\rho<1$ y va a $-\infty$ cuando el gas se diluye. La presión debe ir a cero.

# solución
La presión sale de derivar la entropía respecto del volumen.

**Relación termodinámica.** De $\dd U=T\,\dd S-p\,\dd V+\mu\,\dd N$, con $U$ y $N$ fijos:

$$\frac pT=\left(\frac{\partial S}{\partial V}\right)_{U,N}$$

**Derivada.** Usamos $\dfrac{\dd}{\dd x}(x\ln x)=\ln x+1$:

$$\frac{1}{k_B}\frac{\partial S}{\partial V}=(\ln V+1)-\big[\ln(V-N)+1\big]=\ln\frac{V}{V-N}$$

El término $N\ln N$ no depende de $V$.

**Presión.** Dividimos por $V$ dentro del logaritmo, con $\rho=N/V$:

$$p=k_BT\ln\frac{1}{1-\rho}=-k_BT\ln(1-\rho)$$

**Comprobación.** Con densidad baja, $\ln(1-\rho)\approx-\rho$ y $p\approx k_BT\rho$, el gas ideal. Cuando $\rho\to1$, todas las celdas están ocupadas y la presión diverge: ya no se puede comprimir más.
