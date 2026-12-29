---
title: Masa de un bloque a partir de la fuerza que lo empuja
topics: [newton]
paper: false
---
# pt
Três blocos, de massas $M$, $m_1$ e $m_2$, estão submetidos a uma força horizontal de módulo $F$, conforme ilustrado na figura. Suponha que **NÃO** haja atrito entre quaisquer superfícies e que a força horizontal tenha sido ajustada de forma que não ocorra movimento relativo entre os blocos. Nessas condições, determine a massa $M$ em função de $F$, $m_1$, $m_2$ e do módulo da aceleração da gravidade. Considere que a aceleração da gravidade tem módulo $g$ e é orientada verticalmente para baixo.

![O bloco M está no chão e é empurrado para a direita por F. O bloco m1 está em cima de M e se liga por um fio, que passa por uma polia, ao bloco m2, pendurado e encostado na face direita de M.](bloques.svg)

- [x] $M=\dfrac{m_1}{m_2}\dfrac Fg-m_1-m_2$
- [ ] $M=\dfrac{m_1}{m_2}\dfrac Fg+m_1-m_2$
- [ ] $M=\dfrac{m_1}{m_2}\dfrac Fg-m_1+m_2$
- [ ] $M=\dfrac{m_1}{m_2}\dfrac Fg+m_1+m_2$
- [ ] $M=\dfrac{m_1}{m_2}\dfrac Fg$

# es
Tres bloques, de masas $M$, $m_1$ y $m_2$, están sometidos a una fuerza horizontal de módulo $F$, como muestra la figura. Supón que **NO** hay fricción entre ninguna de las superficies y que la fuerza horizontal se ajustó para que no haya movimiento relativo entre los bloques. En esas condiciones, determina la masa $M$ en función de $F$, $m_1$, $m_2$ y del módulo de la aceleración de la gravedad. La aceleración de la gravedad tiene módulo $g$ y apunta verticalmente hacia abajo.

![El bloque M está en el piso y F lo empuja hacia la derecha. El bloque m1 está encima de M y se une por una cuerda, que pasa por una polea, al bloque m2, que cuelga apoyado en la cara derecha de M.](bloques.svg)

# pistas
1. Los tres bloques comparten la misma aceleración horizontal $a$. Para el conjunto, $F=(M+m_1+m_2)\,a$.
2. Falta $a$. La tensión sostiene a $m_2$ en la vertical y es la única fuerza horizontal sobre $m_1$.

# errores

1. Suma $m_1$ en lugar de restarla. $\frac{m_1}{m_2}\frac Fg$ es la masa total, y para obtener $M$ hay que quitarle las otras dos.
2. Suma $m_2$ en lugar de restarla. $\frac{m_1}{m_2}\frac Fg$ es la masa total, y para obtener $M$ hay que quitarle las otras dos.
3. Suma $m_1$ y $m_2$ en lugar de restarlas. Así $M$ saldría mayor que la masa total.
4. Es la masa total de los tres bloques, $F/a$. Falta restar $m_1$ y $m_2$.

# solución
No hay movimiento relativo, así que los tres bloques tienen la misma aceleración horizontal $a$ y ninguno se mueve en la vertical. Se aplica la segunda ley de Newton a cada parte. Suponemos una cuerda y una polea ideales, sin masa ni fricción, para que la tensión $T$ sea la misma en los dos extremos de la cuerda.

**Bloque $m_2$, en la vertical.** La tensión tira hacia arriba y el peso hacia abajo. La cara de $M$ lo empuja solo en la horizontal, porque no hay fricción. Como no sube ni baja,

$$T-m_2g=0\quad\Rightarrow\quad T=m_2g$$

**Bloque $m_1$, en la horizontal.** Sin fricción con $M$, la única fuerza horizontal es la tensión:

$$T=m_1a$$

**La aceleración.** Se igualan las dos expresiones de $T$:

$$m_1a=m_2g\quad\Rightarrow\quad a=\frac{m_2}{m_1}\,g$$

**El conjunto, en la horizontal.** La tensión y las fuerzas de contacto entre los bloques son internas y se cancelan de a pares. El piso no tiene fricción, así que la única fuerza externa horizontal es $F$:

$$F=(M+m_1+m_2)\,a$$

Se divide entre $a$ y se reemplaza su valor:

$$M+m_1+m_2=\frac Fa=\frac{F}{m_2g/m_1}=\frac{m_1}{m_2}\frac Fg$$

Se restan $m_1$ y $m_2$:

$$M=\frac{m_1}{m_2}\frac Fg-m_1-m_2$$

**Comprobación.** Las fuerzas horizontales sobre $M$ son $F$, el empuje $m_2a$ con que $m_2$ lo frena y la tensión $T=m_1a$ que la cuerda ejerce hacia atrás sobre la polea. Queda $F-m_2a-m_1a=Ma$, que es la ecuación del conjunto.

**Atajo.** $F/a$ es la masa **total**. Para quedarse con $M$ hay que restar las otras dos.
