---
title: Un bote con resistencia cuadrática contra la corriente
topics: [newton]
paper: true
---
# pt
Um barco de massa $m$ locomove-se contrariamente à correnteza de um rio partindo com velocidade inicial $v_0$. Sua velocidade é reduzida pela água por uma força $F=-\alpha\cdot(v+v_C)^2$, onde $\alpha$ é uma constante positiva e $-v_C$ é a velocidade da correnteza. O tempo necessário até que o barco atinja a condição de velocidade instantânea nula é:

- [x] $t=\dfrac m\alpha\,\dfrac{v_0}{v_C(v_0+v_C)}$
- [ ] $t=\dfrac{m}{\alpha(v_0+v_C)}$
- [ ] $t=\dfrac{m}{v_0\alpha}$
- [ ] $t=\dfrac{m}{v_C\alpha}$
- [ ] $t=\dfrac{2m}{\alpha(v_0+v_C)}$

# es
Un bote de masa $m$ se mueve en contra de la corriente de un río y parte con velocidad inicial $v_0$. El agua reduce su velocidad con una fuerza $F=-\alpha\cdot(v+v_C)^2$, donde $\alpha$ es una constante positiva y $-v_C$ es la velocidad de la corriente. El tiempo necesario para que el bote alcance la condición de velocidad instantánea nula es:

# pistas
1. Escribe la segunda ley de Newton como una ecuación para $v(t)$ y separa las variables.
2. Con $u=v+v_C$, la velocidad respecto del agua, queda $m\dot u=-\alpha u^2$. La primitiva de $1/u^2$ es $-1/u$.
3. La velocidad $v$ va de $v_0$ a $0$. ¿De qué valor a qué valor va $u$?

# errores

1. Es solo uno de los dos límites de la integral. Disminuye al aumentar $v_0$, y un bote más rápido debe tardar más.
2. No tiene en cuenta la corriente. Además, disminuye al aumentar $v_0$, y un bote más rápido debe tardar más.
3. Es solo el otro límite de la integral, el tiempo cuando $v_0$ es enorme. Con $v_0=0$ el bote ya está detenido y debe dar cero.
4. Disminuye al aumentar $v_0$, y un bote más rápido debe tardar más. Además, con $v_0=0$ no da cero.

# solución
Tomamos como positivo el sentido en que avanza el bote. El agua se mueve con velocidad $-v_C$, así que $v-(-v_C)=v+v_C$ es la velocidad del bote respecto del agua. La única fuerza que cambia su velocidad es la que da el enunciado, y la segunda ley de Newton queda

$$m\frac{\dd v}{\dd t}=-\alpha(v+v_C)^2$$

**Separar variables.** Se pasa todo lo que tiene $v$ a un lado y el tiempo al otro:

$$\frac{\dd v}{(v+v_C)^2}=-\frac\alpha m\,\dd t$$

Se integra desde el inicio, cuando la velocidad es $v_0$, hasta el instante $t$ en que es $0$:

$$\int_{v_0}^{0}\frac{\dd v}{(v+v_C)^2}=-\frac\alpha m\int_0^t\dd t'=-\frac{\alpha t}{m}$$

**La integral.** La primitiva de $1/(v+v_C)^2$ es $-1/(v+v_C)$:

$$\left[-\frac1{v+v_C}\right]_{v_0}^{0}=-\frac1{v_C}+\frac1{v_0+v_C}$$

Al igualar los dos lados,

$$-\frac1{v_C}+\frac1{v_0+v_C}=-\frac{\alpha t}{m}$$

**Despejar el tiempo.** Se multiplica por $-m/\alpha$:

$$t=\frac m\alpha\left(\frac1{v_C}-\frac1{v_0+v_C}\right)$$

Se restan las fracciones con el denominador común $v_C(v_0+v_C)$:

$$t=\frac m\alpha\,\frac{(v_0+v_C)-v_C}{v_C(v_0+v_C)}=\frac m\alpha\,\frac{v_0}{v_C(v_0+v_C)}$$

**Comprobación.** Con $v_0=0$ el bote ya está detenido y la fórmula da $t=0$. Ninguna de las otras opciones cumple eso.

**Error común.** Quedarse con un solo límite de la integral da $m/(\alpha v_C)$ o $m/[\alpha(v_0+v_C)]$. El primero es el tiempo cuando $v_0\to\infty$.
