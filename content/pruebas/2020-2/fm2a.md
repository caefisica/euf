---
title: Longitud de onda de un electrón de 2 keV
topics: [cuantos]
paper: true
---
# pt
Qual é o comprimento de onda de de Broglie para um elétron com energia *cinética* de 2 keV?

Indique a alternativa **que mais se aproxima** do resultado.

- [x] $3\times10^{-11}$ m.
- [ ] $3\times10^{-12}$ m.
- [ ] $3\times10^{-10}$ m.
- [ ] $3\times10^{-9}$ m.
- [ ] $3\times10^{-8}$ m.

# es
¿Cuál es la longitud de onda de de Broglie de un electrón con energía *cinética* de 2 keV?

Indica la alternativa **que más se aproxima** al resultado.

# pistas
1. $\lambda=h/p$. Primero decide si el electrón es relativista: compara 2 keV con su energía de reposo, 511 keV.
2. Con $K=p^2/(2m)$ se llega a $\lambda=\dfrac{hc}{\sqrt{2mc^2K}}$. Usa $hc\approx1240\ \mathrm{eV\,nm}$.

# errores

1. Corresponde a un electrón de unos $150\un{keV}$. Con $2\un{keV}$ el momento es menor y la longitud de onda, mayor.
2. Corresponde a un electrón de unos $17\un{eV}$. Es la más cercana si se usa $\lambda=\frac{hc}E$, pero esa fórmula es para fotones.
3. Corresponde a un electrón de unos $0{,}2\un{eV}$, diez mil veces menos energía que $2\un{keV}$.
4. Corresponde a un electrón de unos $0{,}002\un{eV}$, un millón de veces menos energía que $2\un{keV}$.

# solución
**¿Hace falta relatividad?** La energía en reposo del electrón es $mc^2=511\un{keV}$. La energía cinética, $2\un{keV}$, es 250 veces menor. Vale la fórmula clásica:

$$K=\frac{p^2}{2m}\quad\Rightarrow\quad p=\sqrt{2mK}$$

**El momento.** Se multiplica por $c$, para usar $mc^2$ en keV:

$$pc=\sqrt{2(mc^2)K}=\sqrt{2(511)(2)}\un{keV}=\sqrt{2044}\un{keV}\approx45\un{keV}$$

**La longitud de onda.** De Broglie dice $\lambda=\dfrac hp$. Se multiplica arriba y abajo por $c$:

$$\lambda=\frac{hc}{pc}\approx\frac{1240\un{eV\,nm}}{4{,}5\times10^4\un{eV}}\approx0{,}027\un{nm}$$

En metros son $2{,}7\times10^{-11}\un{m}$. La opción más cercana es $3\times10^{-11}\un{m}$.

**Comprobación.** Un electrón de $100\un{eV}$ tiene $\lambda\approx0{,}12\un{nm}$. Como $\lambda\propto1/\sqrt K$, con 20 veces más energía se divide entre $\sqrt{20}\approx4{,}5$, y da $0{,}027\un{nm}$.

**Error común.** Usar $\lambda=\dfrac{hc}E$ con $2\un{keV}$. Da $6\times10^{-10}\un{m}$, pero esa fórmula es para fotones, que no tienen masa.
