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

# errores

1. Usa $I=\frac23MR^2$, el momento de inercia de una cáscara hueca. El de una esfera homogénea es $\frac25MR^2$.
2. Sale de suponer que $P$ es proporcional a $(\dd T/\dd t)^2$. La potencia es $-\dd E/\dd t$ y contiene $\dd T/\dd t$ una sola vez, sin raíces.
3. Pone toda la masa a la velocidad del ecuador, $2\pi R/T$, en lugar de usar el momento de inercia. Además, falta el factor 2 que sale al derivar $1/T^2$.
4. Supone que $P$ es proporcional a $(\dd T/\dd t)^2$ y olvida el $2\pi$ de $\omega=2\pi/T$.

# solución
La nebulosa brilla con la energía de rotación que pierde la estrella. Se escribe esa energía en función del período y se deriva en el tiempo.

**Energía de rotación.** Es $E=\frac12I\omega^2$. Para una esfera homogénea que gira alrededor de un diámetro, $I=\frac25MR^2$. En un período da una vuelta completa, así que $\omega=2\pi/T$:

$$E=\frac12\cdot\frac25MR^2\cdot\frac{4\pi^2}{T^2}=\frac{4\pi^2MR^2}{5T^2}$$

**Potencia.** La potencia emitida es la energía perdida por unidad de tiempo, $P=-\dd E/\dd t$. La masa y el radio no cambian. Solo cambia $T$, y por la regla de la cadena

$$\frac{\dd}{\dd t}\left(\frac1{T^2}\right)=-\frac{2}{T^3}\frac{\dd T}{\dd t}$$

Los dos signos menos se cancelan:

$$P=\frac{8\pi^2MR^2}{5T^3}\,\frac{\dd T}{\dd t}$$

**Tasa.** Se multiplica por $5T^3$ y se divide entre $8\pi^2MR^2$:

$$\frac{\dd T}{\dd t}=\frac{5PT^3}{8\pi^2MR^2}$$

**Comprobación.** $PT^3$ tiene unidades $\un{kg\,m^2}$, igual que $MR^2$. El resultado no tiene unidades, como corresponde a un tiempo sobre otro.

**Error común.** Usar $I=\frac23MR^2$, de una cáscara hueca, pone un $3$ donde va el $5$.
