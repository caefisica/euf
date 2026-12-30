---
title: Cinco electrones en un pozo bidimensional
topics: [atomos]
paper: false
---
# pt
No interior de um poço de potencial infinito bidimensional de lados $L_x=L_y=L$ existe um sistema de $5$ elétrons não interagentes. Sendo $h$ a constante de Planck e $m$ a massa de 1 elétron, qual é a energia, em unidades de $h^2/8mL^2$, do primeiro estado excitado do sistema?

- [x] $22$
- [ ] $5$
- [ ] $9$
- [ ] $13$
- [ ] $12$

# es
Dentro de un pozo de potencial infinito bidimensional de lados $L_x=L_y=L$ hay un sistema de $5$ electrones que no interactúan. Si $h$ es la constante de Planck y $m$ la masa de 1 electrón, ¿cuál es la energía, en unidades de $h^2/8mL^2$, del primer estado excitado del sistema?

# pistas
1. En esas unidades, la energía de un electrón es $n_x^2+n_y^2$, con $n_x,n_y=1,2,3,\ldots$
2. Ordena los niveles y cuenta cuántos electrones caben en cada uno. No olvides el espín ni los estados con la misma energía.
3. Llena los niveles desde abajo. Después busca el cambio de un solo electrón que cuesta menos energía.

# errores

1. Es la energía de un solo electrón en el estado $(1,2)$. Hay que sumar la de los cinco.
2. Es la energía del estado fundamental con $3$ electrones. Con cinco, el fundamental ya suma $19$.
3. Es la energía de un solo electrón en el estado $(2,3)$. Los cinco suman $19$ como mínimo.
4. Es la energía del primer estado excitado con $3$ electrones. Aquí hay cinco, y suman $19$ como mínimo.

# solución
Los electrones no interactúan, así que la energía del sistema es la suma de las energías de cada uno. Primero se hallan los niveles de un electrón y después se llenan según el principio de Pauli.

**Niveles de un electrón.** En un pozo infinito de lados iguales, la energía es la suma de la de dos pozos unidimensionales:

$$E=\frac{h^2}{8mL^2}\,(n_x^2+n_y^2),\quad n_x,n_y=1,2,3,\ldots$$

En unidades de $h^2/8mL^2$, la energía es $n_x^2+n_y^2$. En cada par $(n_x,n_y)$ caben dos electrones, uno por cada estado del espín:

| Energía | Estados $(n_x,n_y)$ | Caben |
| --- | --- | --- |
| $1+1=2$ | $(1,1)$ | 2 |
| $1+4=5$ | $(1,2)$ y $(2,1)$ | 4 |
| $4+4=8$ | $(2,2)$ | 2 |

El nivel que sigue es $(1,3)$ y $(3,1)$, con energía $10$.

**Estado fundamental.** Los cinco electrones ocupan los lugares de menor energía: dos en el nivel 2 y tres en el nivel 5:

$$2(2)+3(5)=19$$

**Primer excitado.** El cambio más barato es subir un electrón al nivel siguiente. Pasar de 2 a 5 cuesta 3, y pasar de 5 a 8 también. Hay dos maneras de hacerlo:

- Uno del nivel 5 pasa al 8: $2(2)+2(5)+8=22$.
- Uno del nivel 2 pasa al 5, donde todavía hay lugar: $2+4(5)=22$.

Las dos dan la misma energía, $22$, en unidades de $h^2/8mL^2$.

**Comprobación.** Ningún cambio puede costar menos de 3, porque los niveles 2, 5 y 8 están separados por 3 y no hay otro entre ellos. El primer excitado está 3 unidades por encima de $19$.

**Error común.** Pensar que en el nivel 5 caben solo dos electrones. Son dos estados, $(1,2)$ y $(2,1)$, y con el espín caben cuatro.
