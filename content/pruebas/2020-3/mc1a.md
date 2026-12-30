---
title: Aceleración de un camión con la carga que resbala y vacío
topics: [newton]
paper: true
---
# en
A truck of mass $M$ has a smaller mass $m$ in its cargo hold, which stays at rest on a horizontal road. At a given time, the truck accelerates abruptly and the mass $m$ begins to slide. Given that the acceleration of the object of mass $m$ is half of the acceleration of the truck, $a$, what would be the acceleration of the same truck if its cargo hold is empty when it accelerates? Assume that the force applied on the truck is the same in both cases.

- [x] $\left(1+\dfrac{m}{2M}\right)a$
- [ ] $\left(1+\dfrac{m}{M}\right)a$
- [ ] $\dfrac{M}{m}\,a$
- [ ] $\left(1-\dfrac{3m}{2M+4m}\right)a$
- [ ] $\dfrac{m}{M}\,a$

# es
Un camión de masa $M$ lleva en su caja un objeto de masa menor $m$, en reposo sobre una carretera horizontal. En cierto instante, el camión acelera bruscamente y la masa $m$ empieza a resbalar. La aceleración del objeto de masa $m$ es la mitad de la aceleración $a$ del camión. ¿Cuál sería la aceleración del mismo camión si acelerara con la caja vacía? Supón que la fuerza aplicada al camión es la misma en los dos casos.

# pistas
1. ¿Qué fuerza horizontal acelera al objeto? ¿Cuánto vale?
2. El objeto ejerce sobre el camión la fuerza opuesta.
3. Escribe $F$ para el camión con carga y luego divide entre $M$.

# errores
1. Supone que el objeto se mueve junto con el camión, con aceleración $a$. Resbala, y su aceleración es $a/2$.
2. Sin carga, con $m\to0$, tiene que quedar $a$. Esta expresión crece sin límite.
3. Es menor que $a$. Con la misma fuerza y sin la fricción de la carga, el camión acelera más, no menos.
4. Sin carga, con $m\to0$, tiene que quedar $a$. Esta expresión da cero.

# solución
La fricción es la única fuerza horizontal sobre el objeto. Por la tercera ley, esa misma fuerza frena al camión.

**Objeto.** Su aceleración respecto del suelo es $a/2$:

$$f=m\frac a2$$

**Camión con carga.** La fuerza aplicada $F$ empuja hacia adelante y la fricción del objeto, hacia atrás:

$$F-f=Ma\quad\Rightarrow\quad F=Ma+\frac{ma}{2}$$

**Camión vacío.** Con la misma fuerza:

$$a'=\frac FM=\left(1+\frac{m}{2M}\right)a$$

**Comprobación.** Si $m\to0$, queda $a'=a$. Si el objeto no resbalara, los dos se moverían juntos y saldría $(1+m/M)a$, un valor mayor: al resbalar, la carga frena menos al camión.
