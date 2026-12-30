---
title: Energía cinética media de una parábola en una caja
topics: [formalismo, potenciales-1d]
paper: true
---
# pt
Uma partícula de massa $m$ se movimenta em uma dimensão, confinada à região $0\leq x\leq a$, onde $a$ é uma constante real e positiva. Em um dado instante, o estado da partícula é descrito pela função de onda

$$\psi(x)=A^{1/2}\left(ax-x^2\right),$$

onde a constante de normalização $A$ é real e positiva. Considere o operador energia cinética $T$, que na representação de coordenadas assume a forma

$$T=-\frac{\hbar^2}{2m}\frac{d^2}{dx^2},$$

e determine o valor esperado $\langle T\rangle=\langle\psi|T|\psi\rangle$.

- [x] $\langle T\rangle=\dfrac{Aa^3\hbar^2}{6m}$
- [ ] $\langle T\rangle=\dfrac{Aa^3\hbar^2}{2m}$
- [ ] $\langle T\rangle=\dfrac{Aa^3\hbar^2}{3m}$
- [ ] $\langle T\rangle=\dfrac{Aa^3\hbar^2}{4m}$
- [ ] $\langle T\rangle=\dfrac{Aa^3\hbar^2}{5m}$

# es
Una partícula de masa $m$ se mueve en una dimensión, confinada a la región $0\leq x\leq a$, donde $a$ es una constante real y positiva. En cierto instante, el estado de la partícula está descrito por la función de onda

$$\psi(x)=A^{1/2}\left(ax-x^2\right),$$

donde la constante de normalización $A$ es real y positiva. Considera el operador energía cinética $T$, que en la representación de coordenadas toma la forma

$$T=-\frac{\hbar^2}{2m}\frac{d^2}{dx^2},$$

y determina el valor esperado $\langle T\rangle=\langle\psi|T|\psi\rangle$.

# pistas
1. El valor esperado es $\displaystyle\int_0^a\psi^*(T\psi)\,\dd x$.
2. Aplica primero $T$ a $\psi$: la segunda derivada de una parábola es constante.
3. Queda la integral de $ax-x^2$ entre $0$ y $a$. No hace falta calcular $A$, porque las opciones la contienen.

# errores

1. Integra solo $ax$, que da $a^3/2$, y olvida restar la integral de $x^2$, $a^3/3$.
2. Es el doble. Olvida el $\frac12$ de $\hbar^2/2m$, que se cancela con el $2$ de la segunda derivada.
3. Toma $ax-x^2$ como si valiera siempre su máximo, $a^2/4$, en todo el ancho $a$. La función baja a cero en los extremos y su integral es $a^3/6$.
4. La integral de $ax-x^2$ entre $0$ y $a$ tendría que ser $a^3/5$. Es $a^3/2-a^3/3=a^3/6$.

# solución
La función de onda es real, así que el valor esperado es

$$\langle T\rangle=\int_0^a\psi(x)\,\big[T\psi(x)\big]\,\dd x$$

**Aplicar $T$.** Se deriva $\psi$ dos veces:

$$\frac{\dd\psi}{\dd x}=A^{1/2}(a-2x),\qquad \frac{\dd^2\psi}{\dd x^2}=-2A^{1/2}$$

Se multiplica por $-\hbar^2/2m$:

$$T\psi=-\frac{\hbar^2}{2m}\left(-2A^{1/2}\right)=\frac{\hbar^2}{m}A^{1/2}$$

Es una constante.

**La integral.** Los dos factores $A^{1/2}$ dan $A$:

$$\langle T\rangle=\frac{\hbar^2A}{m}\int_0^a(ax-x^2)\,\dd x$$

$$\int_0^a(ax-x^2)\,\dd x=\frac{a\cdot a^2}{2}-\frac{a^3}{3}=\frac{a^3}{6}$$

**Resultado.**

$$\langle T\rangle=\frac{Aa^3\hbar^2}{6m}$$

**Comprobación.** Por partes, y como $\psi$ se anula en los bordes, $\langle T\rangle=\frac{\hbar^2}{2m}\int(\psi')^2\dd x$. La integral de $A(a-2x)^2$ entre $0$ y $a$ es $Aa^3/3$, y sale el mismo valor. Además, con $A=30/a^5$, que normaliza la función, $\langle T\rangle=5\hbar^2/ma^2$. Es un poco mayor que la energía del estado fundamental de la caja, $\pi^2\hbar^2/2ma^2\approx4{,}93\,\hbar^2/ma^2$, como debe ser.

**Error común.** Olvidar que la segunda derivada de $-x^2$ es $-2$ y no $-1$. Eso deja la mitad del valor correcto.
