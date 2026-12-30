---
title: Un electrón que se frena y emite dos fotones
topics: [cuantos]
paper: true
---
# pt
Em um modelo simplificado de *bremsstrahlung* em um tubo de raios-X, desprezando perdas de energia por outros processos, podemos considerar a emissão de fótons por desacelerações sucessivas de elétrons. Considere um elétron com energia cinética inicial de $41{,}3\ \mathrm{keV}$ que produz dois fótons antes de entrar em repouso.

![Um elétron passa perto de um núcleo, desvia-se e emite um fóton. Depois passa perto de um segundo núcleo, desvia-se de novo e emite outro fóton.](fm4a-frenado.svg)

Se o segundo fóton possui um comprimento de onda de $0{,}120\ \mathrm{nm}$, o comprimento de onda do primeiro fóton emitido é:

- [x] $0{,}040\ \mathrm{nm}$.
- [ ] $0{,}030\ \mathrm{nm}$.
- [ ] $0{,}120\ \mathrm{nm}$.
- [ ] $0{,}300\ \mathrm{nm}$.
- [ ] $0{,}024\ \mathrm{nm}$.

# es
En un modelo simplificado de *bremsstrahlung* en un tubo de rayos X, sin tomar en cuenta las pérdidas de energía por otros procesos, podemos considerar que se emiten fotones por desaceleraciones sucesivas de los electrones. Considera un electrón con energía cinética inicial de $41{,}3\ \mathrm{keV}$ que produce dos fotones antes de quedar en reposo.

![Un electrón pasa cerca de un núcleo, se desvía y emite un fotón. Luego pasa cerca de un segundo núcleo, se desvía otra vez y emite otro fotón.](fm4a-frenado.svg)

Si el segundo fotón tiene una longitud de onda de $0{,}120\ \mathrm{nm}$, la longitud de onda del primer fotón emitido es:

# pistas
1. El electrón termina en reposo y no pierde energía de otra forma. ¿Cuánto suman las energías de los dos fotones?
2. La energía de un fotón es $E=\dfrac{hc}{\lambda}$, con $hc\approx1240\ \mathrm{eV\,nm}=1{,}24\ \mathrm{keV\,nm}$.

# errores

1. Da al primer fotón toda la energía inicial. Falta restar los $10{,}3\un{keV}$ que se lleva el segundo.
2. Supone que los dos fotones son iguales. Sumarían $20{,}7\un{keV}$, la mitad de la energía del electrón.
3. Ese fotón tendría solo $4{,}1\un{keV}$. Con los $10{,}3\un{keV}$ del segundo no se llega a los $41{,}3\un{keV}$ del electrón.
4. Suma la energía del segundo fotón en lugar de restarla. El primero tendría $51{,}7\un{keV}$, más que el electrón.

# solución
**La conservación de la energía.** El electrón queda en reposo y no hay otras pérdidas. Toda su energía cinética se va en los dos fotones:

$$K=E_1+E_2$$

**El segundo fotón.** Su energía es $\frac{hc}{\lambda_2}$, con $hc=1240\ \mathrm{eV\,nm}=1{,}24\ \mathrm{keV\,nm}$:

$$E_2=\frac{1{,}24\ \mathrm{keV\,nm}}{0{,}120\ \mathrm{nm}}\approx10{,}3\ \mathrm{keV}$$

**El primer fotón.** Se lleva el resto:

$$E_1=K-E_2=41{,}3-10{,}3=31{,}0\ \mathrm{keV}$$

Su longitud de onda es

$$\lambda_1=\frac{hc}{E_1}=\frac{1{,}24\ \mathrm{keV\,nm}}{31{,}0\ \mathrm{keV}}=0{,}040\ \mathrm{nm}$$

**Comprobación.** $E_1$ es el triple de $E_2$. Como $\lambda$ es inversa a la energía, $\lambda_1$ debe ser la tercera parte de $\lambda_2=0{,}120\ \mathrm{nm}$, y lo es.

**Error común.** Dar al primer fotón toda la energía inicial. Sale $\frac{1{,}24}{41{,}3}=0{,}030\ \mathrm{nm}$. Es la longitud de onda mínima del tubo, que solo aparece si el electrón emite un único fotón.
