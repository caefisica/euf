---
title: Choque en que el blanco se parte en dos
topics: [muchas-particulas]
paper: false
---
# pt
Uma partícula de massa $m$ move-se ao longo do eixo $x$ com velocidade $v$ no momento em que ela colide com uma outra partícula de massa $2m$ inicialmente em repouso. Após a colisão, a partícula de massa $m$ fica em repouso e a partícula de massa $2m$ divide-se em dois pedaços de massas iguais a $m$, que se movem com velocidades que fazem um mesmo ângulo $\theta>0$ com relação ao eixo $x$, conforme a figura abaixo. Qual das alternativas abaixo descreve corretamente os módulos das velocidades desses dois pedaços? Considere $v\ll c$.

![Antes da colisão, a massa m avança com velocidade v em direção à massa 2m em repouso. Após a colisão, a massa m está parada e dois pedaços de massa m saem para a frente, um para cima e outro para baixo, cada um a um ângulo θ do eixo.](mc2a-fragmentos.svg)

- [x] Os módulos das velocidades dos dois pedaços são maiores que $v/2$
- [ ] O módulo da velocidade de um dos pedaços é $v$ enquanto o do outro é menor do que $v$
- [ ] Os módulos das velocidades dos dois pedaços valem $v/2$
- [ ] O módulo da velocidade de um dos pedaços é $v/2$ enquanto o do outro é maior que $v/2$
- [ ] Os módulos das velocidades dos dois pedaços valem $v$

# es
Una partícula de masa $m$ se mueve a lo largo del eje $x$ con velocidad $v$ cuando choca con otra partícula de masa $2m$ inicialmente en reposo. Después del choque, la partícula de masa $m$ queda en reposo y la de masa $2m$ se divide en dos pedazos de masas iguales a $m$, que se mueven con velocidades que forman un mismo ángulo $\theta>0$ con el eje $x$, como muestra la figura. ¿Cuál de las alternativas describe correctamente los módulos de las velocidades de esos dos pedazos? Considera $v\ll c$.

![Antes del choque, la masa m avanza con velocidad v hacia la masa 2m en reposo. Después, la masa m está quieta y dos pedazos de masa m salen hacia adelante, uno hacia arriba y otro hacia abajo, cada uno a un ángulo θ del eje.](mc2a-fragmentos.svg)

- [x] Los módulos de las velocidades de los dos pedazos son mayores que $v/2$
- [ ] El módulo de la velocidad de un pedazo es $v$ y el del otro es menor que $v$
- [ ] Los módulos de las velocidades de los dos pedazos valen $v/2$
- [ ] El módulo de la velocidad de un pedazo es $v/2$ y el del otro es mayor que $v/2$
- [ ] Los módulos de las velocidades de los dos pedazos valen $v$

# pistas
1. En el choque se conserva el momento lineal, y es un vector: usa sus dos componentes.
2. La componente $y$ total es cero antes y después. ¿Qué dice eso de las dos rapideces?
3. En $x$, los dos pedazos juntos deben llevar el momento $mv$. Escribe esa ecuación con $\cos\theta$.

# errores

1. Los dos pedazos tienen la misma masa y salen con el mismo ángulo. Si sus velocidades fueran distintas, el momento en $y$ no se cancelaría.
2. Olvida que parte del movimiento va en $y$. Solo sería $v/2$ con $\theta=0$, y el enunciado dice que $\theta>0$.
3. Los dos módulos deben ser iguales. Si no, el momento en $y$ no se cancelaría.
4. Solo ocurre si $\cos\theta=\frac12$, es decir, $\theta=60^\circ$. El enunciado no fija el ángulo.

# solución
En el choque solo actúan fuerzas entre las partículas, que son internas. El momento lineal total se conserva, y como es un vector, se conserva cada componente.

Sean $u_1$ y $u_2$ los módulos de las velocidades de los pedazos de arriba y de abajo.

**Componente $y$.** Antes del choque todo el movimiento es a lo largo de $x$, así que el momento en $y$ es cero. Después, un pedazo sube y el otro baja con el mismo ángulo $\theta$:

$$0=mu_1\sen\theta-mu_2\sen\theta$$

Como $\theta>0$, $\sen\theta\neq0$ y se puede dividir entre $m\sen\theta$:

$$u_1=u_2=u$$

**Componente $x$.** Antes, solo se mueve la masa $m$ con velocidad $v$. Después, esa masa queda quieta y los dos pedazos avanzan con velocidad $u\cos\theta$ cada uno:

$$mv=mu\cos\theta+mu\cos\theta$$

$$mv=2mu\cos\theta\quad\Rightarrow\quad u=\frac{v}{2\cos\theta}$$

**Comparación con $v/2$.** Los pedazos van hacia adelante, así que $0<\theta<90^\circ$ y $0<\cos\theta<1$. Dividir entre un número menor que 1 agranda el resultado:

$$u=\frac v2\cdot\frac1{\cos\theta}>\frac v2$$

Las dos rapideces son iguales entre sí y mayores que $v/2$.

**Comprobación.** Si $\theta\to0$, los dos pedazos van juntos sobre el eje y $u\to v/2$. Es una masa $2m$ que lleva todo el momento $mv$.

**Error común.** Repartir el módulo $mv$ en dos mitades da $u=v/2$. Eso olvida que parte del movimiento de cada pedazo va en $y$, se cancela con la del otro y no aporta al momento total. Tampoco se puede afirmar que $u=v$: solo ocurre si $\cos\theta=\frac12$, es decir, $\theta=60^\circ$.
