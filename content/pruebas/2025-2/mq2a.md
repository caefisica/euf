---
title: Una delta en el centro del pozo, n par
topics: [perturbaciones, potenciales-1d]
paper: false
---
# pt
Considere uma partícula de massa $m$ confinada em um poço de potencial unidimensional infinito de largura $a$ e centrado em $x=0$. Os possíveis valores de energia dessa partícula são

$$E_n=\frac{n^2\hbar^2\pi^2}{2ma^2},$$

onde $n$ é um número inteiro positivo. As funções de onda correspondentes são $\psi_n(x)=C\sen(n\pi x/a)$ para $n$ par e $\psi_n(x)=C\cos(n\pi x/a)$ para $n$ ímpar, com $C=\sqrt{2/a}$. Suponha que, superposta ao poço infinito, esteja presente uma perturbação local no centro do poço,

$$W=\lambda\delta(x),$$

sendo $\lambda$ uma constante. Assinale a alternativa que corresponde, em primeira ordem em $\lambda$, à correção $\Delta E_n$ nos autovalores de energia da partícula com $n$ par.

- [x] $\Delta E_n=0$
- [ ] $\Delta E_n=\dfrac{2\lambda}{a}$
- [ ] $\Delta E_n=\dfrac{n\lambda}{a}$
- [ ] $\Delta E_n=\dfrac{n^2\lambda}{a}$
- [ ] $\Delta E_n=\dfrac{\lambda}{2a}$

# es
Una partícula de masa $m$ está confinada en un pozo de potencial unidimensional infinito, de ancho $a$ y centrado en $x=0$. Los valores posibles de su energía son

$$E_n=\frac{n^2\hbar^2\pi^2}{2ma^2},$$

donde $n$ es un entero positivo. Las funciones de onda correspondientes son $\psi_n(x)=C\sen(n\pi x/a)$ para $n$ par y $\psi_n(x)=C\cos(n\pi x/a)$ para $n$ impar, con $C=\sqrt{2/a}$. Supón que al pozo infinito se le suma una perturbación local en su centro,

$$W=\lambda\delta(x),$$

donde $\lambda$ es una constante. Marca la alternativa que da, a primer orden en $\lambda$, la corrección $\Delta E_n$ de los autovalores de energía de la partícula con $n$ par.

# pistas
1. A primer orden, la corrección es el promedio de $W$ en el estado sin perturbar.
2. La delta solo mira un punto: $\int f(x)\,\delta(x)\,\dd x=f(0)$.
3. ¿Cuánto vale $\sen(n\pi x/a)$ en el centro del pozo?

# errores

1. Es la corrección de los estados con $n$ impar, que son máximos en el centro. Con $n$ par el seno se anula ahí.
2. La corrección depende solo de $|\psi_n(0)|^2$. Con $n$ par vale cero para cualquier $n$, no crece con él.
3. Lo que crece como $n^2$ es la energía sin perturbar. La corrección es $\lambda|\psi_n(0)|^2$, que se anula con $n$ par.
4. $|\psi_n(0)|^2$ solo puede valer cero o $2/a$, nunca $\frac{1}{2a}$. Con $n$ par vale cero.

# solución
La corrección a primer orden es el valor medio de la perturbación en el estado sin perturbar:

$$\Delta E_n=\int|\psi_n(x)|^2\,\lambda\delta(x)\,\dd x$$

La delta vale cero fuera de $x=0$ y su integral es 1. Por eso la integral toma el valor de $|\psi_n|^2$ en ese punto:

$$\Delta E_n=\lambda|\psi_n(0)|^2$$

Con $n$ par, $\psi_n(0)=C\sen0=0$. Entonces

$$\Delta E_n=0$$

**Comprobación.** Una función que se anula en $x=0$ no nota la delta. Los estados pares en $n$ siguen siendo solución exacta, con la misma energía, para cualquier $\lambda$.

**Error común.** $2\lambda/a$ es la corrección de los estados con $n$ impar, que son máximos en el centro.
