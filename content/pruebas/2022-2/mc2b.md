---
title: El año comparado con la caída al Sol
topics: [gravitacion]
paper: true
---
# pt
Considere que a Terra gire em torno do Sol em uma órbita aproximadamente circular de raio $R$. Suponha que, num certo instante, sua velocidade orbital seja reduzida instantaneamente a zero e ela então caia em linha reta em direção ao Sol. Se $\Delta t$ é o tempo que a Terra levará para se chocar com o Sol e o ano terrestre é $T=2\pi\sqrt{\dfrac{R^3}{GM}}$, quanto é $T/\Delta t$? Considere que $R\gg R_0\gg R_T$, onde $R_0$ e $R_T$ são, respectivamente, os raios do Sol e da Terra.

**Sugestão**: Utilize conservação de energia e, na integração da equação de movimento da Terra, use a seguinte aproximação

$$\int_{R_0}^{R}\left(\frac1r-\frac1R\right)^{-1/2}\dd r\approx\frac\pi2R^{3/2}$$

- [x] $4\sqrt2$
- [ ] $2$
- [ ] $\sqrt2$
- [ ] $\pi$
- [ ] $4\pi\sqrt2$

# es
Considera que la Tierra gira alrededor del Sol en una órbita aproximadamente circular de radio $R$. Supón que en cierto instante su velocidad orbital se reduce de golpe a cero y que entonces cae en línea recta hacia el Sol. Si $\Delta t$ es el tiempo que tarda la Tierra en chocar con el Sol y el año terrestre es $T=2\pi\sqrt{\dfrac{R^3}{GM}}$, ¿cuánto vale $T/\Delta t$? Considera que $R\gg R_0\gg R_T$, donde $R_0$ y $R_T$ son los radios del Sol y de la Tierra, respectivamente.

**Sugerencia**: usa la conservación de la energía y, al integrar la ecuación de movimiento de la Tierra, esta aproximación

$$\int_{R_0}^{R}\left(\frac1r-\frac1R\right)^{-1/2}\dd r\approx\frac\pi2R^{3/2}$$

# pistas
1. La Tierra parte del reposo a distancia $R$. La conservación de la energía te da su rapidez $v$ a una distancia $r$.
2. Con $v=-\dfrac{\dd r}{\dd t}$, separa las variables: $\dd t=-\dfrac{\dd r}{v(r)}$.
3. Integra desde $R$ hasta $R_0$ con la aproximación dada y escribe el resultado en función de $T$.

# errores

1. Supone que la caída dura media órbita circular. En realidad es media órbita muy aplastada, con semieje $R/2$, y dura menos.
2. Da una caída de $0{,}71\,T$, demasiado larga. Aun si la atracción se quedara en su valor inicial $GM/R^2$, duraría $0{,}23\,T$, y en realidad la atracción crece.
3. Supone que la Tierra cae con una rapidez media igual a la mitad de la orbital. La rapidez media se obtiene de la conservación de la energía, y es mayor.
4. Pierde el $\pi$ de la integral sugerida. Ese $\pi$ se cancela con el de $T=2\pi\sqrt{R^3/GM}$.

# solución
La energía da la velocidad en cada punto de la caída. Con ella se suma el tiempo de cada tramo.

**Velocidad.** Sean $M$ la masa del Sol, $m$ la de la Tierra y $r$ la distancia entre sus centros. La gravedad es conservativa y la Tierra parte del reposo en $r=R$:

$$\frac12mv^2-\frac{GMm}{r}=-\frac{GMm}{R}$$

La masa $m$ se cancela. Se despeja $v^2$ y se saca la raíz:

$$v^2=2GM\left(\frac1r-\frac1R\right)$$

$$v=\sqrt{2GM}\left(\frac1r-\frac1R\right)^{1/2}$$

**Tiempo de caída.** Al caer, $r$ disminuye, así que $\dd r/\dd t=-v$ y

$$\dd t=-\frac{\dd r}{v}$$

El choque ocurre en $r\approx R_0$, porque el radio de la Tierra es mucho menor. Se integra desde $R$ hasta $R_0$. El signo menos invierte los límites:

$$\Delta t=-\int_{R}^{R_0}\frac{\dd r}{v}=\int_{R_0}^{R}\frac{\dd r}{v}$$

Se reemplaza $v$:

$$\Delta t=\frac{1}{\sqrt{2GM}}\int_{R_0}^{R}\left(\frac1r-\frac1R\right)^{-1/2}\dd r$$

La integral es la de la sugerencia, $\frac\pi2R^{3/2}$:

$$\Delta t\approx\frac{1}{\sqrt{2GM}}\cdot\frac\pi2R^{3/2}=\frac{\pi}{2\sqrt2}\sqrt{\frac{R^3}{GM}}$$

**Razón.** El año es $T=2\pi\sqrt{R^3/(GM)}$. La raíz se cancela:

$$\frac{T}{\Delta t}=2\pi\cdot\frac{2\sqrt2}{\pi}=4\sqrt2$$

**Comprobación.** La caída recta es el límite de una elipse muy delgada, con semieje mayor $R/2$. Por la tercera ley de Kepler, su período es $T/2^{3/2}$, y la caída es la mitad de ese período: $T/(4\sqrt2)$. Son unos 65 días.
