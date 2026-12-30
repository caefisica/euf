---
title: De Planck a Rayleigh-Jeans y Stefan-Boltzmann
topics: [cuantos]
---

# pt

A lei de radiação de Planck permite obter a seguinte densidade de energia do espectro de corpo negro de uma cavidade à temperatura $T$:

$$\rho(\nu)d\nu=\frac{8\pi\nu^2}{c^3}\frac{d\nu}{e^{h\nu/kT}-1}.$$

(a) Expresse a densidade de energia em função do comprimento de onda $\lambda=c/\nu$ no lugar da frequência $\nu$.

(b) Mostre que para comprimentos de onda longos e altas temperaturas, o resultado anterior se reduz à lei clássica de Rayleigh-Jeans.

(c) Obtenha a lei de Stefan-Boltzmann a partir da lei de radiação de Planck. Note que a radiância $R(\lambda)$, que é o fluxo de energia por unidade de área em uma pequena abertura da cavidade, é dada por $R(\lambda)=c\rho(\lambda)/4$.

# es

La ley de radiación de Planck permite obtener la siguiente densidad de energía del espectro de cuerpo negro de una cavidad a temperatura $T$:

$$\rho(\nu)d\nu=\frac{8\pi\nu^2}{c^3}\frac{d\nu}{e^{h\nu/kT}-1}.$$

(a) Expresa la densidad de energía en función de la longitud de onda $\lambda=c/\nu$ en lugar de la frecuencia $\nu$.

(b) Muestra que, para longitudes de onda largas y temperaturas altas, el resultado anterior se reduce a la ley clásica de Rayleigh-Jeans.

(c) Obtén la ley de Stefan-Boltzmann a partir de la ley de radiación de Planck. La radiancia $R(\lambda)$, que es el flujo de energía por unidad de área en una pequeña abertura de la cavidad, está dada por $R(\lambda)=c\rho(\lambda)/4$.

# pistas

(a) A la fórmula impresa le falta un factor $h\nu$ para ser una densidad de energía: añádelo. Usa $\rho(\lambda)d\lambda=\rho(\nu)d\nu$, con $|d\nu|=c\,d\lambda/\lambda^2$.

(b) Si $hc/\lambda kT\ll1$, usa $e^x\approx1+x$.

(c) Integra $R(\lambda)$ con $x=hc/\lambda kT$. Necesitas $\displaystyle\int_0^\infty\frac{x^3}{e^x-1}\,dx=\frac{\pi^4}{15}$.

# resultados

(a) $\rho(\lambda)d\lambda=\dfrac{8\pi hc}{\lambda^5}\,\dfrac{d\lambda}{e^{hc/\lambda kT}-1}$

La fórmula impresa omite el factor $h\nu$. Tal como está, da $\dfrac{8\pi}{\lambda^4}\,\dfrac{d\lambda}{e^{hc/\lambda kT}-1}$, que cuenta fotones, no energía.

(b) Tu respuesta debe usar $e^{hc/\lambda kT}-1\approx hc/\lambda kT$ y llegar a $\rho(\lambda)\approx\dfrac{8\pi kT}{\lambda^4}$

(c) $R=\sigma T^4$, con $\sigma=\dfrac{2\pi^5k^4}{15\,h^3c^2}$

# solución

(a) **La fórmula impresa.** $8\pi\nu^2d\nu/c^3$ es el número de modos por unidad de volumen, y $1/(e^{h\nu/kT}-1)$ el número medio de fotones por modo. Para tener energía falta multiplicar por la de cada fotón, $h\nu$:

$$\rho(\nu)d\nu=\frac{8\pi h\nu^3}{c^3}\,\frac{d\nu}{e^{h\nu/kT}-1}$$

**Cambio de variable.** La energía en un intervalo es la misma en las dos variables. Con $\nu=c/\lambda$ y $|d\nu|=c\,d\lambda/\lambda^2$:

$$\rho(\lambda)d\lambda=\frac{8\pi h}{\lambda^3}\,\frac1{e^{hc/\lambda kT}-1}\,\frac{c\,d\lambda}{\lambda^2}$$

$$\rho(\lambda)d\lambda=\frac{8\pi hc}{\lambda^5}\,\frac{d\lambda}{e^{hc/\lambda kT}-1}$$

(b) Con $\lambda$ y $T$ grandes, $hc/\lambda kT\ll1$:

$$e^{hc/\lambda kT}-1\approx\frac{hc}{\lambda kT}$$

$$\rho(\lambda)\approx\frac{8\pi hc}{\lambda^5}\cdot\frac{\lambda kT}{hc}=\frac{8\pi kT}{\lambda^4}$$

Es la ley de Rayleigh-Jeans: $h$ desaparece y cada modo tiene la energía clásica $kT$.

(c) **Radiancia total.** Se suma sobre todas las longitudes de onda:

$$R=\frac c4\int_0^\infty\rho(\lambda)\,d\lambda=2\pi hc^2\int_0^\infty\frac{\lambda^{-5}\,d\lambda}{e^{hc/\lambda kT}-1}$$

**Cambio de variable.** Con $x=hc/\lambda kT$, $\lambda=hc/xkT$ y $|d\lambda|=\dfrac{hc}{kT}\,\dfrac{dx}{x^2}$:

$$\lambda^{-5}|d\lambda|=\bigg(\frac{kT}{hc}\bigg)^4x^3\,dx$$

$$R=\frac{2\pi k^4T^4}{h^3c^2}\int_0^\infty\frac{x^3}{e^x-1}\,dx$$

**Integral.** Con $\dfrac1{e^x-1}=\displaystyle\sum_{n=1}^\infty e^{-nx}$ y $\displaystyle\int_0^\infty x^3e^{-nx}dx=\frac6{n^4}$:

$$\int_0^\infty\frac{x^3}{e^x-1}\,dx=6\sum_{n=1}^\infty\frac1{n^4}=6\cdot\frac{\pi^4}{90}=\frac{\pi^4}{15}$$

**Resultado.**

$$R=\sigma T^4,\qquad\sigma=\frac{2\pi^5k^4}{15\,h^3c^2}$$

Con los valores de las constantes, $\sigma\approx5{,}67\times10^{-8}\ \mathrm{W/(m^2K^4)}$.
