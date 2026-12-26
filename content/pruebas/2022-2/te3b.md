---
title: Barra metálica entre dos cuerpos a 700 K y 300 K
topics: [procesos]
paper: true
---
# pt
Uma barra maciça de uma determinada liga metálica tem um comprimento de $2{,}00\un{m}$ e uma seção transversal uniforme de $20{,}0\un{cm^2}$. Ela conecta, através de suas extremidades, dois corpos com capacidades térmicas infinitas, um deles à temperatura de $700\un{K}$ e outro à temperatura de $300\un{K}$. Todo o sistema se encontra no vácuo. Depois de um tempo suficientemente longo, observa-se que uma corrente de calor de $50{,}0\un{J/s}$ atravessa a seção transversal da barra. A condutividade térmica desta barra é:

- [x] 125 W/m·K.
- [ ] 250 W/m·K.
- [ ] 375 W/m·K.
- [ ] 50,0 W/m·K.
- [ ] 75,0 W/m·K.

# es
Una barra maciza de cierta aleación metálica tiene una longitud de $2{,}00\un{m}$ y una sección transversal uniforme de $20{,}0\un{cm^2}$. Sus extremos conectan dos cuerpos con capacidades térmicas infinitas, uno a la temperatura de $700\un{K}$ y el otro a la temperatura de $300\un{K}$. Todo el sistema está en el vacío. Después de un tiempo suficientemente largo, se observa que una corriente de calor de $50{,}0\un{J/s}$ atraviesa la sección transversal de la barra. La conductividad térmica de esta barra es:

# pistas
1. Las capacidades infinitas mantienen fijas las dos temperaturas. Después de un tiempo largo, la corriente de calor es la misma en toda la barra.
2. La ley de Fourier para una barra uniforme es $\dot Q=kA\,\dfrac{\Delta T}{L}$.
3. Pasa el área a metros cuadrados: $1\un{cm^2}=10^{-4}\un{m^2}$.

# solución
En el régimen estacionario la temperatura cae de forma lineal a lo largo de la barra, y la ley de Fourier da

$$\dot Q=kA\,\frac{\Delta T}{L}\quad\Rightarrow\quad k=\frac{\dot Q\,L}{A\,\Delta T}$$

Los datos son $A=20{,}0\un{cm^2}=2{,}00\times10^{-3}\un{m^2}$ y $\Delta T=700\un{K}-300\un{K}=400\un{K}$. Entonces

$$k=\frac{50{,}0\cdot2{,}00}{2{,}00\times10^{-3}\cdot400}=125\un{W/(m\cdot K)}$$

**Comprobación.** Las unidades salen bien: $\un{W\cdot m/(m^2\cdot K)}=\un{W/(m\cdot K)}$. El valor es propio de un buen conductor metálico: el del cobre está cerca de $400$.

**Error común.** Usar la temperatura de un extremo en lugar de la diferencia. Lo que empuja el calor es $\Delta T$. El vacío importa por otra razón: el aire no se lleva calor por los costados.
