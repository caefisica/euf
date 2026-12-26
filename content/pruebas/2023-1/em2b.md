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

# solución
El anillo da una vuelta en un tiempo $2\pi/\omega$, así que equivale a una espira con corriente

$$I=\frac{q\omega}{2\pi}$$

El campo en el centro de una espira de radio $r=D/2$ es

$$B=\frac{\mu_0I}{2r}=\frac{\mu_0I}{D}$$

Entonces

$$B=\frac{\mu_0\omega q}{2\pi D}$$

**Comprobación.** Cada carga se mueve con rapidez $v=\omega D/2$ a una distancia $D/2$ del centro. Por Biot-Savart, $B=\dfrac{\mu_0}{4\pi}\dfrac{qv}{(D/2)^2}=\dfrac{\mu_0\omega q}{2\pi D}$, lo mismo.

**Error común.** Si pones $D$ donde va el radio, el campo sale la mitad. Revisa siempre si el dato es radio o diámetro.
