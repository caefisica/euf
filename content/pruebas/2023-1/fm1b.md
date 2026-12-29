---
title: Referencial donde A y B se mueven en sentidos opuestos
topics: [relatividad]
paper: true
---
# pt
No referencial $S$, a partícula A se move com velocidade $(4c/5,0,0)$, enquanto a partícula B está em repouso. No referencial $S'$, que se move com velocidade $(u,0,0)$ em relação ao referencial $S$, as partículas têm velocidades de mesma magnitude e direção, mas sentidos opostos. A velocidade relativa entre os referenciais é dada por

- [x] $u=c/2$
- [ ] $u=-c/2$
- [ ] $u=c$
- [ ] $u=4c/10$
- [ ] $u=-4c/10$

# es
En el sistema de referencia $S$, la partícula A se mueve con velocidad $(4c/5,0,0)$, mientras que la partícula B está en reposo. En el sistema de referencia $S'$, que se mueve con velocidad $(u,0,0)$ respecto de $S$, las partículas tienen velocidades de la misma magnitud y dirección, pero de sentidos opuestos. La velocidad relativa entre los sistemas de referencia está dada por

# pistas
1. La partícula B está quieta en $S$. ¿Con qué velocidad la ve $S'$?
2. La velocidad de A en $S'$ es $\dfrac{v-u}{1-uv/c^2}$ y debe ser opuesta a la de B.
3. Resuelve la ecuación de segundo grado para $u/c$ y quédate con la raíz menor que 1.

# errores

1. Tiene el signo al revés. Si $S'$ se mueve hacia $-x$, las dos partículas avanzan hacia $+x$ en $S'$.
2. Ningún sistema de referencia puede moverse a la velocidad de la luz respecto de otro.
3. Es la mitad de $4c/5$, el resultado de Galileo. En ese sistema, B tendría rapidez $0{,}40c$ y A, $0{,}59c$.
4. Toma la mitad de $4c/5$, como en Galileo, y además se mueve hacia el lado contrario al de A.

# solución
Las velocidades pasan de un sistema a otro con la transformación relativista. Si algo se mueve con velocidad $v$ en $S$, en $S'$ tiene

$$v'=\frac{v-u}{1-uv/c^2}$$

**La partícula B.** En $S$ está en reposo. Con $v=0$ sale $v'_B=-u$.

**La partícula A.** Debe tener la misma rapidez en sentido opuesto, $v'_A=+u$. Con $v=4c/5$, la velocidad de A en $S$:

$$\frac{v-u}{1-uv/c^2}=u$$

**Despejamos $v$.** Pasamos el denominador al otro lado y juntamos los términos con $v$:

$$v-u=u-\frac{u^2v}{c^2}$$

$$v\left(1+\frac{u^2}{c^2}\right)=2u\quad\Rightarrow\quad v=\frac{2u}{1+u^2/c^2}$$

**La ecuación para $u$.** Llamamos $x=u/c$ y reemplazamos $v=4c/5$:

$$\frac45\left(1+x^2\right)=2x\quad\Rightarrow\quad2x^2-5x+2=0$$

$$x=\frac{5\pm\sqrt{25-16}}{4}=\frac{5\pm3}{4}$$

Las raíces son $x=\frac12$ y $x=2$.

La raíz $x=2$ supera la velocidad de la luz. Entonces $u=c/2$.

**Comprobación.** Al componer $c/2$ con $c/2$ se obtiene

$$\frac{1}{1+1/4}\,c=\frac45c$$

**Error común.** $4c/10$ es la mitad de $4c/5$, el resultado de Galileo. La respuesta relativista es mayor, porque las velocidades no se suman de forma directa.
