---
title: Energía en un capacitor de discos
topics: [electrostatica, circuitos]
paper: true
---
# pt
Considere um capacitor de placas paralelas, carregado com uma carga $q$ e constituído por dois discos de raio $R$ separados por uma distância $d\ll R$. Qual é a energia $U$ armazenada no campo elétrico entre as placas?

- [x] $U=\dfrac{q^2d}{2\pi\epsilon_0R^2}$
- [ ] $U=\dfrac{q^2d}{\pi\epsilon_0R^2}$
- [ ] $U=\dfrac{q^2}{\pi\epsilon_0R}$
- [ ] $U=\dfrac{q^2R}{4\epsilon_0d^2}$
- [ ] $U=\dfrac{q^2R^2}{2\pi\epsilon_0d^3}$

# es
Considera un capacitor de placas paralelas, cargado con una carga $q$ y formado por dos discos de radio $R$ separados por una distancia $d\ll R$. ¿Cuál es la energía $U$ almacenada en el campo eléctrico entre las placas?

# pistas
1. Como $d\ll R$, el campo entre las placas es casi uniforme y puedes ignorar los bordes.
2. La capacitancia de placas paralelas es $C=\epsilon_0A/d$. ¿Cuál es el área de un disco?
3. Con la carga como dato, conviene escribir la energía con $q$ y $C$.

# solución
Las placas son discos de área $\pi R^2$, así que

$$C=\frac{\epsilon_0\pi R^2}{d}$$

La energía de un capacitor con carga $q$ es

$$U=\frac{q^2}{2C}=\frac{q^2d}{2\pi\epsilon_0R^2}$$

**Comprobación.** El campo es $E=\dfrac{q}{\epsilon_0\pi R^2}$ y el volumen entre las placas es $\pi R^2d$. Entonces

$$\frac12\epsilon_0E^2\,(\pi R^2d)=\frac{q^2d}{2\pi\epsilon_0R^2}$$

que es el mismo resultado.

**Error común.** Escribir $U=qV$, sin el $\frac12$, da el doble. La diferencia de potencial crece mientras el capacitor se carga, y la carga pasa en promedio por la mitad de $V$.
