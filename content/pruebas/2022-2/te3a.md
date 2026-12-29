---
title: Conductividad de una barra entre dos temperaturas
topics: [procesos]
paper: true
---
# pt
Uma barra maciça de uma determinada liga metálica tem um comprimento de $1{,}00\un{m}$ e uma seção transversal uniforme de $10{,}0\un{cm^2}$. Ela conecta, através de suas extremidades, dois corpos com capacidades térmicas infinitas, um deles à temperatura de $500\un{K}$ e outro à temperatura de $300\un{K}$. Todo o sistema se encontra no vácuo. Depois de um tempo suficientemente longo, observa-se que uma corrente de calor de $50{,}0\un{J/s}$ atravessa a seção transversal da barra. A condutividade térmica desta barra é:

- [x] 250 W/m·K.
- [ ] 500 W/m·K.
- [ ] 750 W/m·K.
- [ ] 100 W/m·K.
- [ ] 150 W/m·K.

# es
Una barra maciza de cierta aleación metálica tiene una longitud de $1{,}00\un{m}$ y una sección transversal uniforme de $10{,}0\un{cm^2}$. Sus extremos conectan dos cuerpos con capacidades térmicas infinitas, uno a la temperatura de $500\un{K}$ y el otro a la temperatura de $300\un{K}$. Todo el sistema está en el vacío. Después de un tiempo suficientemente largo, se observa que una corriente de calor de $50{,}0\un{J/s}$ atraviesa la sección transversal de la barra. La conductividad térmica de esta barra es:

# pistas
1. Las capacidades infinitas mantienen fijas las dos temperaturas. Después de un tiempo largo, la corriente de calor es la misma en toda la barra.
2. La ley de Fourier para una barra uniforme es $\dot Q=kA\,\dfrac{\Delta T}{L}$.
3. Pasa el área a metros cuadrados: $1\un{cm^2}=10^{-4}\un{m^2}$.

# errores

1. Con esa conductividad pasarían $100\un{J/s}$, el doble de lo observado.
2. Con esa conductividad pasarían $150\un{J/s}$, el triple de lo observado.
3. Usa los $500\un{K}$ del extremo caliente en lugar de la diferencia de temperaturas, que es de $200\un{K}$.
4. Con esa conductividad pasarían solo $30\un{J/s}$, menos de lo observado.

# solución
**Ley de Fourier.** La corriente de calor $\dot Q$ que cruza una sección de área $A$ es proporcional a lo rápido que cae la temperatura a lo largo de la barra. La constante $k$ es la conductividad térmica:

$$\dot Q=-kA\,\frac{\dd T}{\dd x}$$

El signo menos indica que el calor va de lo caliente a lo frío.

**Régimen estacionario.** Los cuerpos de los extremos tienen capacidad térmica infinita, así que sus temperaturas no cambian. Después de mucho tiempo, la temperatura de cada punto de la barra tampoco cambia. En el vacío no hay aire que se lleve calor por los costados, y se desprecia la radiación. Entonces la misma $\dot Q$ cruza todas las secciones, y $\dd T/\dd x$ es constante:

$$\frac{\dd T}{\dd x}=\frac{T_f-T_q}{L}=-\frac{\Delta T}{L}$$

Aquí $T_q$ y $T_f$ son las temperaturas de los extremos caliente y frío, y $\Delta T=T_q-T_f$. Se reemplaza y se despeja $k$:

$$\dot Q=kA\,\frac{\Delta T}{L}\quad\Rightarrow\quad k=\frac{\dot Q\,L}{A\,\Delta T}$$

**Datos en unidades del SI.** Como $1\un{cm^2}=10^{-4}\un{m^2}$,

$$A=10{,}0\un{cm^2}=1{,}00\times10^{-3}\un{m^2}$$

$$\Delta T=500\un{K}-300\un{K}=200\un{K}$$

**Resultado.**

$$k=\frac{(50{,}0\un{W})(1{,}00\un{m})}{(1{,}00\times10^{-3}\un{m^2})(200\un{K})}$$

$$k=\frac{50{,}0}{0{,}200}\un{W/(m\cdot K)}=250\un{W/(m\cdot K)}$$

**Comprobación.** Las unidades salen bien: $\un{W\cdot m/(m^2\cdot K)}=\un{W/(m\cdot K)}$. El valor es propio de un buen conductor metálico: el del cobre está cerca de $400$.

**Error común.** Usar la temperatura de un extremo en lugar de la diferencia. Lo que empuja el calor es $\Delta T$. El vacío importa por otra razón: el aire no se lleva calor por los costados.
