---
title: Cuánto se alarga el período de una estrella de neutrones
topics: [cuerpo-rigido]
paper: true
---
# pt
Certas nebulosas brilham às custas da energia de rotação de sua estrela de nêutrons. Tratando essa estrela como uma esfera homogênea de raio $R$ e massa $M$, calcule a taxa $dT/dt$ com que o período de rotação $T$ da estrela aumenta, sendo que a potência luminosa emitida pela nebulosa é $P$.

- [x] $\dfrac{5PT^3}{8\pi^2MR^2}$
- [ ] $\dfrac{3PT^3}{8\pi^2MR^2}$
- [ ] $\dfrac{\sqrt{2PT^3/M}}{2\pi R}$
- [ ] $\dfrac{2PT^3}{M\left(2\pi R\right)^2}$
- [ ] $\dfrac{\sqrt{2PT^3/M}}{R}$

# es
Algunas nebulosas brillan a costa de la energía de rotación de su estrella de neutrones. Trata esa estrella como una esfera homogénea de radio $R$ y masa $M$, y calcula la tasa $dT/dt$ con que aumenta el período de rotación $T$ de la estrella, si la potencia luminosa emitida por la nebulosa es $P$.

# pistas
1. La luz sale de la energía de rotación: $P=-\dfrac{\dd E}{\dd t}$.
2. Escribe la energía de rotación solo con $M$, $R$ y $T$. Para una esfera homogénea, $I=\frac25MR^2$.
3. Deriva respecto del tiempo sin olvidar que $T$ cambia, y despeja $\dfrac{\dd T}{\dd t}$.

# solución
Con $I=\frac25MR^2$ y $\omega=2\pi/T$, la energía de rotación es

$$E=\frac12I\omega^2=\frac{4\pi^2MR^2}{5T^2}$$

La potencia emitida es la energía perdida por unidad de tiempo:

$$P=-\frac{\dd E}{\dd t}=\frac{8\pi^2MR^2}{5T^3}\,\frac{\dd T}{\dd t}$$

Al despejar,

$$\frac{\dd T}{\dd t}=\frac{5PT^3}{8\pi^2MR^2}$$

**Comprobación.** $PT^3$ tiene unidades $\un{kg\,m^2}$, igual que $MR^2$. El resultado no tiene unidades, como corresponde a un tiempo sobre otro.

**Error común.** Usar $I=\frac23MR^2$, de una cáscara hueca, pone un $3$ donde va el $5$.
