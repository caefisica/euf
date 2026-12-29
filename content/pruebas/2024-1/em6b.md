---
title: Campo fuera de dos cáscaras esféricas cargadas
topics: [electrostatica]
paper: true
---
# pt
Duas cascas esféricas concêntricas, a primeira com densidade superficial de cargas $\sigma_1$ e a segunda com $\sigma_2$, têm raios $r_1$ e $r_2=2r_1$, respectivamente. Determine o módulo do campo elétrico $E$ gerado por estas duas cascas a uma distância $r=3r_1$ do centro das cascas.

- [x] $E=\dfrac{\sigma_1+4\sigma_2}{9\epsilon_0}$
- [ ] $E=\dfrac{\sigma_1}{81\epsilon_0}$
- [ ] $E=0$
- [ ] $E=\dfrac59\dfrac{\sigma_1+\sigma_2}{\epsilon_0}$
- [ ] $E=\dfrac95\dfrac{\sigma_1+\sigma_2}{\epsilon_0}$

# es
Dos cáscaras esféricas concéntricas, la primera con densidad superficial de carga $\sigma_1$ y la segunda con $\sigma_2$, tienen radios $r_1$ y $r_2=2r_1$, respectivamente. Determina el módulo del campo eléctrico $E$ que generan estas dos cáscaras a una distancia $r=3r_1$ de su centro.

# pistas
1. Ubica primero el punto: ¿está dentro o fuera de cada cáscara?
2. Aplica la ley de Gauss a una esfera de radio $r$, concéntrica con las cáscaras. Solo cuenta la carga encerrada.
3. La carga de una cáscara es su densidad superficial por su área, $4\pi r_i^2$. Las dos áreas son distintas.

# errores

1. Olvida la segunda cáscara, que también queda dentro de $r=3r_1$. Aun sin ella, el factor sería $1/9$, porque el campo cae con $r^2$ y no con $r^4$.
2. El punto está fuera de las dos cáscaras. El campo solo sería cero si sus cargas se cancelaran, con $\sigma_1=-4\sigma_2$.
3. Aplica el área total, $1+4=5$, a las dos densidades. El 4 corresponde solo a $\sigma_2$, porque es la segunda cáscara la que tiene 4 veces más área.
4. Aplica el área total a las dos densidades y, además, invierte la fracción.

# solución
La carga tiene simetría esférica, así que el campo es radial y su módulo depende solo de $r$. Conviene la ley de Gauss con una esfera de radio $r$ concéntrica.

**La carga encerrada.** El punto está fuera de las dos cáscaras, porque $3r_1>2r_1$. La esfera de radio $r=3r_1$ encierra las dos cargas. Cada una es la densidad por el área de su cáscara:

$$Q=4\pi r_1^2\sigma_1+4\pi(2r_1)^2\sigma_2$$

$$Q=4\pi r_1^2(\sigma_1+4\sigma_2)$$

**La ley de Gauss.** El flujo es el campo por el área de la esfera de radio $3r_1$:

$$E\cdot4\pi(3r_1)^2=\frac{Q}{\epsilon_0}=\frac{4\pi r_1^2(\sigma_1+4\sigma_2)}{\epsilon_0}$$

Con $(3r_1)^2=9r_1^2$, se cancelan $4\pi$ y $r_1^2$ y queda $9E=(\sigma_1+4\sigma_2)/\epsilon_0$:

$$E=\frac{\sigma_1+4\sigma_2}{9\epsilon_0}$$

Si la suma es negativa, el módulo lleva $|\sigma_1+4\sigma_2|$.

**Comprobación.** Con $\sigma_2=0$ queda $\sigma_1/9\epsilon_0$: el campo $\sigma_1/\epsilon_0$ de la superficie, reducido 9 veces al triplicar la distancia.

**Error común.** Sumar las densidades como si fueran cargas. La segunda cáscara tiene 4 veces el área de la primera, así que $\sigma_2$ pesa 4 veces más.
