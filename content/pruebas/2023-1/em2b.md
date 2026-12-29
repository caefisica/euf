---
title: Un anillo cargado de diámetro D que gira
topics: [magnetostatica]
paper: true
---
# pt
Um anel circular de plástico com diâmetro $D$ possui uma carga $q$ uniformemente distribuída ao longo de seu comprimento. O anel gira com uma frequência angular $\omega$ em torno do seu eixo central. Qual é a magnitude do campo magnético gerado no centro do anel?

- [x] $B=\dfrac{\mu_0\omega q}{2\pi D}$
- [ ] $B=\dfrac{\mu_0\omega q}{\pi D}$
- [ ] $B=\dfrac{2\pi\mu_0\omega q}{D}$
- [ ] $B=\dfrac{4\pi\mu_0\omega q}{D}$
- [ ] $B=\dfrac{4\mu_0\omega q}{\pi D}$

# es
Un anillo circular de plástico de diámetro $D$ tiene una carga $q$ distribuida de manera uniforme a lo largo de su longitud. El anillo gira con una frecuencia angular $\omega$ alrededor de su eje central. ¿Cuál es la magnitud del campo magnético que genera en el centro del anillo?

# pistas
1. Convierte el giro en una corriente: la carga $q$ pasa completa en cada vuelta.
2. El campo en el centro de una espira de radio $r$ es $\mu_0I/(2r)$.
3. El dato es el diámetro, no el radio.

# errores

1. Es el doble de lo correcto. Sale de usar $\mu_0I/r$ con $r=D/2$, y en el centro de una espira el campo es $\mu_0I/2r$.
2. Multiplica por $2\pi$ para hallar la corriente. La carga $q$ pasa una vez por vuelta, y la vuelta dura $2\pi/\omega$: $I=q\omega/2\pi$.
3. Pone el $4\pi$ en el numerador. Tanto la ley de Biot y Savart como la corriente $q\omega/2\pi$ dividen entre $\pi$.
4. Es ocho veces lo correcto. Con $I=q\omega/2\pi$, pediría un campo $8\mu_0I/D$ en lugar de $\mu_0I/D$.

# solución
El anillo cargado que gira equivale a una espira con corriente. Hallamos esa corriente y después el campo con la ley de Biot-Savart.

**La corriente.** El anillo da una vuelta en un tiempo $T=2\pi/\omega$, y en ese tiempo toda la carga $q$ pasa por un punto fijo:

$$I=\frac qT=\frac{q\omega}{2\pi}$$

**El campo.** Sea $r=D/2$ el radio. Cada tramo $\dd l$ de la espira está a la distancia $r$ del centro y es perpendicular a la línea que lo une con él, así que aporta

$$\dd B=\frac{\mu_0}{4\pi}\,\frac{I\,\dd l}{r^2}$$

Todos los aportes apuntan a lo largo del eje, en el mismo sentido. La longitud total es $2\pi r$:

$$B=\frac{\mu_0I}{4\pi r^2}\,(2\pi r)=\frac{\mu_0I}{2r}$$

Como $2r=D$, queda $B=\mu_0I/D$. Reemplazamos la corriente:

$$B=\frac{\mu_0}{D}\,\frac{q\omega}{2\pi}=\frac{\mu_0\omega q}{2\pi D}$$

**Comprobación.** Cada carga se mueve con rapidez $v=\omega D/2$ a una distancia $D/2$ del centro. Por Biot-Savart, $B=\dfrac{\mu_0}{4\pi}\dfrac{qv}{(D/2)^2}=\dfrac{\mu_0\omega q}{2\pi D}$, lo mismo.

**Error común.** Si pones $D$ donde va el radio, el campo sale la mitad. Revisa siempre si el dato es radio o diámetro.
