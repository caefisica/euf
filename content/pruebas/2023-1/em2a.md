---
title: Un anillo cargado de radio R que gira
topics: [magnetostatica]
paper: true
---
# pt
Um anel circular de plástico com raio $R$ possui uma carga $q$ uniformemente distribuída ao longo de seu comprimento. O anel gira com uma frequência angular $\omega$ em torno do seu eixo central. Qual é a magnitude do campo magnético gerado no centro do anel?

- [x] $B=\dfrac{\mu_0\omega q}{4\pi R}$
- [ ] $B=\dfrac{\mu_0\omega q}{2\pi R}$
- [ ] $B=\dfrac{2\pi\mu_0\omega q}{R}$
- [ ] $B=\dfrac{4\pi\mu_0\omega q}{R}$
- [ ] $B=\dfrac{2\mu_0\omega q}{\pi R}$

# es
Un anillo circular de plástico de radio $R$ tiene una carga $q$ distribuida de manera uniforme a lo largo de su longitud. El anillo gira con una frecuencia angular $\omega$ alrededor de su eje central. ¿Cuál es la magnitud del campo magnético que genera en el centro del anillo?

# pistas
1. Una carga que gira equivale a una corriente. ¿Cuánta carga pasa por un punto fijo en cada vuelta?
2. El período es $2\pi/\omega$.
3. En el centro de una espira, todos los tramos están a la misma distancia $R$ y sus campos apuntan igual. Usa la ley de Biot-Savart.

# solución
**La corriente.** Por un punto fijo pasa la carga $q$ en cada período $T=2\pi/\omega$:

$$I=\frac qT=\frac{q\omega}{2\pi}$$

**El campo.** En el centro, cada tramo $\dd l$ de la espira aporta $\dfrac{\mu_0I\,\dd l}{4\pi R^2}$ en la misma dirección. La longitud total es $2\pi R$:

$$B=\frac{\mu_0I}{4\pi R^2}\,(2\pi R)=\frac{\mu_0I}{2R}$$

Al juntar los dos resultados,

$$B=\frac{\mu_0}{2R}\,\frac{q\omega}{2\pi}=\frac{\mu_0\omega q}{4\pi R}$$

**Comprobación.** $q\omega$ es carga entre tiempo, una corriente, y $\mu_0$ por corriente entre longitud es un campo magnético.

**Error común.** Usar $B=\dfrac{\mu_0I}{2\pi R}$, que es el campo de un hilo recto. En el centro de una espira no hay $\pi$ en el denominador.
