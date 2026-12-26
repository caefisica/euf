---
title: Una fuerza en el plano con x³ e y
topics: [newton]
paper: false
---
# pt
Considere a força

$$\vec F(x,y)=-3ax^2y\,\vec i-ax^3\,\vec j,$$

em que $a$ é uma constante. Sobre essa força, é correto afirmar que:

- [x] $\nabla\times\vec F=0$, e, portanto, $\vec F$ é conservativa, obtida do potencial $U(x,y)=ax^3y+K$, sendo $K$ uma constante arbitrária.
- [ ] $\nabla\times\vec F=0$, mas a força não é conservativa.
- [ ] não é conservativa, pois se anula em $(x,y)=(0,0)$.
- [ ] $\nabla\times\vec F\neq0$, logo a força não pode ser conservativa.
- [ ] $\nabla\times\vec F=0$, e portanto $\vec F$ é conservativa, obtida do potencial $U(x,y)=3ax^3y+ax^3y+K$, sendo $K$ uma constante arbitrária.

# es
Considera la fuerza

$$\vec F(x,y)=-3ax^2y\,\vec i-ax^3\,\vec j,$$

donde $a$ es una constante. Sobre esta fuerza, es correcto afirmar que:

- [x] $\nabla\times\vec F=0$ y, por lo tanto, $\vec F$ es conservativa y se obtiene del potencial $U(x,y)=ax^3y+K$, donde $K$ es una constante arbitraria.
- [ ] $\nabla\times\vec F=0$, pero la fuerza no es conservativa.
- [ ] no es conservativa, porque se anula en $(x,y)=(0,0)$.
- [ ] $\nabla\times\vec F\neq0$, así que la fuerza no puede ser conservativa.
- [ ] $\nabla\times\vec F=0$ y, por lo tanto, $\vec F$ es conservativa y se obtiene del potencial $U(x,y)=3ax^3y+ax^3y+K$, donde $K$ es una constante arbitraria.

# pistas
1. Compara $\dfrac{\partial F_y}{\partial x}$ con $\dfrac{\partial F_x}{\partial y}$. ¿Son iguales?
2. Un potencial es correcto solo si $-\nabla U$ da las dos componentes de la fuerza, con sus coeficientes.

# solución
Las dos derivadas cruzadas son iguales:

$$\frac{\partial F_y}{\partial x}=-3ax^2,\qquad \frac{\partial F_x}{\partial y}=-3ax^2$$

El rotacional es cero en todo el plano y la fuerza es conservativa. Buscamos $U$ a partir de $F_y=-\dfrac{\partial U}{\partial y}$:

$$U=\int ax^3\,\dd y=ax^3y+h(x)$$

Con $F_x=-\dfrac{\partial U}{\partial x}=-3ax^2y-h'(x)$, la función $h$ tiene que ser constante. Queda

$$U(x,y)=ax^3y+K$$

**Comprobación.** $-\nabla U=-3ax^2y\,\vec i-ax^3\,\vec j$, que es la fuerza dada.

**Error común.** Sumar lo que sale de cada componente cuenta dos veces el mismo término. Si además olvidas el factor $\frac13$ al integrar $x^2$, llegas a $3ax^3y+ax^3y$, y la fuerza saldría cuatro veces mayor.
