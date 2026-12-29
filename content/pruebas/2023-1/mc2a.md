---
title: Una gota de Millikan que sube desde el reposo
topics: [newton]
paper: true
---
# pt
No experimento da gota de Millikan, gotas minúsculas de óleo em um tubo com ar são aceleradas através de um campo elétrico. Um estudante aplica um campo elétrico de módulo constante $E$ e observa a gota **subir**. Das forças que atuam sobre a gota, a força elétrica a puxa para cima, enquanto o seu peso e a força de resistência do fluido, esta última proporcional a sua velocidade, se opõem ao movimento, o que é descrito pela força resultante

$$F_r=qE-mg-bv.$$

Despreza-se o empuxo do ar sobre a gota de óleo no tubo. Aqui, $q$ é a carga elétrica (positiva) da gota, $m$ é a massa da gota, $g$ é a aceleração gravitacional e $b$ é uma constante positiva.

Supondo a gota em repouso no instante $t=0$, é correto afirmar que a velocidade da gota em função do tempo é dada por:

- [x] $\dfrac{qE-mg}{b}\left(1-e^{-\frac bmt}\right)$
- [ ] $\dfrac{qE-mg}{2b}\left(1-e^{-\frac{2b}mt}\right)$
- [ ] $\dfrac{qE-mg}{3b}\left(1-e^{-\frac{3b}mt}\right)$
- [ ] $\dfrac{(qE-mg)}{m}t$
- [ ] $\dfrac{qE}{b}$

# es
En el experimento de la gota de Millikan, gotas minúsculas de aceite en un tubo con aire se aceleran con un campo eléctrico. Un estudiante aplica un campo eléctrico de módulo constante $E$ y observa que la gota **sube**. De las fuerzas que actúan sobre la gota, la eléctrica la jala hacia arriba, mientras que su peso y la fuerza de resistencia del fluido, esta última proporcional a su velocidad, se oponen al movimiento. La fuerza resultante es

$$F_r=qE-mg-bv.$$

Se desprecia el empuje del aire sobre la gota de aceite en el tubo. Aquí, $q$ es la carga eléctrica (positiva) de la gota, $m$ es su masa, $g$ es la aceleración de la gravedad y $b$ es una constante positiva.

Si la gota está en reposo en el instante $t=0$, es correcto afirmar que su velocidad en función del tiempo es:

# pistas
1. Al inicio $v=0$. Después de mucho tiempo la gota sube con velocidad constante. ¿Cuánto vale la fuerza resultante en ese momento?
2. Escribe $m\dfrac{\dd v}{\dd t}=qE-mg-bv$. Es una ecuación lineal de primer orden.
3. Llama $v_L$ a la velocidad límite. La ecuación queda $\dfrac{\dd v}{\dd t}=-\dfrac bm\,(v-v_L)$.

# errores

1. Es la solución para una resistencia $2bv$. Con $bv$, a esa velocidad final todavía sobra la mitad de la fuerza y la gota sigue acelerando.
2. Es la solución para una resistencia $3bv$. Con $bv$, a esa velocidad final todavía sobran dos tercios de la fuerza.
3. Olvida la resistencia del aire. Solo vale al comienzo, cuando $v$ es casi cero.
4. Es constante, así que no cumple $v(0)=0$. Tampoco es la velocidad límite, porque le falta restar el peso.

# solución
La segunda ley de Newton da una ecuación diferencial para la velocidad:

$$m\frac{\dd v}{\dd t}=qE-mg-bv$$

**Velocidad límite.** La gota deja de acelerar cuando la fuerza resultante es cero:

$$qE-mg-bv_L=0\quad\Rightarrow\quad v_L=\frac{qE-mg}{b}$$

**Cambio de variable.** Se reemplaza $qE-mg=bv_L$ y se divide entre $m$:

$$\frac{\dd v}{\dd t}=\frac{bv_L-bv}{m}=-\frac bm\,(v-v_L)$$

Sea $u=v-v_L$. Como $v_L$ es constante, $\dd u/\dd t=\dd v/\dd t$ y queda

$$\frac{\dd u}{\dd t}=-\frac bm\,u$$

La función cuya derivada es ella misma por $-b/m$ es la exponencial:

$$u(t)=u(0)\,e^{-\frac bmt}$$

**Condición inicial.** La gota parte del reposo, $v(0)=0$, así que $u(0)=-v_L$:

$$v-v_L=-v_L\,e^{-\frac bmt}$$

$$v(t)=v_L\left(1-e^{-\frac bmt}\right)=\frac{qE-mg}{b}\left(1-e^{-\frac bmt}\right)$$

**Comprobación.** Para $t$ pequeño, $1-e^{-bt/m}\approx bt/m$ y queda $v\approx\dfrac{qE-mg}{m}\,t$. Es un movimiento con aceleración constante, el que da la fuerza $qE-mg$ sola, porque al inicio aún no hay resistencia.

**Error común.** Tomar $\dfrac{qE-mg}{m}\,t$ para todo tiempo olvida la resistencia del aire.
