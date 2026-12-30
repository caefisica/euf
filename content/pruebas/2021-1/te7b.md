---
title: Elongación media y segundo momento de un resorte
topics: [ensembles, probabilidad]
paper: true
---
# pt
Uma balança muito sensível consiste de uma mola de quartzo suspensa por um suporte fixo. A balança está à uma temperatura $T$ em equilíbrio com o ambiente. A menos de uma constante relativa ao referencial adotado, a energia de uma massa $m$, com momento $p$, suspensa pela mola quando deformada de uma quantidade $x$, é descrita por:

$$E(x,p)=\frac{p^2}{2m}+\frac12\alpha\left(x-\frac{mg}{\alpha}\right)^2,$$

onde $\alpha$ é a constante elástica da mola e $g$ a aceleração gravitacional.

Sendo $\beta=1/(\kB T)$, onde $\kB$ é a constante de Boltzmann, podemos dizer que a elongação média da mola $\langle x\rangle$, e seu segundo momento $\langle x^2\rangle$, neste sistema clássico, são dadas respectivamente por:

- [x] $\langle x\rangle=\dfrac{mg}{\alpha}$, $\langle x^2\rangle=\dfrac{\alpha+\beta m^2g^2}{\beta\alpha^2}$
- [ ] $\langle x\rangle=\dfrac{mg}{\alpha}$, $\langle x^2\rangle=\dfrac{m^2g^2}{\alpha^2}$
- [ ] $\langle x\rangle=\dfrac{mg}{\alpha}$, $\langle x^2\rangle=\dfrac{1}{\alpha\beta}$
- [ ] $\langle x\rangle=0$, $\langle x^2\rangle=\dfrac{1+\beta m^2g^2}{\beta\alpha^2}$
- [ ] $\langle x\rangle=\sqrt{\dfrac{1}{\alpha\beta}}$, $\langle x^2\rangle=\dfrac{m^2g^2}{\alpha^2}$

# es
Una balanza muy sensible consiste en un resorte de cuarzo que cuelga de un soporte fijo. La balanza está a una temperatura $T$, en equilibrio con el ambiente. Salvo una constante que depende del referencial elegido, la energía de una masa $m$, con momento lineal $p$, colgada del resorte cuando este se deforma una cantidad $x$, es:

$$E(x,p)=\frac{p^2}{2m}+\frac12\alpha\left(x-\frac{mg}{\alpha}\right)^2,$$

donde $\alpha$ es la constante elástica del resorte y $g$ la aceleración de la gravedad.

Con $\beta=1/(\kB T)$, donde $\kB$ es la constante de Boltzmann, la elongación media del resorte $\langle x\rangle$ y su segundo momento $\langle x^2\rangle$, en este sistema clásico, son respectivamente:

# pistas
1. La probabilidad de una elongación $x$ es proporcional a $e^{-\beta E}$. El momento $p$ se integra aparte y no afecta a $x$.
2. Lo que queda es una gaussiana en $x$. ¿Dónde está su centro?
3. El teorema de equipartición da el valor medio de cada término cuadrático: $\frac12\kB T$. Luego usa $\langle x^2\rangle=\langle x\rangle^2+\langle(x-\langle x\rangle)^2\rangle$.

# errores

1. Da $\langle x\rangle^2$ en lugar de $\langle x^2\rangle$. Falta sumar la dispersión térmica, $\frac1{\alpha\beta}$.
2. Da la dispersión en lugar de $\langle x^2\rangle$. Falta sumar $\langle x\rangle^2=\frac{m^2g^2}{\alpha^2}$.
3. Olvida que el peso estira el resorte: la elongación media es $\frac{mg}\alpha$. Además, la segunda fórmula suma $1$ con una cantidad que tiene unidades.
4. $\sqrt{\frac1{\alpha\beta}}$ es el ancho de la distribución, no la media. Y $\frac{m^2g^2}{\alpha^2}$ es $\langle x\rangle^2$, sin la dispersión térmica.

# solución
**La distribución de $x$.** En equilibrio a temperatura $T$ la probabilidad de un estado clásico es proporcional a $e^{-\beta E}$. La energía es una suma de un término en $p$ y otro en $x$, así que la exponencial es un producto. Al integrar en $p$ solo sale una constante, y queda

$$P(x)\propto\exp\left[-\frac{\beta\alpha}2\left(x-\frac{mg}\alpha\right)^2\right]$$

**La elongación media.** $P(x)$ es una gaussiana, simétrica alrededor de $x_0=\frac{mg}\alpha$. Los valores a un lado y a otro de $x_0$ se compensan, y el promedio es el centro:

$$\langle x\rangle=\frac{mg}\alpha$$

Es también la posición de equilibrio, donde la fuerza del resorte $\alpha x_0$ iguala el peso $mg$.

**La dispersión.** Una gaussiana de varianza $\sigma^2$ tiene la forma $\exp\left[-\frac{(x-x_0)^2}{2\sigma^2}\right]$. Se comparan los exponentes:

$$\frac1{2\sigma^2}=\frac{\beta\alpha}2\quad\Rightarrow\quad\left\langle(x-\langle x\rangle)^2\right\rangle=\sigma^2=\frac1{\alpha\beta}$$

**El segundo momento.** Se desarrolla el cuadrado de la dispersión, con $\langle x\rangle$ constante:

$$\left\langle(x-\langle x\rangle)^2\right\rangle=\langle x^2\rangle-2\langle x\rangle\langle x\rangle+\langle x\rangle^2=\langle x^2\rangle-\langle x\rangle^2$$

Se despeja $\langle x^2\rangle$:

$$\langle x^2\rangle=\sigma^2+\langle x\rangle^2=\frac1{\alpha\beta}+\frac{m^2g^2}{\alpha^2}$$

El denominador común es $\beta\alpha^2$:

$$\langle x^2\rangle=\frac{\alpha+\beta m^2g^2}{\beta\alpha^2}$$

**Comprobación.** El teorema de equipartición da $\frac12\kB T$ a cada término cuadrático de la energía. Para el término elástico:

$$\frac12\alpha\,\sigma^2=\frac12\kB T=\frac1{2\beta}\quad\Rightarrow\quad\sigma^2=\frac1{\alpha\beta}$$

Es el mismo valor. Cuando $T\to0$, $\sigma^2\to0$ y $\langle x^2\rangle\to\langle x\rangle^2$: la masa queda quieta en $x_0$.

**Error común.** Dar la dispersión $\frac1{\alpha\beta}$ en lugar de $\langle x^2\rangle$. Solo coinciden cuando $\langle x\rangle=0$.
