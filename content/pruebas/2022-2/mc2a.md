---
title: La Tierra se detiene y cae hacia el Sol
topics: [gravitacion]
paper: true
---
# pt
Considere que a Terra gire em torno do Sol em uma órbita aproximadamente circular de raio $R$. Suponha que, num certo instante, sua velocidade orbital seja reduzida instantaneamente a zero e ela então caia em linha reta em direção ao Sol. Se $\Delta t$ é o tempo que a Terra levará para se chocar com o Sol e o ano terrestre é $T=2\pi\sqrt{\dfrac{R^3}{GM}}$, quanto é $\Delta t/T$? Considere que $R\gg R_0\gg R_T$, onde $R_0$ e $R_T$ são, respectivamente, os raios do Sol e da Terra.

**Sugestão**: Utilize conservação de energia e, na integração da equação de movimento da Terra, use a seguinte aproximação

$$\int_{R_0}^{R}\left(\frac1r-\frac1R\right)^{-1/2}\dd r\approx\frac\pi2R^{3/2}$$

- [x] $\dfrac{1}{4\sqrt2}$
- [ ] $\dfrac{1}{2\pi}$
- [ ] $\dfrac{1}{3\pi}$
- [ ] $\dfrac12$
- [ ] $\dfrac{1}{\sqrt2}$

# es
Considera que la Tierra gira alrededor del Sol en una órbita aproximadamente circular de radio $R$. Supón que en cierto instante su velocidad orbital se reduce de golpe a cero y que entonces cae en línea recta hacia el Sol. Si $\Delta t$ es el tiempo que tarda la Tierra en chocar con el Sol y el año terrestre es $T=2\pi\sqrt{\dfrac{R^3}{GM}}$, ¿cuánto vale $\Delta t/T$? Considera que $R\gg R_0\gg R_T$, donde $R_0$ y $R_T$ son los radios del Sol y de la Tierra, respectivamente.

**Sugerencia**: usa la conservación de la energía y, al integrar la ecuación de movimiento de la Tierra, esta aproximación

$$\int_{R_0}^{R}\left(\frac1r-\frac1R\right)^{-1/2}\dd r\approx\frac\pi2R^{3/2}$$

# pistas
1. La Tierra parte del reposo a distancia $R$. La conservación de la energía te da su rapidez $v$ a una distancia $r$.
2. Con $v=-\dfrac{\dd r}{\dd t}$, separa las variables: $\dd t=-\dfrac{\dd r}{v(r)}$.
3. Integra desde $R$ hasta $R_0$ con la aproximación dada y escribe el resultado en función de $T$.

# solución
La Tierra parte del reposo en $r=R$. Por conservación de la energía,

$$\frac12v^2-\frac{GM}{r}=-\frac{GM}{R}$$

$$v=\sqrt{2GM}\left(\frac1r-\frac1R\right)^{1/2}$$

Como $r$ disminuye, $\dd t=-\dd r/v$. Al integrar desde $R$ hasta $R_0$ queda

$$\Delta t=\frac{1}{\sqrt{2GM}}\int_{R_0}^{R}\left(\frac1r-\frac1R\right)^{-1/2}\dd r$$

$$\Delta t\approx\frac{\pi}{2\sqrt2}\sqrt{\frac{R^3}{GM}}$$

El año es $T=2\pi\sqrt{R^3/(GM)}$, así que

$$\frac{\Delta t}{T}=\frac{\pi}{2\sqrt2}\cdot\frac{1}{2\pi}=\frac{1}{4\sqrt2}$$

**Comprobación.** La caída recta es el límite de una elipse muy delgada, con semieje mayor $R/2$. Por la tercera ley de Kepler, su período es $T/2^{3/2}$, y la caída es la mitad de ese período: $T/(4\sqrt2)$. Son unos 65 días.
