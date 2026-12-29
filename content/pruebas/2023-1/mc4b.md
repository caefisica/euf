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

# errores

1. Se contradice. Si el rotacional es cero en todo el plano, la fuerza sale de un potencial y es conservativa.
2. Que la fuerza se anule en un punto no dice nada sobre si es conservativa. La de un resorte también se anula en el origen.
3. Las dos derivadas cruzadas valen $-3ax^2$, así que su resta es cero.
4. Suma lo que sale de cada componente y olvida el $\frac13$ al integrar $x^2$. Da $4ax^3y$, y la fuerza saldría cuatro veces mayor.

# solución
Una fuerza definida en todo el plano es conservativa si su rotacional es cero. En ese caso existe $U$ con $\vec F=-\nabla U$.

**Rotacional.** La fuerza no tiene componente $z$ ni depende de $z$, así que solo la componente $z$ del rotacional puede no ser cero. Sus dos derivadas son iguales:

$$\frac{\partial F_y}{\partial x}=-3ax^2,\qquad \frac{\partial F_x}{\partial y}=-3ax^2$$

$$(\nabla\times\vec F)_z=\frac{\partial F_y}{\partial x}-\frac{\partial F_x}{\partial y}=0$$

La fuerza es conservativa.

**Integración en $y$.** Es la más corta, porque $F_y$ no depende de $y$. De $F_y=-\partial U/\partial y$ sale

$$U=-\int F_y\,\dd y=\int ax^3\,\dd y=ax^3y+h(x)$$

La «constante» de integración $h$ puede depender de $x$, porque la derivada en $y$ no la ve.

**Función $h(x)$.** La otra componente la fija. Se deriva el $U$ hallado:

$$-\frac{\partial U}{\partial x}=-3ax^2y-h'(x)$$

Debe ser igual a $F_x=-3ax^2y$, así que $h'(x)=0$ y $h$ es una constante $K$:

$$U(x,y)=ax^3y+K$$

**Comprobación.** $-\nabla U=-3ax^2y\,\vec i-ax^3\,\vec j$, que es la fuerza dada.

**Error común.** Sumar lo que sale de cada componente cuenta dos veces el mismo término. Si además olvidas el factor $\frac13$ al integrar $x^2$, llegas a $3ax^3y+ax^3y$, y la fuerza saldría cuatro veces mayor.
