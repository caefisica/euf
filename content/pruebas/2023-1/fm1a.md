---
title: Referencial donde B y A se mueven en sentidos opuestos
topics: [relatividad]
paper: true
---
# pt
No referencial $S$, a partícula A está em repouso, enquanto a partícula B se move com velocidade $(3c/5,0,0)$. No referencial $S'$, que se move com velocidade $(u,0,0)$ em relação ao referencial $S$, as partículas têm velocidades de mesma magnitude e direção, mas sentidos opostos. A velocidade relativa entre os referenciais é dada por

- [x] $u=c/3$
- [ ] $u=-c/3$
- [ ] $u=c$
- [ ] $u=3c/10$
- [ ] $u=-3c/10$

# es
En el sistema de referencia $S$, la partícula A está en reposo, mientras que la partícula B se mueve con velocidad $(3c/5,0,0)$. En el sistema de referencia $S'$, que se mueve con velocidad $(u,0,0)$ respecto de $S$, las partículas tienen velocidades de la misma magnitud y dirección, pero de sentidos opuestos. La velocidad relativa entre los sistemas de referencia está dada por

# pistas
1. En $S'$, la partícula A se mueve con velocidad $-u$. ¿Cuál debe ser entonces la velocidad de B?
2. Usa la transformación relativista de velocidades, $v'=\dfrac{v-u}{1-uv/c^2}$.
3. Queda una ecuación de segundo grado en $u/c$. Descarta la raíz mayor que 1.

# solución
En $S'$ la partícula A tiene velocidad $-u$, así que B debe tener velocidad $+u$:

$$\frac{v-u}{1-uv/c^2}=u\quad\Rightarrow\quad v=\frac{2u}{1+u^2/c^2}$$

Con $v=3c/5$ y $x=u/c$ queda

$$3x^2-10x+3=0\quad\Rightarrow\quad x=\frac13\ \text{ o }\ x=3$$

La raíz $x=3$ supera la velocidad de la luz. Entonces $u=c/3$.

**Comprobación.** Al componer $c/3$ con $c/3$ se obtiene

$$\frac{2/3}{1+1/9}\,c=\frac{2/3}{10/9}\,c=\frac35c$$

**Error común.** $3c/10$ es la mitad de $3c/5$, el resultado de Galileo. A estas velocidades hay que usar la composición relativista.
