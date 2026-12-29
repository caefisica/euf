---
title: Equipartición con dos tipos de osciladores
topics: [ensembles]
paper: false
---
# pt
Considere um sistema formado por dois tipos de osciladores harmônicos clássicos, $A$ e $B$. As interações entre osciladores são desprezíveis. O sistema, composto por $N_A$ osciladores do tipo $A$ e $N_B$ osciladores do tipo $B$, está em contato com um reservatório térmico a uma temperatura $T$, sendo a hamiltoniana de cada oscilador dada por

$$\mathcal H=\frac{1}{2m}(p_x^2+p_y^2+p_z^2)+\frac{m\omega_i^2}{2}(x^2+y^2+z^2),$$

com $\omega_i=\omega_A$ ou $\omega_i=\omega_B$ para os osciladores $A$ ou $B$, respectivamente. Com base no princípio da equipartição de energia, a energia média do sistema é dada por

- [x] $U=3(N_A+N_B)\kB T$.
- [ ] $U=3\dfrac{N_AN_B}{N_A+N_B}\kB T$.
- [ ] $U=\frac32(N_A-N_B)\kB T$.
- [ ] $U=(N_A+N_B)\kB T$.
- [ ] $U=\frac12(N_A+N_B)\kB T$.

# es
Considera un sistema formado por dos tipos de osciladores armónicos clásicos, $A$ y $B$. Las interacciones entre osciladores son despreciables. El sistema, compuesto por $N_A$ osciladores del tipo $A$ y $N_B$ osciladores del tipo $B$, está en contacto con un reservorio térmico a una temperatura $T$. El hamiltoniano de cada oscilador está dado por

$$\mathcal H=\frac{1}{2m}(p_x^2+p_y^2+p_z^2)+\frac{m\omega_i^2}{2}(x^2+y^2+z^2),$$

con $\omega_i=\omega_A$ u $\omega_i=\omega_B$ para los osciladores $A$ o $B$, respectivamente. Según el principio de equipartición de la energía, la energía media del sistema está dada por

# pistas
1. Cuenta los términos cuadráticos de un oscilador, tanto en los momentos como en las posiciones.
2. ¿Depende la energía de cada término del coeficiente que lo multiplica?
3. Multiplica la energía de un oscilador por el número total de osciladores.

# errores

1. Combina los números de osciladores como una masa reducida. Sin osciladores $B$ daría cero, aunque los $A$ sigan ahí.
2. Resta las energías de los dos tipos, y las dos son positivas. Además, cuenta solo tres de los seis términos cuadráticos.
3. Cuenta osciladores de una sola dimensión, con dos términos cuadráticos. En tres dimensiones son seis.
4. Cuenta un solo término cuadrático por oscilador. Son seis: tres del momento y tres de la posición.

# solución
**Principio de equipartición.** En un sistema clásico en equilibrio a temperatura $T$, cada término cuadrático del hamiltoniano aporta $\frac12\kB T$ a la energía media, sin importar su coeficiente.

**Un oscilador.** En tres dimensiones tiene tres términos de momento y tres de posición:

$$\mean{\frac{p_x^2+p_y^2+p_z^2}{2m}}=3\cdot\frac12\kB T=\frac32\kB T$$

$$\mean{\frac{m\omega_i^2}{2}(x^2+y^2+z^2)}=3\cdot\frac12\kB T=\frac32\kB T$$

La suma es la energía media de un oscilador:

$$\mean{\mathcal H}=\frac32\kB T+\frac32\kB T=3\kB T$$

**Los dos tipos.** La frecuencia $\omega_i$ solo aparece en el coeficiente de la posición, y el coeficiente no cuenta. Un oscilador $A$ y uno $B$ tienen la misma energía media.

**Todo el sistema.** Los osciladores no interactúan y sus energías se suman:

$$U=N_A\,(3\kB T)+N_B\,(3\kB T)$$

$$U=3(N_A+N_B)\kB T$$

**Comprobación.** Con $N_B=0$ y $N_A=N$ queda $U=3N\kB T$, y la capacidad térmica es $3N\kB$. Es la ley de Dulong y Petit para un sólido de $N$ átomos.

**Error común.** Contar un oscilador de una sola dimensión, con dos términos cuadráticos. Eso da $(N_A+N_B)\kB T$, tres veces menos.
