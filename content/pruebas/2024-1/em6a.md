---
title: Campo entre dos cáscaras esféricas cargadas
topics: [electrostatica]
paper: true
---
# pt
Duas cascas esféricas concêntricas, a primeira com densidade superficial de cargas $\sigma_1$ e a segunda com $\sigma_2$, têm raios $r_1$ e $r_2=3r_1$, respectivamente. Determine o módulo do campo elétrico $E$ gerado por estas duas cascas a uma distância $r=2r_1$ do centro das cascas.

- [x] $E=\dfrac{\sigma_1}{4\epsilon_0}$
- [ ] $E=\dfrac{\sigma_1+9\sigma_2}{4\epsilon_0}$
- [ ] $E=0$
- [ ] $E=\dfrac52\dfrac{\sigma_1+\sigma_2}{\epsilon_0}$
- [ ] $E=\dfrac25\dfrac{\sigma_1+\sigma_2}{\epsilon_0}$

# es
Dos cáscaras esféricas concéntricas, la primera con densidad superficial de carga $\sigma_1$ y la segunda con $\sigma_2$, tienen radios $r_1$ y $r_2=3r_1$, respectivamente. Determina el módulo del campo eléctrico $E$ que generan estas dos cáscaras a una distancia $r=2r_1$ de su centro.

# pistas
1. Ubica primero el punto: ¿está dentro o fuera de cada cáscara?
2. Aplica la ley de Gauss a una esfera de radio $r$, concéntrica con las cáscaras. Solo cuenta la carga encerrada.
3. La carga de una cáscara es su densidad superficial por su área, $4\pi r_i^2$.

# errores

1. Suma también la carga de la segunda cáscara. El punto está dentro de ella, y una cáscara uniforme no produce campo en su interior.
2. El campo es cero solo dentro de la primera cáscara, en $r<r_1$. En $r=2r_1$, la carga de esa cáscara sí produce campo.
3. Depende de $\sigma_2$, pero la segunda cáscara no produce campo en su interior. Además, suma densidades como si fueran cargas.
4. Depende de $\sigma_2$, igual que si el punto estuviera fuera de las dos cáscaras, y está entre ellas.

# solución
La carga tiene simetría esférica, así que el campo es radial y su módulo depende solo de $r$. Conviene la ley de Gauss con una esfera de radio $r$ concéntrica.

**La carga encerrada.** El punto está entre las dos cáscaras, porque $r_1<2r_1<3r_1$. La esfera de radio $r=2r_1$ encierra solo la primera, de área $4\pi r_1^2$:

$$Q=4\pi r_1^2\sigma_1$$

**La ley de Gauss.** El flujo es el campo por el área de la esfera de radio $2r_1$:

$$E\cdot4\pi(2r_1)^2=\frac{4\pi r_1^2\sigma_1}{\epsilon_0}$$

Con $(2r_1)^2=4r_1^2$, se cancelan $4\pi$ y $r_1^2$ y queda $4E=\sigma_1/\epsilon_0$:

$$E=\frac{\sigma_1}{4\epsilon_0}$$

Si $\sigma_1$ es negativa, el módulo lleva $|\sigma_1|$.

**Comprobación.** Justo fuera de la primera cáscara el campo es $\sigma_1/\epsilon_0$. Al doble de la distancia baja a la cuarta parte, como $1/r^2$.

**Error común.** Sumar también la carga de la segunda cáscara. Eso da $(\sigma_1+9\sigma_2)/4\epsilon_0$, pero una cáscara uniforme no produce campo en su interior.
