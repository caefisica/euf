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

# errores

1. Tiene el signo al revés. Si $S'$ se mueve hacia $-x$, las dos partículas avanzan hacia $+x$ en $S'$.
2. Ningún sistema de referencia puede moverse a la velocidad de la luz respecto de otro.
3. Es la mitad de $3c/5$, el resultado de Galileo. En ese sistema, A tendría rapidez $0{,}30c$ y B, $0{,}37c$.
4. Toma la mitad de $3c/5$, como en Galileo, y además se mueve hacia el lado contrario al de B.

# solución
Las velocidades pasan de un sistema a otro con la transformación relativista. Si algo se mueve con velocidad $v$ en $S$, en $S'$ tiene

$$v'=\frac{v-u}{1-uv/c^2}$$

**La partícula A.** En $S$ está en reposo. Con $v=0$ sale $v'_A=-u$.

**La partícula B.** Debe tener la misma rapidez en sentido opuesto, $v'_B=+u$. Con $v=3c/5$, la velocidad de B en $S$:

$$\frac{v-u}{1-uv/c^2}=u$$

**Despejamos $v$.** Pasamos el denominador al otro lado y juntamos los términos con $v$:

$$v-u=u-\frac{u^2v}{c^2}$$

$$v\left(1+\frac{u^2}{c^2}\right)=2u\quad\Rightarrow\quad v=\frac{2u}{1+u^2/c^2}$$

**La ecuación para $u$.** Llamamos $x=u/c$ y reemplazamos $v=3c/5$:

$$\frac35\left(1+x^2\right)=2x\quad\Rightarrow\quad3x^2-10x+3=0$$

$$x=\frac{10\pm\sqrt{100-36}}{6}=\frac{10\pm8}{6}$$

Las raíces son $x=\frac13$ y $x=3$.

La raíz $x=3$ supera la velocidad de la luz. Entonces $u=c/3$.

**Comprobación.** Al componer $c/3$ con $c/3$ se obtiene

$$\frac{2/3}{1+1/9}\,c=\frac{2/3}{10/9}\,c=\frac35c$$

**Error común.** $3c/10$ es la mitad de $3c/5$, el resultado de Galileo. A estas velocidades hay que usar la composición relativista.
