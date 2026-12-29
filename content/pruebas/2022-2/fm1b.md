---
title: Longitud de onda de un electrón acelerado por 4,0 V
topics: [cuantos]
paper: true
---
# pt
Um elétron é acelerado desde o repouso entre as placas de um capacitor. Se a diferença de potencial entre as placas é $4{,}0\un{V}$, qual o comprimento de onda final do elétron? Admita o limite não relativístico.

- [x] $6{,}2\times10^{-10}\un{m}$
- [ ] $6{,}2\times10^{-6}\un{m}$
- [ ] $3{,}1\times10^{-13}\un{m}$
- [ ] $3{,}1\times10^{-10}\un{m}$
- [ ] $1{,}2\times10^{-11}\un{m}$

# es
Un electrón se acelera desde el reposo entre las placas de un capacitor. Si la diferencia de potencial entre las placas es $4{,}0\un{V}$, ¿cuál es la longitud de onda final del electrón? Supón el límite no relativista.

# pistas
1. La longitud de onda de una partícula con masa es la de De Broglie: $\lambda=h/p$.
2. El electrón gana una energía cinética $K=eV$, y en el límite no relativista $K=\dfrac{p^2}{2m}$.
3. Multiplica arriba y abajo por $c$ y usa $hc\approx1240\un{eV\,nm}$ y $mc^2\approx5{,}11\times10^5\un{eV}$.

# errores

1. Es diez mil veces mayor. Correspondería a un electrón casi quieto, acelerado con menos de un microvoltio.
2. Pide $pc\approx4{,}0\un{MeV}$, un electrón muy relativista. Con $4{,}0\un{V}$, $pc$ es de solo $2\un{keV}$.
3. Es la longitud de onda con $16\un{V}$. Como $\lambda$ es proporcional a $1/\sqrt V$, con un voltaje cuatro veces menor sale el doble.
4. Es la longitud de onda con unos $10\un{kV}$, no con $4{,}0\un{V}$.

# solución
La relación de De Broglie da la longitud de onda de una partícula a partir de su momento, $\lambda=h/p$. El momento sale de la energía que el electrón gana entre las placas.

**La energía cinética.** El electrón parte del reposo, y el campo eléctrico le entrega $eV$. Con $V=4{,}0\un V$:

$$K=eV=4{,}0\un{eV}$$

**El momento.** En el límite no relativista $K=p^2/2m$, y despejamos

$$p=\sqrt{2mK}$$

**La longitud de onda.** Reemplazamos $p$ y multiplicamos arriba y abajo por $c$. Dentro de la raíz, $c$ entra como $c^2$:

$$\lambda=\frac h{\sqrt{2mK}}=\frac{hc}{\sqrt{2mc^2K}}$$

Así basta con dos datos conocidos: $hc=1240\un{eV\,nm}$ y la energía de reposo del electrón, $mc^2=5{,}11\times10^5\un{eV}$.

**Los números.** El denominador vale

$$\sqrt{2\cdot5{,}11\times10^5\cdot4{,}0}\un{eV}=\sqrt{4{,}09\times10^6}\un{eV}$$

$$\sqrt{4{,}09\times10^6}\un{eV}\approx2{,}02\times10^3\un{eV}$$

Entonces

$$\lambda\approx\frac{1240\un{eV\,nm}}{2{,}02\times10^3\un{eV}}\approx0{,}613\un{nm}$$

Es decir, $\lambda\approx6{,}1\times10^{-10}\un{m}$.

**Comprobación.** $K$ es muchísimo menor que $mc^2$, así que el límite no relativista vale. El resultado es del tamaño de un átomo, y por eso estos electrones se difractan en los cristales.

**Error común.** Usar $\lambda=hc/K$, que solo sirve para fotones. Daría $310\un{nm}$.

**Un detalle del enunciado.** Con las constantes exactas sale $6{,}1\times10^{-10}\un{m}$. La respuesta oficial, $6{,}2\times10^{-10}\un{m}$, viene de un redondeo previo. Ninguna otra alternativa queda cerca.
