---
title: Trabajo de una fuerza a lo largo de la diagonal
topics: [newton]
paper: true
---
# pt
Uma partícula de massa $m$ se movimenta em duas dimensões sob a ação da força

$$\mathbf F=\left(ax^2+by^2\right)\hat x+(axy)\,\hat y,$$

onde $a$ e $b$ são constantes positivas. Determine o trabalho $W$ realizado pela força $\mathbf F$ quando a partícula se movimenta ao longo de uma linha reta da origem do sistema de coordenadas até a posição $\mathbf r=c\,(\hat x+\hat y)$, onde $c$ é uma constante positiva.

- [x] $W=\left(\dfrac23a+\dfrac13b\right)c^3$
- [ ] $W=\left(\dfrac13a+\dfrac13b\right)c^3$
- [ ] $W=\left(a+\dfrac13b\right)c^3$
- [ ] $W=\left(\dfrac43a+\dfrac13b\right)c^3$
- [ ] $W=\left(\dfrac53a+\dfrac13b\right)c^3$

# es
Una partícula de masa $m$ se mueve en dos dimensiones bajo la acción de la fuerza

$$\mathbf F=\left(ax^2+by^2\right)\hat x+(axy)\,\hat y,$$

donde $a$ y $b$ son constantes positivas. Determina el trabajo $W$ que hace la fuerza $\mathbf F$ cuando la partícula se mueve en línea recta desde el origen del sistema de coordenadas hasta la posición $\mathbf r=c\,(\hat x+\hat y)$, donde $c$ es una constante positiva.

# pistas
1. El trabajo es $W=\displaystyle\int F_x\,\dd x+F_y\,\dd y$ sobre el camino dado.
2. ¿Qué relación hay entre $x$ e $y$ en la recta que va del origen a $(c,c)$? ¿Y entre $\dd x$ y $\dd y$?
3. Escribe todo con una sola variable e integra entre $0$ y $c$.

# errores

1. Solo cuenta el trabajo de $F_x$. Falta el de $F_y$, que aporta otro $\frac13ac^3$.
2. Cuenta dos veces el trabajo de $F_y$. $F_x$ y $F_y$ aportan $\frac13ac^3$ cada una.
3. Olvida el $\frac13$ al integrar $F_y$: suma $\frac13a+a$. Sobre la diagonal, $\int_0^cax^2\,\dd x=\frac13ac^3$.
4. El término con $a$ es demasiado grande. $F_x$ y $F_y$ aportan $\frac13ac^3$ cada una, y la suma es $\frac23ac^3$.

# solución
El trabajo es la integral de línea de la fuerza sobre el camino:

$$W=\int\mathbf F\cdot\dd\mathbf r=\int\left(F_x\,\dd x+F_y\,\dd y\right)$$

**El camino.** La recta va de $(0,0)$ a $(c,c)$. En todos sus puntos $y=x$, y por eso $\dd y=\dd x$. La variable $x$ va de $0$ a $c$.

**La fuerza sobre el camino.** Se pone $y=x$ en cada componente:

$$F_x=ax^2+bx^2=(a+b)x^2$$

$$F_y=ax^2$$

**La integral.** Las dos componentes se suman, porque $\dd y=\dd x$:

$$W=\int_0^c\big[(a+b)x^2+ax^2\big]\,\dd x=(2a+b)\int_0^cx^2\,\dd x$$

$$W=(2a+b)\frac{c^3}{3}=\left(\frac23a+\frac13b\right)c^3$$

**Comprobación.** Por otro camino el trabajo es distinto. Si la partícula va primero por el eje $x$ hasta $(c,0)$ y luego sube hasta $(c,c)$, el primer tramo da $\frac{ac^3}{3}$ y el segundo $\int_0^cacy\,\dd y=\frac{ac^3}{2}$. La fuerza no es conservativa (salvo en el caso especial $a=2b$), y por eso el enunciado tiene que decir que el camino es una recta.

**Error común.** Integrar $F_x$ con $y$ constante, por ejemplo $y=c$. Sobre la diagonal $y$ cambia junto con $x$.
