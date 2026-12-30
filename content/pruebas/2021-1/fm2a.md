---
title: Neutrones difractados por los planos de un cristal
topics: [cuantos]
paper: true
---
# pt
Um feixe de nêutrons incide normalmente à superfície de um cristal. Um máximo de difração de primeira ordem é observado em um ângulo de $60^\circ$ em relação à normal, tal como na figura. Esta difração ocorre devido a uma família de planos distanciados de $d=0{,}40\ \mathrm{nm}$.

![O feixe chega perpendicular a dois planos paralelos separados por uma distância d. De cada plano, sobre a mesma normal, sai um raio que faz um ângulo θ com a normal.](fm2a-cristal.svg)

Considerando a energia de repouso do nêutron como $mc^2=940\ \mathrm{MeV}$, a energia cinética dos nêutrons é aproximadamente:

- [x] $2{,}3\ \mathrm{meV}$.
- [ ] $6{,}8\ \mathrm{meV}$.
- [ ] $5{,}1\ \mathrm{meV}$.
- [ ] $2{,}3\ \mathrm{eV}$.
- [ ] $5{,}1\ \mathrm{MeV}$.

# es
Un haz de neutrones incide perpendicularmente sobre la superficie de un cristal. Se observa un máximo de difracción de primer orden a un ángulo de $60^\circ$ respecto de la normal, como en la figura. Esta difracción se debe a una familia de planos separados una distancia $d=0{,}40\ \mathrm{nm}$.

![El haz llega perpendicular a dos planos paralelos separados una distancia d. De cada plano, sobre la misma normal, sale un rayo que forma un ángulo θ con la normal.](fm2a-cristal.svg)

Si la energía en reposo del neutrón es $mc^2=940\ \mathrm{MeV}$, la energía cinética de los neutrones es aproximadamente:

# pistas
1. Halla cuánto más camina el rayo que llega al segundo plano: un tramo de bajada y otro de subida.
2. El tramo de bajada mide $d$. El de subida es la proyección de $d$ sobre el rayo que sale. En el primer orden, la suma es $\lambda$.
3. La energía sale de $p=h/\lambda$ y $K=p^2/2m$. Conviene escribir $K=\dfrac{(hc)^2}{2mc^2\lambda^2}$ con $hc\approx1240\ \mathrm{eV\,nm}$.

# errores

1. Toma $\lambda=d\sen\theta$, como en una rejilla de difracción. Aquí los planos están uno debajo del otro, y la diferencia de caminos es $d(1+\cos\theta)$.
2. Toma $\lambda=d$. La diferencia de caminos es $d(1+\cos\theta)=1{,}5d$.
3. Tiene las cifras correctas, pero es mil veces mayor. Con $2{,}3\un{eV}$ la longitud de onda sería unas $30$ veces menor.
4. Toma $\lambda=d$, y además es mil millones de veces mayor. Un neutrón de $5\un{MeV}$ tiene una longitud de onda del tamaño de un núcleo.

# solución
**La diferencia de caminos.** Dos rayos se reflejan en planos vecinos. El que llega al segundo plano recorre una distancia $d$ más al bajar. Al salir con un ángulo $\theta$ respecto de la normal, recorre además $d\cos\theta$ hasta el frente de onda del primero, porque ese tramo es la proyección de $d$ sobre la dirección de salida.

**La condición de máximo.** Las dos ondas se refuerzan cuando la diferencia es un número entero de longitudes de onda. En el primer orden es una sola:

$$\lambda=d+d\cos\theta=d(1+\cos60^\circ)$$

$$\lambda=0{,}40\ \mathrm{nm}\times1{,}5=0{,}60\ \mathrm{nm}$$

**La energía cinética.** La relación de De Broglie da $p=\frac h\lambda$. Se supone que los neutrones no son relativistas, y al final se confirma. Entonces $K=\frac{p^2}{2m}$. Se multiplican numerador y denominador por $c^2$ para usar la energía en reposo:

$$K=\frac{(hc)^2}{2\,mc^2\,\lambda^2}$$

Con $hc=1240\ \mathrm{eV\,nm}$:

$$K=\frac{(1240)^2}{2\,(940\times10^6)(0{,}60)^2}\ \mathrm{eV}=\frac{1{,}54\times10^6}{6{,}77\times10^8}\ \mathrm{eV}$$

$$K\approx2{,}3\times10^{-3}\ \mathrm{eV}=2{,}3\ \mathrm{meV}$$

**Comprobación.** $K$ es muchísimo menor que $mc^2$, así que la fórmula no relativista es válida. Unos pocos meV es la energía de los neutrones fríos, que se usan justo para estudiar cristales.

**Error común.** Tomar $\lambda=d$ da $5{,}1\ \mathrm{meV}$. Tomar $\lambda=d\sen\theta$, como en una rejilla de difracción, da $6{,}8\ \mathrm{meV}$. Los dos valores están entre las opciones.
