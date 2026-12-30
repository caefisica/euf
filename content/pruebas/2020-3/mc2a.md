---
title: Tensión en tres masas unidas por cuerdas
topics: [newton]
paper: true
---
# en
![A mass m₁ on a table, joined by strings over the two edges to the hanging masses m₂, on the left, and m₃, on the right.](mc2a-masas.svg)

Given a system comprised of three masses $m_1=m_2=m$ and $m_3=2m$ as shown in the figure, calculate the string tension $T_2$. Disregard all friction and assume that all cables are inextensible and massless.

- [x] $(5/4)mg$
- [ ] $(1/4)mg$
- [ ] $mg$
- [ ] $(3/4)mg$
- [ ] $(4/3)mg$

# es
![Una masa m₁ sobre una mesa, unida por cuerdas que pasan por los dos bordes a las masas colgantes m₂, a la izquierda, y m₃, a la derecha.](mc2a-masas.svg)

El sistema de la figura tiene tres masas, $m_1=m_2=m$ y $m_3=2m$. Calcula la tensión $T_2$ de la cuerda. Desprecia toda fricción y supón que las cuerdas son inextensibles y sin masa.

# pistas
1. Las tres masas tienen aceleraciones del mismo módulo. ¿Hacia dónde se mueve $m_3$?
2. Para el sistema completo, la fuerza que lo mueve es la diferencia de los pesos colgantes.
3. Con $a$ conocida, aplica la segunda ley solo a $m_2$, que sube.

# errores
1. Es la fuerza resultante sobre $m_2$, $ma$. La tensión también tiene que sostener su peso.
2. Es la tensión si $m_2$ estuviera en equilibrio. Como acelera hacia arriba, la tensión es mayor que su peso.
3. Sale de $m(g-a)$, como si $m_2$ bajara. La masa mayor es $m_3$, así que $m_2$ sube.
4. Olvida la masa $m_1$: sale de $a=g/3$, la aceleración con solo dos masas.

# solución
Las cuerdas no se estiran, así que las tres masas comparten el módulo de la aceleración. Primero lo hallamos con el sistema completo.

**Aceleración.** La masa $m_3$ baja, $m_2$ sube y $m_1$ se mueve hacia la derecha. Sumamos las tres ecuaciones y las tensiones se cancelan:

$$m_3g-m_2g=(m_1+m_2+m_3)a$$

$$2mg-mg=4ma\quad\Rightarrow\quad a=\frac g4$$

**Tensión sobre $m_2$.** Sube con aceleración $a$:

$$T_2-mg=ma\quad\Rightarrow\quad T_2=m\left(g+\frac g4\right)=\frac54mg$$

**Comprobación.** Para $m_3$, $T_3=2m(g-a)=\frac32mg$. La diferencia $T_3-T_2=\frac14mg$ es justo $m_1a$, la fuerza que acelera la masa de la mesa.
