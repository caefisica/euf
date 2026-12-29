---
title: Una fuerza en el plano con potencias de x e y
topics: [newton]
paper: false
---
# pt
Considere a força

$$\vec F(x,y)=-20bx^3y^2\,\vec i-10bx^4y\,\vec j,$$

em que $b$ é uma constante. Sobre essa força, é correto afirmar que:

- [x] $\nabla\times\vec F=0$, e, portanto, $\vec F$ é conservativa, obtida do potencial $U(x,y)=5bx^4y^2+K$, sendo $K$ uma constante arbitrária.
- [ ] $\nabla\times\vec F=0$, mas a força não é conservativa.
- [ ] não é conservativa, pois se anula em $(x,y)=(0,0)$.
- [ ] $\nabla\times\vec F\neq0$, logo a força não pode ser conservativa.
- [ ] $\nabla\times\vec F=0$, e portanto $\vec F$ é conservativa, obtida do potencial $U(x,y)=10bx^4y^2+bx^3y^2+K$, sendo $K$ uma constante arbitrária.

# es
Considera la fuerza

$$\vec F(x,y)=-20bx^3y^2\,\vec i-10bx^4y\,\vec j,$$

donde $b$ es una constante. Sobre esta fuerza, es correcto afirmar que:

- [x] $\nabla\times\vec F=0$ y, por lo tanto, $\vec F$ es conservativa y se obtiene del potencial $U(x,y)=5bx^4y^2+K$, donde $K$ es una constante arbitraria.
- [ ] $\nabla\times\vec F=0$, pero la fuerza no es conservativa.
- [ ] no es conservativa, porque se anula en $(x,y)=(0,0)$.
- [ ] $\nabla\times\vec F\neq0$, así que la fuerza no puede ser conservativa.
- [ ] $\nabla\times\vec F=0$ y, por lo tanto, $\vec F$ es conservativa y se obtiene del potencial $U(x,y)=10bx^4y^2+bx^3y^2+K$, donde $K$ es una constante arbitraria.

# pistas
1. En el plano, el rotacional solo tiene componente $z$: $\dfrac{\partial F_y}{\partial x}-\dfrac{\partial F_x}{\partial y}$.
2. Si la fuerza es conservativa, $F_x=-\dfrac{\partial U}{\partial x}$ y $F_y=-\dfrac{\partial U}{\partial y}$. Prueba cada potencial derivándolo.

# errores

1. Se contradice. Si el rotacional es cero en todo el plano, la fuerza sale de un potencial y es conservativa.
2. Que la fuerza se anule en un punto no dice nada sobre si es conservativa. La de un resorte también se anula en el origen.
3. Las dos derivadas cruzadas valen $-40bx^3y$, así que su resta es cero.
4. Cuenta dos veces $5bx^4y^2$, que sale de integrar cualquiera de las dos componentes, y agrega un término $bx^3y^2$ que no está en la fuerza.

# solución
Una fuerza definida en todo el plano es conservativa si su rotacional es cero. En ese caso existe $U$ con $\vec F=-\nabla U$.

**Rotacional.** La fuerza no tiene componente $z$ ni depende de $z$, así que solo la componente $z$ del rotacional puede no ser cero. Sus dos derivadas son

$$\frac{\partial F_y}{\partial x}=-10b\,(4x^3)\,y=-40bx^3y$$

$$\frac{\partial F_x}{\partial y}=-20bx^3\,(2y)=-40bx^3y$$

$$(\nabla\times\vec F)_z=\frac{\partial F_y}{\partial x}-\frac{\partial F_x}{\partial y}=0$$

La fuerza es conservativa.

**Integración en $x$.** De $F_x=-\partial U/\partial x$ sale

$$U=-\int F_x\,\dd x=20by^2\int x^3\,\dd x=5bx^4y^2+g(y)$$

La «constante» de integración $g$ puede depender de $y$, porque la derivada en $x$ no la ve.

**Función $g(y)$.** La otra componente la fija. Se deriva el $U$ hallado:

$$-\frac{\partial U}{\partial y}=-10bx^4y-g'(y)$$

Debe ser igual a $F_y=-10bx^4y$, así que $g'(y)=0$ y $g$ es una constante $K$:

$$U(x,y)=5bx^4y^2+K$$

**Comprobación.** $-\dfrac{\partial U}{\partial x}=-20bx^3y^2$ y $-\dfrac{\partial U}{\partial y}=-10bx^4y$, las dos componentes de $\vec F$.

**Error común.** Que la fuerza se anule en un punto no dice nada sobre si es conservativa. La fuerza de un resorte también se anula en el origen y es conservativa.
