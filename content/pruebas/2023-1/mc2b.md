---
title: Una gota de Millikan con resistencia 2bv
topics: [newton]
paper: true
---
# pt
No experimento da gota de Millikan, gotas minúsculas de óleo em um tubo com ar são aceleradas através de um campo elétrico. Um estudante aplica um campo elétrico de módulo constante $E$ e observa a gota subir. Das forças que atuam sobre a gota, a força elétrica a puxa para cima, enquanto o seu peso e a força de resistência do fluido, esta última proporcional a sua velocidade, se opõem ao movimento, o que é descrito pela força resultante

$$F_r=qE-mg-2bv.$$

Despreza-se o empuxo do ar sobre a gota de óleo no tubo. Aqui, $q$ é a carga elétrica (positiva) da gota, $m$ é a massa da gota, $g$ é a aceleração gravitacional e $b$ é uma constante positiva.

Supondo a gota em repouso no instante $t=0$, é correto afirmar que a velocidade da gota em função do tempo é dada por:

- [x] $\dfrac{qE-mg}{2b}\left(1-e^{-\frac{2b}mt}\right)$
- [ ] $\dfrac{qE-mg}{b}\left(1-e^{-\frac bmt}\right)$
- [ ] $\dfrac{qE-mg}{3b}\left(1-e^{-\frac{3b}mt}\right)$
- [ ] $\dfrac{(qE-mg)}{m}t$
- [ ] $\dfrac{2qE}{b}$

# es
En el experimento de la gota de Millikan, gotas minúsculas de aceite en un tubo con aire se aceleran con un campo eléctrico. Un estudiante aplica un campo eléctrico de módulo constante $E$ y observa que la gota sube. De las fuerzas que actúan sobre la gota, la eléctrica la jala hacia arriba, mientras que su peso y la fuerza de resistencia del fluido, esta última proporcional a su velocidad, se oponen al movimiento. La fuerza resultante es

$$F_r=qE-mg-2bv.$$

Se desprecia el empuje del aire sobre la gota de aceite en el tubo. Aquí, $q$ es la carga eléctrica (positiva) de la gota, $m$ es su masa, $g$ es la aceleración de la gravedad y $b$ es una constante positiva.

Si la gota está en reposo en el instante $t=0$, es correcto afirmar que su velocidad en función del tiempo es:

# pistas
1. ¿Qué velocidad tiene la gota cuando la fuerza resultante se anula?
2. La ecuación de movimiento es $m\dfrac{\dd v}{\dd t}=qE-mg-2bv$. Puedes separar variables o buscar cómo decae la diferencia con la velocidad límite.
3. El coeficiente de la resistencia es $2b$ y aparece en dos lugares: en la velocidad límite y en el tiempo de decaimiento.

# errores

1. Es la solución para una resistencia $bv$. Aquí el coeficiente es $2b$, en la velocidad límite y en el exponente.
2. Es la solución para una resistencia $3bv$. Con $2bv$, a esa velocidad final todavía sobra un tercio de la fuerza.
3. Olvida la resistencia del aire. Solo vale al comienzo, cuando $v$ es casi cero.
4. Es constante, así que no cumple $v(0)=0$. Tampoco es la velocidad límite, que es $\dfrac{qE-mg}{2b}$.

# solución
La segunda ley de Newton da una ecuación diferencial para la velocidad:

$$m\frac{\dd v}{\dd t}=qE-mg-2bv$$

**Separación de variables.** Se pasa todo lo que tiene $v$ a un lado y el tiempo al otro. La gota parte del reposo, así que $v$ va de $0$ a $v$ mientras el tiempo va de $0$ a $t$:

$$\int_0^v\frac{\dd v'}{qE-mg-2bv'}=\int_0^t\frac{\dd t'}{m}$$

**Integrales.** Sea $u=qE-mg-2bv'$. Entonces $\dd u=-2b\,\dd v'$, y la integral de la izquierda es $-\frac{1}{2b}\int\dd u/u$, un logaritmo:

$$-\frac{1}{2b}\ln\left(\frac{qE-mg-2bv}{qE-mg}\right)=\frac tm$$

**Despeje.** Se multiplica por $-2b$ y se aplica la exponencial:

$$\frac{qE-mg-2bv}{qE-mg}=e^{-\frac{2b}mt}$$

El lado izquierdo es $1-2bv/(qE-mg)$, así que

$$\frac{2bv}{qE-mg}=1-e^{-\frac{2b}mt}$$

$$v(t)=\frac{qE-mg}{2b}\left(1-e^{-\frac{2b}mt}\right)$$

**Comprobación.** Para $t\to\infty$, $v=\dfrac{qE-mg}{2b}$, que es justo la velocidad con la que $F_r=0$. En $t=0$ da $v=0$.

**Error común.** Usar la solución conocida para una resistencia $bv$. Aquí el coeficiente es $2b$, y hay que cambiarlo en los dos lugares.
