---
title: Probabilidad de una energía con dos iones de Ising
topics: [ensembles]
paper: true
---
# en
The hamiltonian of an Ising system with only two magnetic ions, with exchange interaction $J>0$ and in the presence of a magnetic field $h$, is described by:

$$\mathcal H=-J\sigma_1\sigma_2-\mu h(\sigma_1+\sigma_2)$$

where the spin variables $\sigma_i$ can assume the values $\pm1$. Here $\mu$ is the magnetic moment.

The system is in equilibrium with a thermal reservoir at temperature $T$ and $\beta=1/(k_BT)$, where $k_B$ is the Boltzmann constant. In those conditions, one can assert that the probability of the total energy of the system being $E=-J+2\mu h$ is:

- [x] $\dfrac{e^{-2\beta\mu h}}{2\cosh(2\beta\mu h)+2e^{-2\beta J}}$
- [ ] $\dfrac{e^{-\beta\mu h}}{e^{-\beta\mu h}+2e^{-\beta J}}$
- [ ] $\dfrac{e^{-2\beta\mu h}}{\tanh(2\beta\mu h)+2e^{-2\beta J}}$
- [ ] $0$
- [ ] $1$

# es
El hamiltoniano de un sistema de Ising con solo dos iones magnéticos, con interacción de intercambio $J>0$ y en presencia de un campo magnético $h$, es:

$$\mathcal H=-J\sigma_1\sigma_2-\mu h(\sigma_1+\sigma_2)$$

donde las variables de espín $\sigma_i$ pueden valer $\pm1$ y $\mu$ es el momento magnético.

El sistema está en equilibrio con un reservorio térmico a temperatura $T$, con $\beta=1/(k_BT)$ y $k_B$ la constante de Boltzmann. En esas condiciones, la probabilidad de que la energía total del sistema sea $E=-J+2\mu h$ es:

# pistas
1. Hay cuatro configuraciones. Escribe la energía de cada una.
2. ¿Cuántas configuraciones tienen la energía $-J+2\mu h$?
3. Divide su factor de Boltzmann entre $Z$ y simplifica $e^{\beta J}$.

# errores
1. Le falta el estado con los dos espines a favor del campo, y el factor 2 en los exponentes: los dos espines aportan $2\mu h$.
2. La suma $e^{2\beta\mu h}+e^{-2\beta\mu h}$ es $2\cosh(2\beta\mu h)$, no una tangente hiperbólica.
3. Esa energía sí es posible: es la de los dos espines en contra del campo. A temperatura finita, ningún estado tiene probabilidad cero.
4. Hay otros estados posibles, así que la probabilidad es menor que 1.

# solución
Listamos los estados, sumamos sus factores de Boltzmann y dividimos.

**Energías.**

- $(+,+)$: $E=-J-2\mu h$
- $(-,-)$: $E=-J+2\mu h$
- $(+,-)$ y $(-,+)$: $E=+J$

Solo un estado tiene la energía pedida: los dos espines en contra del campo.

**Función de partición.**

$$Z=e^{\beta J}\left(e^{2\beta\mu h}+e^{-2\beta\mu h}\right)+2e^{-\beta J}=2e^{\beta J}\cosh(2\beta\mu h)+2e^{-\beta J}$$

**Probabilidad.**

$$P=\frac{e^{\beta J-2\beta\mu h}}{2e^{\beta J}\cosh(2\beta\mu h)+2e^{-\beta J}}$$

Dividimos arriba y abajo por $e^{\beta J}$:

$$P=\frac{e^{-2\beta\mu h}}{2\cosh(2\beta\mu h)+2e^{-2\beta J}}$$

**Comprobación.** A temperatura infinita, $\beta\to0$ y $P\to1/(2+2)=1/4$: los cuatro estados son igual de probables. Con $h>0$ y temperatura muy baja, $P\to0$, porque el sistema prefiere alinearse con el campo.
