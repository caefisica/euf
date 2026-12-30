---
title: Energía que un fotón entrega al electrón
topics: [cuantos]
paper: true
---
# pt
Um fóton com energia de $496\un{keV}$ sofre espalhamento Compton, sendo $0{,}50\times10^{-3}\un{nm}$ o desvio em seu comprimento de onda. Qual a energia cinética final do elétron envolvido na colisão?

- [x] $83\un{keV}$
- [ ] $0{,}30\un{keV}$
- [ ] $99\un{keV}$
- [ ] $124\un{keV}$
- [ ] $496\un{keV}$

# es
Un fotón con energía de $496\un{keV}$ sufre dispersión Compton, y su longitud de onda cambia en $0{,}50\times10^{-3}\un{nm}$. ¿Cuál es la energía cinética final del electrón que participa en la colisión?

# pistas
1. La energía que pierde el fotón la gana el electrón.
2. Halla la longitud de onda inicial con $\lambda=hc/E$ y $hc=1240\un{eV\cdot nm}$.
3. En la dispersión Compton la longitud de onda aumenta. Calcula la energía del fotón con la nueva longitud de onda.

# errores

1. Es demasiado pequeña. La longitud de onda del fotón crece una quinta parte, así que pierde una fracción parecida de su energía, no una milésima.
2. Usa $K\approx E\,\Delta\lambda/\lambda$, que solo vale si $\Delta\lambda$ es mucho menor que $\lambda$. En el denominador va $\lambda'=\lambda+\Delta\lambda$.
3. Resta $\Delta\lambda$ en lugar de sumarlo: $496\cdot0{,}50/2{,}0=124$. Al dispersarse, el fotón pierde energía y su longitud de onda aumenta.
4. Es toda la energía del fotón. En la dispersión Compton el fotón no desaparece: sale con unos $413\un{keV}$.

# solución
El electrón está casi en reposo antes del choque. Por conservación de la energía, su energía cinética final es la que pierde el fotón:

$$K=E-E'$$

La energía de un fotón es $E=hc/\lambda$, con $hc=1240\un{eV\cdot nm}$.

**Longitud de onda inicial.** Con $E=496\un{keV}=4{,}96\times10^5\un{eV}$,

$$\lambda=\frac{1240\un{eV\cdot nm}}{4{,}96\times10^5\un{eV}}=2{,}50\times10^{-3}\un{nm}$$

**Longitud de onda final.** El fotón pierde energía, así que su longitud de onda aumenta:

$$\lambda'=\lambda+\Delta\lambda$$

$$\lambda'=(2{,}50+0{,}50)\times10^{-3}\un{nm}=3{,}00\times10^{-3}\un{nm}$$

**Energía final del fotón.** Como $E\lambda=E'\lambda'=hc$,

$$E'=E\,\frac{\lambda}{\lambda'}=496\un{keV}\cdot\frac{2{,}50}{3{,}00}$$

$$E'=496\un{keV}\cdot\frac56\approx413\un{keV}$$

**Energía del electrón.** El fotón pierde la sexta parte de su energía:

$$K=\frac{496\un{keV}}{6}\approx83\un{keV}$$

**Comprobación.** El desvío Compton es $\Delta\lambda=\lambda_C(1-\cos\theta)$, con $\lambda_C=2{,}43\times10^{-3}\un{nm}$, y no puede pasar de $2\lambda_C=4{,}86\times10^{-3}\un{nm}$. El valor dado cabe: corresponde a $\cos\theta\approx0{,}79$.

**Error común.** Usar $K\approx E\,\Delta\lambda/\lambda$, que da $99\un{keV}$. Esa aproximación solo vale si $\Delta\lambda$ es mucho menor que $\lambda$, y aquí es la quinta parte. El cálculo exacto lleva $\lambda'$ en el denominador: $K=E\,\Delta\lambda/\lambda'$.
