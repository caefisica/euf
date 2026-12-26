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

# solución
Cada término cuadrático aporta $\frac12\kB T$, sin importar su coeficiente. Un oscilador en tres dimensiones tiene seis: tres de momento y tres de posición.

$$\mean{\mathcal H}=6\cdot\frac12\kB T=3\kB T$$

El resultado no depende de $\omega_A$ ni de $\omega_B$. Los osciladores no interactúan y sus energías se suman:

$$U=3(N_A+N_B)\kB T$$

**Comprobación.** Con $N_B=0$ y $N_A=N$ queda $U=3N\kB T$, y la capacidad térmica es $3N\kB$. Es la ley de Dulong y Petit para un sólido de $N$ átomos.

**Error común.** Contar un oscilador de una sola dimensión, con dos términos cuadráticos. Eso da $(N_A+N_B)\kB T$, tres veces menos.
