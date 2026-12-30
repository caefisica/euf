---
title: Momento cuadrupolar de iones de espín 1
topics: [ensembles]
paper: true
---
# en
Consider a system composed by $N$ magnetic ions of spin 1, in contact with a thermal reservoir at temperature $T$, described by the Hamiltonian:

$$\mathcal H=\sum_{i=1}^N(D\sigma_i^2-\mu h\sigma_i)$$

where $\sigma_i$ can assume the values $0,\pm1$. Here $D$, $\mu$, and $h$ are constants. The average of the quadrupole moment of the system, $\left\langle\sum_{i=1}^N\sigma_i^2\right\rangle$, is given by $Q=-\frac1\beta\frac{\partial}{\partial D}\ln Z$, where $Z$ is the partition function of the system. The value of $Q$ for this system is:

- [x] $N\dfrac{2e^{-\beta D}\cosh(\beta\mu h)}{2e^{-\beta D}\cosh(\beta\mu h)+1}$
- [ ] $N\dfrac{1}{2e^{-\beta D}\cosh(\beta\mu h)+1}$
- [ ] $2k_B$
- [ ] $k_B$
- [ ] $2Ne^{-\beta D}\sin(\beta\mu h)$

# es
Considera un sistema de $N$ iones magnéticos de espín 1, en contacto con un reservorio térmico a temperatura $T$, descrito por el hamiltoniano:

$$\mathcal H=\sum_{i=1}^N(D\sigma_i^2-\mu h\sigma_i)$$

donde $\sigma_i$ puede valer $0,\pm1$, y $D$, $\mu$ y $h$ son constantes. El promedio del momento cuadrupolar del sistema, $\left\langle\sum_{i=1}^N\sigma_i^2\right\rangle$, está dado por $Q=-\frac1\beta\frac{\partial}{\partial D}\ln Z$, donde $Z$ es la función de partición del sistema. El valor de $Q$ para este sistema es:

# pistas
1. Los iones no interactúan, así que $Z=z^N$, con $z$ la función de partición de uno.
2. $z$ tiene tres términos: $\sigma=0$, $+1$ y $-1$.
3. $Q/N$ es la probabilidad de que un ion tenga $\sigma=\pm1$.

# errores
1. Es $N$ por la probabilidad de $\sigma=0$, justo los iones que no aportan a $\sigma^2$.
2. $Q$ es un promedio de $\sum\sigma_i^2$, sin unidades y proporcional a $N$. No puede ser un múltiplo de $k_B$.
3. $Q$ no tiene unidades de entropía. Además, tiene que depender de $N$ y de la temperatura.
4. El seno puede ser negativo y $\sigma^2$ no. También falta dividir por la función de partición.

# solución
Los iones son independientes: basta la función de partición de uno.

**Un ion.** Los tres estados tienen estas energías:

- $\sigma=0$: $E=0$
- $\sigma=+1$: $E=D-\mu h$
- $\sigma=-1$: $E=D+\mu h$

$$z=1+e^{-\beta D}\left(e^{\beta\mu h}+e^{-\beta\mu h}\right)=1+2e^{-\beta D}\cosh(\beta\mu h)$$

**Sistema completo.** $Z=z^N$, así que $\ln Z=N\ln z$.

**Derivada.** Solo la exponencial depende de $D$, y $\partial e^{-\beta D}/\partial D=-\beta e^{-\beta D}$:

$$Q=-\frac N\beta\,\frac1z\,\frac{\partial z}{\partial D}=-\frac N\beta\cdot\frac{-2\beta e^{-\beta D}\cosh(\beta\mu h)}{z}$$

Se cancela $\beta$:

$$Q=N\,\frac{2e^{-\beta D}\cosh(\beta\mu h)}{2e^{-\beta D}\cosh(\beta\mu h)+1}$$

**Comprobación.** A temperatura infinita da $Q=2N/3$: los tres valores de $\sigma$ son igual de probables y dos de ellos tienen $\sigma^2=1$. Si $D$ es grande y positivo, $Q\to0$, porque los iones prefieren $\sigma=0$.
