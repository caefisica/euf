---
notes:
  Formalismo de Gibbs: física-estadística/6-formalismo-de-gibbs
  Ensamble microcanónico: física-estadística/10-ensamble-microcanónico
  Sistemas cuánticos: física-estadística/7-sistemas-cuánticos
  Modelo de Ising: física-estadística/12-modelo-de-ising
proofs:
  Cuántos que comparten varios osciladores: StatisticalPhysics/OscillatorQuanta
  La distribución de Gibbs minimiza la energía libre: StatisticalPhysics/GibbsDistribution
---
## Ideas

- Con la energía fija, todos los estados posibles tienen la misma probabilidad. Es el conjunto microcanónico.
- Con la temperatura fija, cada estado pesa $\ee^{-E/\kB T}$. Es el canónico.
- La función de partición suma esos pesos. De ella se obtiene todo lo demás con derivadas.

## Fórmulas

Se usa $\beta=1/\kB T$.

Microcanónico:

$$S=\kB\ln\Omega(E),\qquad\frac1T=\frac{\partial S}{\partial E}$$

Canónico:

$$Z=\sum_i\ee^{-\beta E_i},\qquad P_i=\frac{\ee^{-\beta E_i}}Z$$

La suma es sobre estados. Si se suma sobre niveles, cada uno lleva su degeneración $g_i$.

$$\mean E=-\frac{\partial\ln Z}{\partial\beta}$$

$$F=-\kB T\ln Z$$

$$\mean{E^2}-\mean E^2=\kB T^2C_V$$

$N$ partes que no interactúan:

$$Z=z^N\qquad\text{(distinguibles)}$$

$$Z\approx\frac{z^N}{N!}\qquad\text{(gas diluido)}$$

Dos niveles, $0$ y $\varepsilon$:

$$z=1+\ee^{-\beta\varepsilon}$$

$$\mean E=\frac{N\varepsilon}{\ee^{\beta\varepsilon}+1}$$

Espín $\frac12$ con momento $\mu$ en un campo $B$:

$$z=2\cosh\beta\mu B$$

$$M=N\mu\tanh\beta\mu B$$

Oscilador cuántico:

$$z=\frac{\ee^{-\beta\hbar\omega/2}}{1-\ee^{-\beta\hbar\omega}}$$

$$\mean E=\hbar\omega\left(\frac12+\frac1{\ee^{\beta\hbar\omega}-1}\right)$$

Gas ideal clásico:

$$z=\frac V{\lambda^3},\qquad\lambda=\frac h{\sqrt{2\pi m\kB T}}$$

Energía clásica continua: $z=\dfrac1{h^3}\displaystyle\int\ee^{-\beta H}\,\dd^3r\,\dd^3p$.

Gran canónico, con $\mu$ fijo:

$$\Xi=\sum_i\ee^{-\beta(E_i-\mu N_i)}$$

$$\mean N=\frac1\beta\,\frac{\partial\ln\Xi}{\partial\mu}$$

## Cómo atacar un problema

1. Haz la lista de estados de una sola parte, con su energía y su degeneración.
2. Calcula $z$. Suele ser una suma corta, una serie geométrica o una gaussiana.
3. Eleva a $N$, toma el logaritmo y deriva.
4. Revisa los extremos: con $T\to0$ queda el estado fundamental, y con $T\to\infty$ todos los estados pesan igual.

## Cuidado

- Sumar una constante a todas las energías cambia $Z$ y $\mean E$, pero no la entropía ni $C_V$.
- El $N!$ no cambia la energía media ni la presión. Sí cambia la entropía.
- Con un número finito de niveles, $C_V$ tiende a cero tanto a temperatura baja como alta.
