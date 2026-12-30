---
title: Razón entre dos longitudes de onda de frenado
topics: [cuantos]
paper: true
---
# pt
Em um modelo simplificado de *bremsstrahlung* em um tubo de raios-X, desprezando perdas de energia por outros processos, podemos considerar a emissão de fótons em desacelerações sucessivas. Considere um elétron com energia cinética inicial de $41{,}3\ \mathrm{keV}$ que produz dois fótons antes de entrar em repouso.

![Um elétron passa perto de um núcleo, desvia-se e emite um fóton. Depois passa perto de um segundo núcleo, desvia-se de novo e emite outro fóton.](fm4a-frenado.svg)

Se o segundo fóton possui um comprimento de onda de $0{,}120\ \mathrm{nm}$, a razão entre os comprimentos de onda do segundo e do primeiro fóton emitido é:

- [x] $3$.
- [ ] $4$.
- [ ] $5$.
- [ ] $1/3$.
- [ ] $1/5$.

# es
En un modelo simplificado de *bremsstrahlung* en un tubo de rayos X, sin tomar en cuenta las pérdidas de energía por otros procesos, podemos considerar que se emiten fotones en desaceleraciones sucesivas. Considera un electrón con energía cinética inicial de $41{,}3\ \mathrm{keV}$ que produce dos fotones antes de quedar en reposo.

![Un electrón pasa cerca de un núcleo, se desvía y emite un fotón. Luego pasa cerca de un segundo núcleo, se desvía otra vez y emite otro fotón.](fm4a-frenado.svg)

Si el segundo fotón tiene una longitud de onda de $0{,}120\ \mathrm{nm}$, la razón entre las longitudes de onda del segundo y del primer fotón emitido es:

# pistas
1. El electrón termina en reposo y no pierde energía de otra forma. ¿Cuánto suman las energías de los dos fotones?
2. La energía de un fotón es $E=\dfrac{hc}{\lambda}$, con $hc\approx1240\ \mathrm{eV\,nm}=1{,}24\ \mathrm{keV\,nm}$.

# errores

1. Divide la energía inicial del electrón entre $E_2$. Falta restarle antes la energía del segundo fotón.
2. Suma la energía del segundo fotón en lugar de restarla. El primero tendría $51{,}7\un{keV}$, más que el electrón.
3. Invierte la razón. Se pide la longitud de onda del segundo fotón entre la del primero, y el segundo tiene menos energía.
4. Invierte la razón y además suma la energía del segundo fotón en lugar de restarla.

# solución
**La conservación de la energía.** El electrón queda en reposo y no hay otras pérdidas. Toda su energía cinética se va en los dos fotones:

$$K=E_1+E_2$$

**El segundo fotón.** Su energía es $\frac{hc}{\lambda_2}$, con $hc=1240\ \mathrm{eV\,nm}=1{,}24\ \mathrm{keV\,nm}$:

$$E_2=\frac{1{,}24\ \mathrm{keV\,nm}}{0{,}120\ \mathrm{nm}}\approx10{,}3\ \mathrm{keV}$$

**El primer fotón.** Se lleva el resto:

$$E_1=K-E_2=41{,}3-10{,}3=31{,}0\ \mathrm{keV}$$

**La razón.** Como $\lambda=\frac{hc}E$, la razón de las longitudes de onda es la inversa de la razón de las energías:

$$\frac{\lambda_2}{\lambda_1}=\frac{hc/E_2}{hc/E_1}=\frac{E_1}{E_2}=\frac{31{,}0}{10{,}3}\approx3$$

**Comprobación.** $\lambda_1=\frac{1{,}24}{31{,}0}=0{,}040\ \mathrm{nm}$, la tercera parte de $0{,}120\ \mathrm{nm}$.

**Error común.** Dividir la energía total entre $E_2$, que da 4, o invertir la razón, que da $\frac13$. Se pide la longitud de onda del segundo fotón entre la del primero.
