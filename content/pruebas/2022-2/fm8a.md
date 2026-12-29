---
title: Dos fotones de frenado en un tubo de 62,0 kV
topics: [cuantos]
paper: true
---
# pt
Em um tubo de raios X, elétrons são acelerados através de uma diferença de potencial de $62{,}0\un{kV}$ entre o cátodo e o ânodo. Suponha que, ao colidir com o ânodo, um elétron vai ao repouso após emitir dois fótons de comprimentos de onda $\lambda_1$ e $\lambda_2$, ambos do espectro contínuo, ou seja, foram produzidos através do processo de *bremsstrahlung*. Se $\lambda_2=4\lambda_1$, então $\lambda_1$ é igual a

- [x] $0{,}0250\un{nm}$
- [ ] $0{,}0500\un{nm}$
- [ ] $0{,}0124\un{nm}$
- [ ] $0{,}0248\un{nm}$
- [ ] $0{,}248\un{nm}$

# es
En un tubo de rayos X, los electrones se aceleran con una diferencia de potencial de $62{,}0\un{kV}$ entre el cátodo y el ánodo. Supón que, al chocar con el ánodo, un electrón queda en reposo después de emitir dos fotones de longitudes de onda $\lambda_1$ y $\lambda_2$, ambos del espectro continuo, es decir, producidos por el proceso de *bremsstrahlung*. Si $\lambda_2=4\lambda_1$, entonces $\lambda_1$ es igual a

# pistas
1. El electrón llega con energía cinética $eV$ y termina en reposo. ¿A dónde fue toda esa energía?
2. La energía de un fotón es $hc/\lambda$. El de longitud de onda cuatro veces mayor lleva cuatro veces menos energía.
3. Usa $hc\approx1240\un{eV\,nm}$.

# errores

1. Los dos fotones sumarían $24{,}8+6{,}2=31{,}0\un{keV}$, la mitad de la energía del electrón.
2. Ese fotón tendría $100\un{keV}$, más que los $62{,}0\un{keV}$ del electrón.
3. Los dos fotones sumarían $50{,}0+12{,}5=62{,}5\un{keV}$, un poco más que los $62{,}0\un{keV}$ del electrón.
4. Los dos fotones sumarían solo $5{,}00+1{,}25=6{,}25\un{keV}$, unas diez veces menos que la energía del electrón.

# solución
La energía se conserva. El electrón llega al ánodo con la energía cinética $eV$ que ganó en el tubo y queda en reposo, así que toda esa energía pasa a los dos fotones.

**La energía de los fotones.** Un fotón de longitud de onda $\lambda$ lleva $hc/\lambda$:

$$eV=\frac{hc}{\lambda_1}+\frac{hc}{\lambda_2}$$

**La relación entre los dos.** Reemplazamos $\lambda_2=4\lambda_1$ y sacamos factor común:

$$eV=\frac{hc}{\lambda_1}\left(1+\frac14\right)=\frac54\,\frac{hc}{\lambda_1}$$

**La longitud de onda.** Despejamos $\lambda_1$. Con $V=62{,}0\un{kV}$, $eV=62{,}0\times10^3\un{eV}$, y $hc=1240\un{eV\,nm}$:

$$\lambda_1=\frac54\,\frac{hc}{eV}=\frac54\cdot\frac{1240\un{eV\,nm}}{62{,}0\times10^3\un{eV}}$$

$$\lambda_1=\frac54\cdot0{,}0200\un{nm}=0{,}0250\un{nm}$$

**Comprobación.** Los fotones llevan $49{,}6\un{keV}$ y $12{,}4\un{keV}$, que suman $62{,}0\un{keV}$. Además, $\lambda_1$ es mayor que la mínima del tubo, $hc/eV=0{,}0200\un{nm}$, que corresponde a un solo fotón con toda la energía.

**Error común.** Multiplicar en lugar de dividir: el fotón de mayor longitud de onda es el de **menor** energía.
