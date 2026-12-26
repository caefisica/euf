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

# solución
La única componente del rotacional que puede no ser cero es la $z$:

$$\frac{\partial F_y}{\partial x}-\frac{\partial F_x}{\partial y}=-40bx^3y-(-40bx^3y)=0$$

La fuerza está definida en todo el plano y su rotacional es cero, así que es conservativa. El potencial sale de integrar $F_x$ en $x$:

$$U=-\int F_x\,\dd x=5bx^4y^2+g(y)$$

De $-\dfrac{\partial U}{\partial y}=-10bx^4y-g'(y)$ y $F_y=-10bx^4y$ se obtiene $g'(y)=0$. Entonces $g$ es una constante:

$$U(x,y)=5bx^4y^2+K$$

**Comprobación.** $-\dfrac{\partial U}{\partial x}=-20bx^3y^2$ y $-\dfrac{\partial U}{\partial y}=-10bx^4y$, las dos componentes de $\vec F$.

**Error común.** Que la fuerza se anule en un punto no dice nada sobre si es conservativa. La fuerza de un resorte también se anula en el origen y es conservativa.
