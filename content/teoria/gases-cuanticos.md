---
notes:
  Gases cuánticos y ensamble gran canónico: física-estadística/13-ensamble-gran-canónico
  Gases de Fermi: física-estadística/14-gases-de-fermi
  Fotones y fonones: física-estadística/11-fotones-y-fonones
---
## Ideas

- Un gas deja de ser clásico cuando la longitud de onda térmica llega a la distancia entre partículas.
- Los fermiones llenan los niveles desde abajo, uno por estado. Aun a $T=0$ tienen energía y presión.
- Los bosones pueden juntarse todos en el mismo estado. Por debajo de una temperatura crítica eso ocurre: es la condensación de Bose-Einstein.

## Fórmulas

Ocupación media de un estado de energía $\varepsilon$:

$$\bar n=\frac1{\ee^{(\varepsilon-\mu)/\kB T}\pm1}$$

con $+$ para fermiones y $-$ para bosones. Si la exponencial es grande, las dos dan la de Boltzmann.

El gas es clásico si

$$\frac NV\lambda^3\ll1,\qquad\lambda=\frac h{\sqrt{2\pi m\kB T}}$$

Densidad de estados en tres dimensiones, con $\varepsilon=p^2/2m$ y $g_s$ estados de espín:

$$g(\varepsilon)=\frac{g_sV}{4\pi^2}\left(\frac{2m}{\hbar^2}\right)^{3/2}\sqrt\varepsilon$$

En general, si $\varepsilon\propto p^s$ en $d$ dimensiones, $g(\varepsilon)\propto\varepsilon^{d/s-1}$.

Gas de electrones a $T=0$:

$$k_F=\left(\frac{3\pi^2N}V\right)^{1/3}$$

$$\varepsilon_F=\frac{\hbar^2k_F^2}{2m}$$

$$U=\frac35N\varepsilon_F,\qquad P=\frac25\,\frac NV\varepsilon_F$$

A temperatura baja, la capacidad calorífica de los electrones es proporcional a $T$:

$$C_V=\frac{\pi^2}2N\kB\frac{\kB T}{\varepsilon_F}$$

Condensación de Bose-Einstein:

$$\kB T_c=\frac{2\pi\hbar^2}m\left(\frac N{2{,}612\,g_sV}\right)^{2/3}$$

$$\frac{N_0}N=1-\left(\frac T{T_c}\right)^{3/2}$$

Fotones, con $\mu=0$:

$$\frac UV\propto T^4,\qquad P=\frac13\frac UV$$

Para partículas no relativistas, $P=\frac23U/V$, tanto en fermiones como en bosones.

Fonones, a temperatura baja: $C_V\propto T^3$.

## Cómo atacar un problema

1. Decide si son fermiones o bosones, y si su número se conserva. Si no se conserva, $\mu=0$.
2. Halla la densidad de estados contando ondas en una caja: $\dd^3r\,\dd^3p/h^3$ por estado de espín.
3. Escribe $N$ y $U$ como integrales de $g(\varepsilon)\,\bar n(\varepsilon)$.
4. Con el cambio $x=\varepsilon/\kB T$ la dependencia en $T$ sale de la integral, sin resolverla.

## Cuidado

- En los bosones $\mu$ no puede superar la energía más baja.
- En una y dos dimensiones, un gas de bosones libres y uniforme no condensa.
- En un metal a temperatura ambiente, $\kB T\ll\varepsilon_F$. Los electrones están casi como a $T=0$.
