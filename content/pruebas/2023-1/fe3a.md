---
title: Equipartición en una mezcla de dos gases
topics: [ensembles]
paper: false
---
# pt
Considere um gás formado por dois tipos de partículas clássicas, $A$ e $B$, confinadas em um recipiente de volume $V$. As interações entre as partículas são desprezíveis. O sistema é composto por $N_A$ partículas do tipo $A$ e $N_B$ partículas do tipo $B$, em contato com um reservatório térmico a uma temperatura $T$, sendo a hamiltoniana de cada partícula dada por

$$\mathcal H=\frac{1}{2m}(p_x^2+p_y^2+p_z^2).$$

Com base no princípio da equipartição de energia, a energia média do sistema é dada por

- [x] $U=\frac32(N_A+N_B)\kB T$.
- [ ] $U=\dfrac32\dfrac{N_AN_B}{N_A+N_B}\kB T$.
- [ ] $U=\frac32(N_A-N_B)\kB T$.
- [ ] $U=\dfrac{3}{2V}(N_A+N_B)\kB T$.
- [ ] $U=(N_A+N_B)\kB T$.

# es
Considera un gas formado por dos tipos de partículas clásicas, $A$ y $B$, confinadas en un recipiente de volumen $V$. Las interacciones entre las partículas son despreciables. El sistema está compuesto por $N_A$ partículas del tipo $A$ y $N_B$ partículas del tipo $B$, en contacto con un reservorio térmico a una temperatura $T$. El hamiltoniano de cada partícula está dado por

$$\mathcal H=\frac{1}{2m}(p_x^2+p_y^2+p_z^2).$$

Según el principio de equipartición de la energía, la energía media del sistema está dada por

# pistas
1. La equipartición da la misma energía a cada término cuadrático del hamiltoniano.
2. ¿Cuántos términos cuadráticos tiene una partícula? Cada uno vale $\frac12\kB T$.
3. Sin interacciones, la energía total es la suma de las energías de todas las partículas.

# errores

1. Combina los números de partículas como una masa reducida. Sin partículas $B$ daría cero, aunque el gas $A$ siga ahí.
2. Resta las energías de los dos gases. Con $N_A=N_B$ daría cero, y las dos energías son positivas.
3. No tiene unidades de energía: sobra el volumen. La energía de un gas ideal no depende de $V$.
4. Cuenta dos términos cuadráticos por partícula. Son tres, $p_x^2$, $p_y^2$ y $p_z^2$, y cada uno aporta $\frac12\kB T$.

# solución
**Principio de equipartición.** En un sistema clásico en equilibrio a temperatura $T$, cada término cuadrático del hamiltoniano aporta $\frac12\kB T$ a la energía media, sin importar su coeficiente.

**Una partícula.** Su hamiltoniano tiene tres términos cuadráticos, uno por cada componente del momento:

$$\mean{\frac{p_x^2}{2m}}=\mean{\frac{p_y^2}{2m}}=\mean{\frac{p_z^2}{2m}}=\frac12\kB T$$

$$\mean{\mathcal H}=3\cdot\frac12\kB T=\frac32\kB T$$

No hay términos en la posición: dentro del recipiente las partículas se mueven libres.

**Los dos tipos.** El valor $\frac32\kB T$ no depende de la masa ni de ninguna otra propiedad de la partícula, así que es el mismo para $A$ y para $B$. Están a la misma $T$ porque comparten el reservorio.

**Todo el sistema.** Las partículas no interactúan, así que no hay energía entre pares y las energías se suman:

$$U=\frac32N_A\kB T+\frac32N_B\kB T$$

$$U=\frac32(N_A+N_B)\kB T$$

**Comprobación.** Con $N_B=0$ queda $U=\frac32N_A\kB T$, la energía de un gas ideal monoatómico. La opción con $N_AN_B$ daría cero en ese caso, y la que divide entre $V$ ni siquiera tiene unidades de energía.
