---
title: Un bote frenado contra la corriente
topics: [newton]
paper: true
---
# pt
Um barco de massa $m$ locomove-se contrariamente à correnteza de um rio partindo com velocidade inicial $v_0$. Sua velocidade é reduzida pela água por uma força $F=-\alpha\cdot(v+v_C)$, onde $\alpha$ é uma constante positiva e $-v_C$ é a velocidade da correnteza. O tempo necessário até que o barco atinja a condição de velocidade instantânea nula é:

- [x] $t=\dfrac m\alpha\ln\left(\dfrac{v_0+v_C}{v_C}\right)$
- [ ] $t=\dfrac m\alpha\ln\left(\dfrac{v_0}{v_C}\right)$
- [ ] $t=\dfrac m\alpha$
- [ ] $t=\dfrac m\alpha\ln\left(\dfrac{2v_0}{v_C}\right)$
- [ ] $t=\dfrac m\alpha\ln\left(\dfrac{v_C}{v_0}\right)$

# es
Un bote de masa $m$ se mueve en contra de la corriente de un río y parte con velocidad inicial $v_0$. El agua reduce su velocidad con una fuerza $F=-\alpha\cdot(v+v_C)$, donde $\alpha$ es una constante positiva y $-v_C$ es la velocidad de la corriente. El tiempo necesario para que el bote alcance la condición de velocidad instantánea nula es:

# pistas
1. Escribe la segunda ley de Newton como una ecuación para $v(t)$ y separa las variables.
2. El cambio $u=v+v_C$, la velocidad respecto del agua, deja la ecuación $m\dot u=-\alpha u$.
3. La velocidad $v$ va de $v_0$ a $0$. ¿De qué valor a qué valor va $u$?

# errores

1. Olvida sumar $v_C$ en el numerador. Con $v_0=v_C$ daría cero, aunque el bote se esté moviendo.
2. No depende de $v_0$. Un bote que parte más rápido debe tardar más en detenerse.
3. Solo coincide si $v_0=v_C$, cuando $v_0+v_C=2v_0$. Con $v_0=v_C/2$ daría cero, aunque el bote se esté moviendo.
4. Olvida sumar $v_C$ e invierte el cociente. Con $v_0>v_C$ daría un tiempo negativo.

# solución
Tomamos como positivo el sentido en que avanza el bote. El agua se mueve con velocidad $-v_C$, así que $v-(-v_C)=v+v_C$ es la velocidad del bote respecto del agua. La única fuerza que cambia su velocidad es la que da el enunciado, y la segunda ley de Newton queda

$$m\frac{\dd v}{\dd t}=-\alpha(v+v_C)$$

**Separar variables.** Se pasa todo lo que tiene $v$ a un lado y el tiempo al otro:

$$\frac{\dd v}{v+v_C}=-\frac\alpha m\,\dd t$$

Se integra desde el inicio, cuando la velocidad es $v_0$, hasta el instante $t$ en que es $0$:

$$\int_{v_0}^{0}\frac{\dd v}{v+v_C}=-\frac\alpha m\int_0^t\dd t'=-\frac{\alpha t}{m}$$

**La integral.** La primitiva de $1/(v+v_C)$ es $\ln(v+v_C)$:

$$\Big[\ln(v+v_C)\Big]_{v_0}^{0}=\ln v_C-\ln(v_0+v_C)$$

Al igualar los dos lados,

$$\ln v_C-\ln(v_0+v_C)=-\frac{\alpha t}{m}$$

**Despejar el tiempo.** Se multiplica por $-m/\alpha$, que cambia el orden de la resta, y la resta de logaritmos es el logaritmo del cociente:

$$t=\frac m\alpha\Big[\ln(v_0+v_C)-\ln v_C\Big]=\frac m\alpha\ln\left(\frac{v_0+v_C}{v_C}\right)$$

**Comprobación.** Con $v_0=0$ el bote ya está detenido y la fórmula da $t=0$. Con $v_C\to0$ da $t\to\infty$: sin corriente, esta fuerza lo frena cada vez más despacio y nunca lo detiene del todo.

**Error común.** Integrar $\dd v/v$ y olvidar $v_C$. La fuerza depende de la velocidad respecto del agua, no respecto de la orilla.
