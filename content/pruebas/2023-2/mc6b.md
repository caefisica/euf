---
title: Fuerza a partir de la velocidad v = k/x²
topics: [newton]
paper: false
---
# pt
Uma partícula de massa $m$ se move em uma dimensão sob a ação de uma força $F$. Verifica-se que a velocidade da partícula em termos da sua posição $x$ é dada por

$$v(x)=\frac{k}{x^2},$$

onde $k$ é uma constante positiva. Determine a força $F(x)$ em função da posição $x$ da partícula.

- [x] $F(x)=-2mk^2/x^5$
- [ ] $F(x)=-mk^2/x^5$
- [ ] $F(x)=-4mk^2/x^5$
- [ ] $F(x)=-mk^2/(2x^5)$
- [ ] $F(x)=-mk^2/(4x^5)$

# es
Una partícula de masa $m$ se mueve en una dimensión bajo la acción de una fuerza $F$. Se observa que la velocidad de la partícula en términos de su posición $x$ es

$$v(x)=\frac{k}{x^2},$$

donde $k$ es una constante positiva. Determina la fuerza $F(x)$ en función de la posición $x$ de la partícula.

# pistas
1. La aceleración es $\dfrac{\dd v}{\dd t}$, pero aquí $v$ está dada en función de $x$.
2. Usa la regla de la cadena: $\dfrac{\dd v}{\dd t}=\dfrac{\dd v}{\dd x}\dfrac{\dd x}{\dd t}=v\,\dfrac{\dd v}{\dd x}$.

# errores

1. Olvida el 2 que sale al derivar $x^{-2}$.
2. Deriva $mv^2$ en lugar de $\frac12mv^2$, y la fuerza sale el doble.
3. Es la cuarta parte de la fuerza correcta. Con ella, la velocidad sería $k/(2x^2)$.
4. Es la octava parte de la fuerza correcta. Con ella, la velocidad sería $k/(2\sqrt2\,x^2)$.

# solución
La segunda ley de Newton pide la derivada de $v$ en el tiempo, pero aquí se conoce $v$ en función de $x$.

**Regla de la cadena.** La velocidad cambia en el tiempo porque la posición cambia, y $\dd x/\dd t=v$:

$$\frac{\dd v}{\dd t}=\frac{\dd v}{\dd x}\,\frac{\dd x}{\dd t}=v\,\frac{\dd v}{\dd x}$$

$$F=m\frac{\dd v}{\dd t}=m\,v\,\frac{\dd v}{\dd x}$$

**Derivada.** Con $v=kx^{-2}$,

$$\frac{\dd v}{\dd x}=-2kx^{-3}=-\frac{2k}{x^3}$$

**Fuerza.** Se reemplazan $v$ y su derivada:

$$F(x)=m\cdot\frac{k}{x^2}\cdot\left(-\frac{2k}{x^3}\right)=-\frac{2mk^2}{x^5}$$

El signo indica que la fuerza se opone al movimiento, porque la velocidad disminuye cuando $x$ crece en módulo.

**Comprobación.** Por el teorema del trabajo y la energía, $F=\dfrac{\dd K}{\dd x}$. Con $K=\dfrac{mk^2}{2x^4}$, la derivada es $-\dfrac{2mk^2}{x^5}$.

**Error común.** Derivar $v^2=k^2/x^4$ y olvidar el $\frac12$ de la energía cinética. Eso duplica la fuerza.
