---
title: Dos cargas colgadas del mismo punto
topics: [electrostatica]
paper: true
---
# pt
Duas partículas de massas iguais a $m$ e cargas iguais a $q$ são suspensas por fios de comprimento $l$ a partir de um mesmo ponto, permanecendo em equilíbrio de tal forma que os fios formem um ângulo $\theta$. Considere a situação em que $\theta$ é muito pequeno.

Qual é a distância $d$ entre as cargas?

- [x] $d\approx\left[\dfrac{q^2l}{2\pi\epsilon_0mg}\right]^{\frac13}$
- [ ] $d\approx\left[\dfrac{q^2l}{4\pi\epsilon_0mg}\right]^{\frac13}$
- [ ] $d\approx\left[\dfrac{q^2l}{4\pi\epsilon_0mg}\right]^{\frac12}$
- [ ] $d\approx\left[\dfrac{q^2l}{2\pi\epsilon_0mg}\right]^{\frac12}$
- [ ] $d\approx\dfrac{q^2l}{4\pi\epsilon_0mg}$

# es
Dos partículas de masas iguales a $m$ y cargas iguales a $q$ cuelgan de un mismo punto con hilos de longitud $l$. Quedan en equilibrio de modo que los hilos forman un ángulo $\theta$. Considera la situación en que $\theta$ es muy pequeño.

¿Cuál es la distancia $d$ entre las cargas?

# pistas
1. Sobre cada carga actúan tres fuerzas: el peso, la tensión del hilo y la repulsión eléctrica. Las dos primeras no dependen de la otra carga.
2. Divide la ecuación horizontal entre la vertical para eliminar la tensión. Queda la tangente del ángulo que cada hilo forma con la vertical.
3. Cada carga se aparta $d/2$ de la vertical. Para un ángulo pequeño, la tangente vale casi lo mismo que el seno, $(d/2)/l$.

# errores

1. Usa $\frac dl$ como seno del ángulo. Cada hilo se separa solo $\frac d2$ de la vertical, así que es $\frac d{2l}$.
2. No tiene unidades de longitud. El corchete es una longitud al cubo, porque la fuerza eléctrica también lleva $d^2$, y hace falta la raíz cúbica.
3. El corchete es correcto, pero es una longitud al cubo. Con la raíz cuadrada no quedan unidades de longitud.
4. Es una longitud al cubo, no una longitud. Olvida que la fuerza eléctrica depende de $d$.

# solución
**Las fuerzas.** Sobre cada carga actúan su peso $mg$, la tensión $T$ del hilo y la repulsión eléctrica $F$ de la otra carga. Sea $\alpha=\theta/2$ el ángulo de cada hilo con la vertical. En equilibrio,

$$T\sen\alpha=F=\frac{q^2}{4\pi\epsilon_0d^2},\qquad T\cos\alpha=mg$$

Se divide la primera entre la segunda, y se elimina $T$:

$$\tan\alpha=\frac{q^2}{4\pi\epsilon_0mg\,d^2}$$

**La geometría.** Los dos hilos y la recta entre las cargas forman un triángulo isósceles. La mitad de $d$ es el cateto opuesto a $\alpha$:

$$\sen\alpha=\frac{d/2}l=\frac d{2l}$$

**El ángulo pequeño.** Para $\alpha$ pequeño, $\cos\alpha\approx1$ y $\tan\alpha\approx\sen\alpha$. Se igualan las dos expresiones:

$$\frac d{2l}\approx\frac{q^2}{4\pi\epsilon_0mg\,d^2}$$

Se multiplica por $2l\,d^2$:

$$d^3\approx\frac{q^2l}{2\pi\epsilon_0mg}\quad\Rightarrow\quad d\approx\left[\frac{q^2l}{2\pi\epsilon_0mg}\right]^{\frac13}$$

**Comprobación.** $\dfrac{q^2}{\epsilon_0d^2}$ es una fuerza, así que $\dfrac{q^2}{\epsilon_0mg}$ es una longitud al cuadrado. Multiplicada por $l$ es una longitud al cubo, y solo la raíz cúbica da una distancia.

**Error común.** Usar $d/l$ en lugar de $(d/2)/l$ para el seno. Cambia el $2\pi$ por $4\pi$, que también es una opción.
