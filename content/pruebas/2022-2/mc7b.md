---
title: Lagrangiano sobre una curva cúbica
topics: [lagrange]
paper: true
---
# pt
Uma partícula de massa $m$ está localizada nas proximidades da superfície da Terra. Ela está confinada a mover-se no plano $y=0$ ao longo da curva $z=ax^3$, com o eixo $z$ apontando verticalmente para cima e $a>0$ uma constante. Qual é a lagrangiana da partícula?

- [x] $L=\dfrac{m\dot z^2}{2}\left(1+\dfrac{1}{9a^2(z/a)^{4/3}}\right)-mgz$
- [ ] $L=\dfrac{m\dot z^2}{2}\left(1-\dfrac{1}{9a^2(z/a)^{4/3}}\right)-mgz$
- [ ] $L=\dfrac{m\dot x^2}{2}\left(1+\dfrac{1}{9a^2(x/a)^{4/3}}\right)-mgx$
- [ ] $L=\dfrac{m\dot x^2}{2}\left(1+9a^2x^4\right)+mgx$
- [ ] $L=\dfrac{m\dot x^2}{2}+\dfrac{m\dot z^2}{2}+mgz$

# es
Una partícula de masa $m$ está cerca de la superficie de la Tierra. Está obligada a moverse en el plano $y=0$ a lo largo de la curva $z=ax^3$, con el eje $z$ apuntando verticalmente hacia arriba y $a>0$ una constante. ¿Cuál es el lagrangiano de la partícula?

# pistas
1. Escribe $L=T-V$ con las dos componentes de la velocidad, $\dot x$ y $\dot z$, y la altura $z$.
2. La curva deja un solo grado de libertad. Deriva $z=ax^3$ respecto del tiempo para relacionar $\dot x$ con $\dot z$.
3. Elimina $x$ y $\dot x$, para que quede todo en función de $z$ y $\dot z$.

# errores

1. Resta la parte horizontal de la energía cinética. $\dot x^2$ y $\dot z^2$ se suman, y con el signo menos la energía cinética sería negativa cerca de $z=0$.
2. Cambia $z$ por $x$ en el resultado. La altura es $z$, no $x$, y con $x$ como coordenada el paréntesis es $1+9a^2x^4$.
3. La energía cinética es correcta, pero el potencial no: la altura es $ax^3$, no $x$, y en $L=T-V$ entra con signo menos.
4. Trata $x$ y $z$ como independientes, sin usar la curva $z=ax^3$. Además, el potencial entra en $L$ con signo menos.

# solución
El lagrangiano es $L=T-V$, la energía cinética menos la potencial. La partícula se mueve sobre una curva, así que basta una coordenada. Las opciones usan $z$, y hay que eliminar $x$.

**Energías.** En el plano $y=0$ la velocidad tiene componentes $\dot x$ y $\dot z$. Como $z$ apunta hacia arriba, $V=mgz$:

$$L=\frac m2\left(\dot x^2+\dot z^2\right)-mgz$$

**Ligadura.** Se deriva $z=ax^3$ respecto del tiempo con la regla de la cadena:

$$\dot z=3ax^2\,\dot x$$

Se despeja $\dot x$ y se eleva al cuadrado:

$$\dot x^2=\frac{\dot z^2}{9a^2x^4}$$

De la curva sale $x=(z/a)^{1/3}$, así que $x^4=(z/a)^{4/3}$:

$$\dot x^2=\frac{\dot z^2}{9a^2(z/a)^{4/3}}$$

**Reemplazo.** Se pone en $L$ y se saca $\dot z^2$ como factor común:

$$L=\frac{m\dot z^2}{2}\left(1+\frac{1}{9a^2(z/a)^{4/3}}\right)-mgz$$

**Comprobación.** Lejos del origen, con $z$ grande, la curva es casi vertical y queda $L\approx\frac12m\dot z^2-mgz$, el de una caída libre.

**Error común.** También se puede usar $x$ como coordenada, pero entonces la altura sigue siendo $z$, no $x$: $L=\frac12m\dot x^2(1+9a^2x^4)-mgax^3$. Y el signo del potencial en $L$ es negativo.
