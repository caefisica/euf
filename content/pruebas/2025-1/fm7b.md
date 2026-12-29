---
title: Velocidades en el átomo de Bohr
topics: [atomos]
paper: false
---
# pt
De acordo com o modelo de Bohr para o átomo de hidrogênio, qual a razão entre os módulos das velocidades do elétron na primeira órbita de Bohr, $v_1$, e na terceira órbita de Bohr, $v_3$, ou seja, $v_1/v_3$?

- [x] $3$
- [ ] $9$
- [ ] $\sqrt3$
- [ ] $1$
- [ ] $1/3$

# es
Según el modelo de Bohr para el átomo de hidrógeno, ¿cuál es la razón entre los módulos de las velocidades del electrón en la primera órbita de Bohr, $v_1$, y en la tercera órbita de Bohr, $v_3$, es decir, $v_1/v_3$?

# pistas
1. Usa las dos ideas de Bohr: la fuerza eléctrica mantiene la órbita circular y $mvr=n\hbar$.
2. Escribe la fuerza centrípeta con $mvr$ y el radio desaparece.

# errores

1. Es la razón entre las energías, $E_n\propto1/n^2$. La velocidad va como $1/n$.
2. Sale de $v\propto1/\sqrt r$ si se toma $r\propto n$. En el modelo de Bohr el radio crece como $n^2$, y entonces $v\propto1/n$.
3. Supone que la velocidad es igual en todas las órbitas. En la más cercana la atracción es mayor y el electrón va más rápido.
4. Es la razón inversa, $v_3/v_1$. El electrón va más rápido en la primera órbita, así que $v_1/v_3$ es mayor que 1.

# solución
En el modelo de Bohr, el electrón gira en una órbita circular alrededor del protón, y su momento angular solo puede valer $mvr=n\hbar$, con $n=1,2,3,\ldots$

**La fuerza.** La atracción eléctrica es la fuerza centrípeta:

$$\frac{mv^2}{r}=\frac{e^2}{4\pi\varepsilon_0r^2}$$

Multiplicamos por $r^2$ y agrupamos el momento angular:

$$(mvr)\,v=\frac{e^2}{4\pi\varepsilon_0}$$

**La velocidad.** Reemplazamos $mvr=n\hbar$ y despejamos $v$:

$$v_n=\frac{e^2}{4\pi\varepsilon_0\hbar}\,\frac1n$$

**La razón.** El primer factor es igual en todas las órbitas y se cancela:

$$\frac{v_1}{v_3}=\frac{1/1}{1/3}=3$$

**Comprobación.** La energía cinética es $\frac12mv_n^2\propto1/n^2$, como los niveles $E_n=-13{,}6\un{eV}/n^2$.

**Error común.** $9$ es la razón entre los radios, $r_n\propto n^2$, o entre las energías. No es la razón entre las velocidades.
