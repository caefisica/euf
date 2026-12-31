---
title: Paquete de ondas de un haz de neutrones
topics: [cuantos]
---

# pt

Uma fonte produz um feixe de nêutrons com energia cinética média de 0,0133 eV e incerteza relativa na velocidade, $\Delta v/v$, de $1\times10^{-4}$. Num determinado instante, a função de onda unidimensional de um nêutron é descrita por um pacote de ondas dado por

$$\Psi(x)=A\exp\bigg(-\frac{x^2}{2(\Delta x)^2}\bigg)\exp(ik_0x).$$

Nesta expressão, $A$ é uma constante, $\Delta x$ é a incerteza padrão na posição, e $\hbar k_0$ é o momento linear médio.

(a) Estime o comprimento de onda de de Broglie do nêutron e identifique a região do espectro eletromagnético correspondente a esse comprimento de onda.

(b) Estime a temperatura associada a essa fonte de nêutrons.

(c) Determine a constante $A$, expressando-a em termos de $\Delta x$.

(d) Com um pacote de ondas desse tipo, o produto das incertezas na posição e no momento é o mínimo permitido pelo princípio da incerteza. Estime $\Delta x$ neste caso.

# es

Una fuente produce un haz de neutrones con energía cinética media de 0,0133 eV e incertidumbre relativa en la velocidad, $\Delta v/v$, de $1\times10^{-4}$. En un instante dado, la función de onda unidimensional de un neutrón se describe con el paquete de ondas

$$\Psi(x)=A\exp\bigg(-\frac{x^2}{2(\Delta x)^2}\bigg)\exp(ik_0x).$$

En esta expresión, $A$ es una constante, $\Delta x$ es la incertidumbre estándar en la posición y $\hbar k_0$ es el momento lineal medio.

(a) Estima la longitud de onda de De Broglie del neutrón e identifica la región del espectro electromagnético que corresponde a esa longitud de onda.

(b) Estima la temperatura asociada a esa fuente de neutrones.

(c) Determina la constante $A$ y exprésala en términos de $\Delta x$.

(d) Con un paquete de ondas de este tipo, el producto de las incertidumbres en la posición y en el momento es el mínimo que permite el principio de incertidumbre. Estima $\Delta x$ en este caso.

# pistas

(a) $\lambda=h/p$ con $p=\sqrt{2mE}$. El neutrón tiene $m\approx1{,}67\times10^{-27}$ kg.

(b) La energía cinética media de una partícula en un gas es $\frac32k_BT$.

(c) $\displaystyle\int_{-\infty}^\infty e^{-x^2/s^2}dx=s\sqrt\pi$.

(d) $\Delta x\,\Delta p=\hbar/2$, y $\Delta p/p=\Delta v/v$.

# resultados

(a) $\lambda\approx2{,}5\times10^{-10}$ m, en la región de los rayos X

(b) $T\approx100$ K

(c) $A=\dfrac1{\pi^{1/4}\sqrt{\Delta x}}$, salvo una fase

(d) $\Delta x\approx2\times10^{-7}$ m

# solución

(a) **Momento.** $E\ll m c^2$, así que el neutrón no es relativista. $0{,}0133$ eV son $2{,}13\times10^{-21}$ J:

$$p=\sqrt{2(1{,}67\times10^{-27})(2{,}13\times10^{-21})}$$

$$p\approx2{,}67\times10^{-24}\text{ kg·m/s}$$

**Longitud de onda.**

$$\lambda=\frac hp=\frac{6{,}63\times10^{-34}}{2{,}67\times10^{-24}}\approx2{,}5\times10^{-10}\text{ m}$$

Son unos 2,5 Å: rayos X. Es la distancia entre átomos en un cristal, y por eso estos neutrones sirven para difracción.

(b) **Temperatura.** Con $E=\frac32k_BT$:

$$T=\frac{2E}{3k_B}=\frac{2(0{,}0133)}{3(8{,}62\times10^{-5})}\approx100\text{ K}$$

Con el criterio $E=k_BT$, que también se usa para neutrones, salen unos 150 K. El orden de magnitud es el mismo.

(c) **Normalización.** La fase $e^{ik_0x}$ tiene módulo 1:

$$1=\int_{-\infty}^\infty|\Psi|^2dx=A^2\int_{-\infty}^\infty e^{-x^2/(\Delta x)^2}dx$$

$$1=A^2\,\Delta x\,\sqrt\pi\;\Rightarrow\;A=\frac1{\pi^{1/4}\sqrt{\Delta x}}$$

(d) **Incertidumbre del momento.** Como $p=mv$:

$$\Delta p=p\,\frac{\Delta v}v=2{,}67\times10^{-28}\text{ kg·m/s}$$

**Incertidumbre mínima.**

$$\Delta x=\frac\hbar{2\Delta p}=\frac{1{,}05\times10^{-34}}{2(2{,}67\times10^{-28})}$$

$$\Delta x\approx2\times10^{-7}\text{ m}$$

Son unas 800 longitudes de onda.

**Sobre el enunciado.** Con la fórmula impresa, la desviación estándar de $|\Psi|^2$ es $\Delta x/\sqrt2$, no $\Delta x$. Si se toma en cuenta, el parámetro $\Delta x$ de la fórmula vale $\sqrt2$ veces más, $2{,}8\times10^{-7}$ m. La estimación no cambia de orden.
