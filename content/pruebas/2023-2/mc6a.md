---
title: Fuerza a partir de la velocidad v = k/x
topics: [newton]
paper: false
---
# pt
Uma partícula de massa $m$ se move em uma dimensão sob a ação de uma força $F$. Verifica-se que a velocidade da partícula em termos da sua posição $x$ é dada por

$$v(x)=\frac kx,$$

onde $k$ é uma constante positiva. Determine a força $F(x)$ em função da posição $x$ da partícula.

- [x] $F(x)=-mk^2/x^3$
- [ ] $F(x)=-2mk^2/x^3$
- [ ] $F(x)=-3mk^2/x^3$
- [ ] $F(x)=-mk^2/(2x^3)$
- [ ] $F(x)=-mk^2/(3x^3)$

# es
Una partícula de masa $m$ se mueve en una dimensión bajo la acción de una fuerza $F$. Se observa que la velocidad de la partícula en términos de su posición $x$ es

$$v(x)=\frac kx,$$

donde $k$ es una constante positiva. Determina la fuerza $F(x)$ en función de la posición $x$ de la partícula.

# pistas
1. La aceleración es $\dfrac{\dd v}{\dd t}$, pero aquí $v$ está dada en función de $x$.
2. Usa la regla de la cadena: $\dfrac{\dd v}{\dd t}=\dfrac{\dd v}{\dd x}\dfrac{\dd x}{\dd t}=v\,\dfrac{\dd v}{\dd x}$.

# solución
Por la regla de la cadena,

$$F=m\frac{\dd v}{\dd t}=m\,v\,\frac{\dd v}{\dd x}$$

Con $v=k/x$ y $\dfrac{\dd v}{\dd x}=-\dfrac{k}{x^2}$:

$$F(x)=m\cdot\frac kx\cdot\left(-\frac{k}{x^2}\right)=-\frac{mk^2}{x^3}$$

El signo indica que la partícula frena: su velocidad disminuye cuando $x$ crece.

**Comprobación.** Por el teorema del trabajo y la energía, $F=\dfrac{\dd K}{\dd x}$. Con $K=\dfrac{mk^2}{2x^2}$, la derivada es $-\dfrac{mk^2}{x^3}$.

**Error común.** Derivar $v^2=k^2/x^2$ y olvidar el $\frac12$ de la energía cinética. Eso duplica la fuerza.
