---
title: Potencia de una nebulosa que frena a su estrella
topics: [cuerpo-rigido]
paper: true
---
# pt
Certas nebulosas brilham às custas da energia de rotação de sua estrela de nêutrons. Tratando essa estrela como uma esfera homogênea de raio $R$ e massa $M$, calcule a potência emitida pela nebulosa, sendo que o período de rotação da estrela é $T$ e que esse período aumenta a uma taxa constante $\gamma=dT/dt$.

- [x] $\dfrac{8\pi^2\gamma MR^2}{5T^3}$
- [ ] $\dfrac{8\pi^2\gamma MR^2}{3T^3}$
- [ ] $\dfrac12\dfrac MT\left(\dfrac{2\pi R}{T}\gamma\right)^2$
- [ ] $\dfrac12\dfrac MT\gamma\left(\dfrac{2\pi R}{T}\right)^2$
- [ ] $\dfrac12\dfrac MT\left(\dfrac RT\gamma\right)^2$

# es
Algunas nebulosas brillan a costa de la energía de rotación de su estrella de neutrones. Trata esa estrella como una esfera homogénea de radio $R$ y masa $M$, y calcula la potencia emitida por la nebulosa si el período de rotación de la estrella es $T$ y ese período aumenta a una tasa constante $\gamma=dT/dt$.

# pistas
1. La potencia emitida es la energía de rotación que la estrella pierde por unidad de tiempo: $P=-\dfrac{\dd E}{\dd t}$.
2. Escribe $E=\frac12I\omega^2$ en función de $T$, con $\omega=2\pi/T$. Para una esfera homogénea, $I=\frac25MR^2$.
3. Deriva $T^{-2}$ con la regla de la cadena.

# errores

1. Usa $I=\frac23MR^2$, el momento de inercia de una cáscara hueca. El de una esfera homogénea es $\frac25MR^2$.
2. Es proporcional a $\gamma^2$. La potencia es $-\dd E/\dd t$, y $E$ depende del tiempo solo a través de $T$, así que lleva un solo factor $\gamma$.
3. Pone toda la masa a la velocidad del ecuador, $2\pi R/T$, en lugar de usar el momento de inercia. Además, falta el factor 2 que sale al derivar $1/T^2$.
4. Es proporcional a $\gamma^2$ y no lleva $\pi$. La energía de rotación usa $\omega=2\pi/T$, y su derivada tiene un solo factor $\gamma$.

# solución
La nebulosa brilla con la energía de rotación que pierde la estrella. Se escribe esa energía en función del período y se deriva en el tiempo.

**Energía de rotación.** Es $E=\frac12I\omega^2$. Para una esfera homogénea que gira alrededor de un diámetro, $I=\frac25MR^2$. En un período da una vuelta completa, así que $\omega=2\pi/T$:

$$E=\frac12\cdot\frac25MR^2\cdot\frac{4\pi^2}{T^2}=\frac{4\pi^2MR^2}{5T^2}$$

**Potencia.** La nebulosa emite lo que la estrella pierde por unidad de tiempo, $P=-\dd E/\dd t$. La masa y el radio no cambian. Solo cambia $T$, y por la regla de la cadena

$$\frac{\dd}{\dd t}\left(\frac1{T^2}\right)=-\frac{2}{T^3}\frac{\dd T}{\dd t}$$

$$P=-\frac{4\pi^2MR^2}{5}\left(-\frac{2}{T^3}\right)\frac{\dd T}{\dd t}$$

Los dos signos menos se cancelan, y $\dd T/\dd t=\gamma$:

$$P=\frac{8\pi^2\gamma MR^2}{5T^3}$$

**Comprobación.** $\gamma$ no tiene unidades, porque es tiempo sobre tiempo. Queda $MR^2/T^3$, que son $\un{kg\,m^2/s^3}$, es decir, watts. Además $P$ es lineal en $\gamma$, como toda derivada.

**Error común.** Usar $I=\frac23MR^2$, el momento de inercia de una cáscara esférica hueca. Eso deja un $3$ en lugar del $5$.
