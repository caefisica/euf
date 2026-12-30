---
title: Pico de difracción de electrones que pasa de 60° a 30°
topics: [cuantos]
paper: false
---
# pt
Um experimento de difração utiliza elétrons com energia de $5{,}00\un{eV}$ incidindo sobre a superfície de um cristal. Nessas condições, o primeiro pico de difração foi observado no ângulo $\theta=60°$. Qual deve ser a energia dos elétrons para que esse pico ocorra em $\theta=30°$? Admita que os elétrons têm velocidades não relativísticas.

- [x] $15{,}0\un{eV}$
- [ ] $8{,}66\un{eV}$
- [ ] $2{,}89\un{eV}$
- [ ] $1{,}67\un{eV}$
- [ ] $10{,}0\un{eV}$

# es
Un experimento de difracción usa electrones con energía de $5{,}00\un{eV}$ que inciden sobre la superficie de un cristal. En esas condiciones, el primer pico de difracción se observó en el ángulo $\theta=60°$. ¿Cuál debe ser la energía de los electrones para que ese pico aparezca en $\theta=30°$? Considera que los electrones tienen velocidades no relativistas.

# pistas
1. La distancia entre átomos no cambia. ¿Cómo depende el ángulo del primer pico de la longitud de onda?
2. En el primer pico, $\lambda$ es proporcional a $\sen\theta$.
3. Con $\lambda=h/p$ y $E=p^2/2m$, ¿cómo depende $E$ de $\lambda$?

# errores

1. Es $5{,}00\sqrt3$: olvida el cuadrado. La energía va con $1/\lambda^2$, así que se multiplica por $3$.
2. Es $5{,}00/\sqrt3$: usa la proporción al revés y olvida el cuadrado. La energía va con $1/\lambda^2$.
3. Usa la proporción al revés y divide entre $3$. Un ángulo menor pide una $\lambda$ menor, es decir, más energía.
4. Compara los ángulos, $60°/30°$, en lugar de los cuadrados de sus senos.

# solución
Los electrones se difractan como ondas. El ángulo del pico fija la longitud de onda, y la longitud de onda fija la energía.

**Del ángulo a la longitud de onda.** En el primer pico, la diferencia de camino entre las ondas de átomos vecinos es una longitud de onda. Esa diferencia es una distancia del cristal por $\sen\theta$:

$$\lambda=K\sen\theta$$

$K$ depende solo del cristal, así que es la misma en los dos casos.

**De la longitud de onda a la energía.** La longitud de onda de De Broglie es $\lambda=h/p$. Para un electrón no relativista, $E=p^2/2m$ da $p=\sqrt{2mE}$:

$$\lambda=\frac{h}{\sqrt{2mE}}\quad\Rightarrow\quad E=\frac{h^2}{2m\lambda^2}$$

**Las dos juntas.** Se reemplaza $\lambda=K\sen\theta$:

$$E=\frac{h^2}{2mK^2\sen^2\theta}$$

Todo lo que acompaña a $1/\sen^2\theta$ es igual en los dos casos y se cancela en el cociente:

$$\frac{E_2}{E_1}=\frac{\sen^2\theta_1}{\sen^2\theta_2}=\frac{\sen^260°}{\sen^230°}=\frac{3/4}{1/4}=3$$

**Energía pedida.**

$$E_2=3\,(5{,}00\un{eV})=15{,}0\un{eV}$$

**Comprobación.** Un ángulo menor pide una longitud de onda menor, y por lo tanto más energía.

**Error común.** $8{,}66\un{eV}$ es $5{,}00\sqrt3$: olvida que $E$ depende del cuadrado de $1/\lambda$. Y $1{,}67\un{eV}$ usa la proporción al revés.
