---
title: Electrón que oscila en el eje de un anillo
topics: [electrostatica]
paper: true
---
# pt
Um elétron de carga $-e$ e massa $m_e$ é colocado em um ponto do eixo central de um anel fino de raio $R$. O anel é positivamente carregado, possuindo uma densidade linear de carga uniforme $\lambda$, sendo a distância do elétron ao plano do anel dada por $z$. O elétron está confinado a se mover apenas ao longo do eixo do anel. Devido à força eletrostática, ele realiza oscilações de pequena amplitude na vizinhança do centro do anel. Qual é a frequência angular $\omega$ de oscilação do elétron no caso em que $z\ll R$?

- [x] $\omega=\sqrt{\dfrac{\lambda e}{2\epsilon_0m_eR^2}}$
- [ ] $\omega=\sqrt{\dfrac{\lambda e}{2\epsilon_0m_ezR}}$
- [ ] $\omega=\sqrt{\dfrac{\lambda ez}{2\epsilon_0m_eR^3}}$
- [ ] $\omega=\sqrt{\dfrac{\lambda e}{\epsilon_0m_eR^2}}$
- [ ] $\omega=\sqrt{\dfrac{\lambda e}{\epsilon_0m_ezR}}$

# es
Un electrón de carga $-e$ y masa $m_e$ se coloca en un punto del eje central de un anillo delgado de radio $R$. El anillo tiene carga positiva, con densidad lineal de carga uniforme $\lambda$, y la distancia del electrón al plano del anillo es $z$. El electrón solo puede moverse a lo largo del eje del anillo. Por la fuerza electrostática, realiza oscilaciones de pequeña amplitud cerca del centro del anillo. ¿Cuál es la frecuencia angular $\omega$ de oscilación del electrón cuando $z\ll R$?

# pistas
1. Halla el campo en el eje. Todos los puntos del anillo están a la misma distancia del electrón, y por simetría solo sobrevive la componente a lo largo del eje.
2. Para $z\ll R$ la fuerza debe quedar en la forma $F=-kz$.
3. La carga total del anillo es $2\pi R\lambda$, y $\omega=\sqrt{k/m_e}$.

# errores

1. Depende de $z$. En una oscilación armónica la frecuencia no cambia con la posición, y esta se haría infinita en el centro.
2. Depende de $z$. La fuerza ya es proporcional a $z$, y al dividirla entre $z$ para obtener $K$ no debe quedar ninguna.
3. Pierde el $\frac12$. La carga del anillo es $2\pi R\lambda$, y al dividirla entre $4\pi\epsilon_0$ queda $\frac{R\lambda}{2\epsilon_0}$.
4. Tiene dos errores: depende de $z$, que no debe aparecer en una oscilación armónica, y pierde el $\frac12$ de $\frac{2\pi}{4\pi}$.

# solución
**El campo en el eje.** Cada elemento de carga $\dd q$ del anillo está a la misma distancia del electrón, $s=\sqrt{z^2+R^2}$, y produce un campo $\frac{\dd q}{4\pi\epsilon_0s^2}$. Las componentes perpendiculares al eje de dos elementos opuestos se cancelan. Solo suma la componente a lo largo del eje, que lleva el factor $\frac zs$:

$$E_z=\int\frac{\dd q}{4\pi\epsilon_0s^2}\,\frac zs=\frac{(2\pi R\lambda)\,z}{4\pi\epsilon_0(z^2+R^2)^{3/2}}$$

La carga total es la densidad por la longitud, $2\pi R\lambda$. Se simplifica:

$$E_z=\frac{\lambda R}{2\epsilon_0}\,\frac z{(z^2+R^2)^{3/2}}$$

**La aproximación.** Se saca $R^2$ del paréntesis:

$$(z^2+R^2)^{3/2}=R^3\left(1+\frac{z^2}{R^2}\right)^{3/2}\approx R^3$$

porque $\frac{z^2}{R^2}\ll1$. La fuerza sobre el electrón, de carga $-e$, es

$$F_z=-eE_z\approx-\frac{\lambda e}{2\epsilon_0R^2}\,z$$

**La oscilación.** Es proporcional a $z$ y apunta hacia el centro, como la fuerza de un resorte, $F=-Kz$, con

$$K=\frac{\lambda e}{2\epsilon_0R^2}$$

La ecuación $m_e\ddot z=-Kz$ es la de un oscilador armónico de frecuencia angular

$$\omega=\sqrt{\frac K{m_e}}=\sqrt{\frac{\lambda e}{2\epsilon_0m_eR^2}}$$

**Comprobación.** $\frac\lambda{\epsilon_0}$ se mide en voltios, así que $\frac{\lambda e}{\epsilon_0}$ es una energía. Dividida entre $m_eR^2$ da $\frac{\mathrm J}{\mathrm{kg\,m^2}}=\mathrm{s^{-2}}$, las unidades de $\omega^2$.

**Atajo.** En una oscilación armónica $\omega$ no depende de la posición. Toda opción con $z$ queda descartada, y solo falta decidir el factor numérico.
