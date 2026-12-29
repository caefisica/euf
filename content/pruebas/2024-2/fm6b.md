---
title: Fotón de 2 pm dispersado a 60°
topics: [cuantos]
paper: true
---
# pt
Radiação eletromagnética com comprimento de onda de $2\ \mathrm{pm}$ incide em elétrons estacionários. A interação da radiação com um dos elétrons resulta em um fóton espalhado que é detectado a $60^\circ$ da direção da radiação incidente. Qual foi, aproximadamente, a energia transferida para o elétron? (Observação: considere $h/mc=2\ \mathrm{pm}$, onde $h$ é a constante de Planck, $m$ é a massa do elétron e $c$ é a velocidade da luz no vácuo.)

- [x] $200\ \mathrm{keV}$
- [ ] $10\ \mathrm{keV}$
- [ ] $50\ \mathrm{keV}$
- [ ] $70\ \mathrm{keV}$
- [ ] $300\ \mathrm{keV}$

# es
Radiación electromagnética con longitud de onda de $2\ \mathrm{pm}$ incide sobre electrones en reposo. La interacción de la radiación con uno de los electrones produce un fotón dispersado que se detecta a $60^\circ$ de la dirección de la radiación incidente. ¿Cuánta energía se transfirió, aproximadamente, al electrón? (Observación: considera $h/mc=2\ \mathrm{pm}$, donde $h$ es la constante de Planck, $m$ es la masa del electrón y $c$ es la velocidad de la luz en el vacío.)

# pistas
1. Es la dispersión de Compton: el fotón pierde energía y su longitud de onda crece.
2. Halla la nueva longitud de onda con $\Delta\lambda=\dfrac{h}{mc}(1-\cos\theta)$.
3. El electrón recibe la diferencia de energía entre los dos fotones. Usa $hc\approx1240\ \mathrm{keV\cdot pm}$.

# errores

1. Esa energía corresponde a un fotón dispersado a unos $10^\circ$, no a $60^\circ$.
2. Esa energía corresponde a un fotón dispersado a unos $24^\circ$, no a $60^\circ$.
3. Esa energía corresponde a un fotón dispersado a unos $29^\circ$, no a $60^\circ$.
4. Esa energía corresponde a un fotón dispersado a unos $86^\circ$. A $60^\circ$ el fotón pierde un tercio de sus $620\ \mathrm{keV}$, no casi la mitad.

# solución
El choque de un fotón con un electrón en reposo es el efecto Compton. La conservación de la energía y del momento da cuánto crece la longitud de onda del fotón cuando se desvía un ángulo $\theta$:

$$\Delta\lambda=\frac{h}{mc}(1-\cos\theta)$$

**El fotón dispersado.** Con $h/mc=2\ \mathrm{pm}$ y $\cos60^\circ=\frac12$:

$$\Delta\lambda=2\left(1-\frac12\right)\mathrm{pm}=1\ \mathrm{pm}$$

$$\lambda'=\lambda+\Delta\lambda=3\ \mathrm{pm}$$

**La energía transferida.** El electrón recibe lo que pierde el fotón, cuya energía es $hc/\lambda$:

$$K=\frac{hc}\lambda-\frac{hc}{\lambda'}=hc\left(\frac1\lambda-\frac1{\lambda'}\right)$$

En estas unidades, $hc=1240\ \mathrm{eV\,nm}=1240\ \mathrm{keV\,pm}$:

$$K=1240\left(\frac12-\frac13\right)\mathrm{keV}$$

$$K=\frac{1240}{6}\ \mathrm{keV}\approx207\ \mathrm{keV}$$

La alternativa más cercana es $200\ \mathrm{keV}$.

**Comprobación.** El fotón incidente tiene $1240/2\approx620\ \mathrm{keV}$ y el dispersado $1240/3\approx413\ \mathrm{keV}$. La diferencia es $207\ \mathrm{keV}$, menor que la energía inicial, como debe ser.

**Error común.** Dar la energía que se queda el fotón dispersado, $\approx413\ \mathrm{keV}$. La pregunta pide la diferencia, que es lo que recibe el electrón.
