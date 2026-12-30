---
title: Dos cajas apiladas que aceleran juntas
topics: [newton]
paper: false
---
# pt
Uma caixa de massa $m$ é colocada sobre uma caixa maior de massa $2m$ como mostrado na figura abaixo. Quando uma força de módulo $F$ é aplicada na caixa de massa $2m$, ambas as caixas se movem para a direita com a mesma aceleração.

Supondo que o coeficiente de atrito estático entre as caixas seja $\mu$ e que não haja atrito entre a caixa maior e o chão, qual é o módulo da força atuando na massa menor?

![Uma caixa m sobre uma caixa maior 2m, que está no chão. Uma força F horizontal puxa a caixa maior para a direita.](cajas.svg)

- [x] $F/3$
- [ ] $F-3mg\mu$
- [ ] $F/3-mg\mu$
- [ ] $mg\mu$
- [ ] $\left(F-mg\mu\right)/3$

# es
Una caja de masa $m$ está sobre una caja más grande de masa $2m$, como muestra la figura. Cuando se aplica una fuerza de módulo $F$ a la caja de masa $2m$, las dos cajas se mueven hacia la derecha con la misma aceleración.

Si el coeficiente de rozamiento estático entre las cajas es $\mu$ y no hay rozamiento entre la caja grande y el piso, ¿cuál es el módulo de la fuerza que actúa sobre la masa menor?

![Una caja m sobre una caja más grande 2m, que está en el piso. Una fuerza F horizontal jala la caja grande hacia la derecha.](cajas.svg)

# pistas
1. Las dos cajas se mueven juntas. Trátalas primero como un solo cuerpo para hallar la aceleración.
2. Ahora mira solo la caja de arriba. ¿Qué fuerza horizontal la acelera?
3. El rozamiento estático toma el valor que haga falta, hasta un máximo. No siempre vale ese máximo.

# errores

1. Resta a $F$ un rozamiento con el piso, y el enunciado dice que no lo hay. Además, $F$ actúa sobre la caja grande, no sobre la menor.
2. Resta el rozamiento, pero es la única fuerza horizontal sobre la caja menor. Es él quien le da la aceleración $\frac F{3m}$.
3. Es el valor máximo del rozamiento estático. Solo se alcanza cuando la caja está a punto de resbalar.
4. Resta el rozamiento entre las cajas de la fuerza total. Es una fuerza interna, y no cambia la aceleración del conjunto, $\frac F{3m}$.

# solución
**Paso 1: la aceleración del conjunto.** Las dos cajas se mueven juntas, con la misma aceleración $a$. Las tratamos como un solo cuerpo de masa $m+2m=3m$. El rozamiento entre ellas es una fuerza interna y no cuenta. Con el piso no hay rozamiento, así que la única fuerza horizontal externa es $F$:

$$F=3m\,a\quad\Rightarrow\quad a=\frac{F}{3m}$$

**Paso 2: la caja de arriba.** Ahora miramos solo la caja de masa $m$. En la vertical, el peso $mg$ y la normal se equilibran. En la horizontal solo la toca la caja grande, que la arrastra con el rozamiento estático $f$. Esa fuerza es la que le da la aceleración $a$:

$$f=ma=m\cdot\frac{F}{3m}=\frac F3$$

La fuerza resultante sobre la caja menor es $F/3$, hacia la derecha.

**Comprobación.** Miramos la caja grande. Recibe $F$ hacia la derecha y, por acción y reacción, $f=F/3$ hacia la izquierda. La resultante es

$$F-\frac F3=\frac{2F}{3}=(2m)\,\frac{F}{3m}$$

que es su masa por la misma aceleración $a$.

**Error común.** Responder $\mu mg$. Ese es el valor **máximo** del rozamiento estático, y solo se alcanza cuando la caja está a punto de resbalar. El rozamiento estático toma el valor que haga falta. Que las cajas se muevan juntas solo dice que $F/3\le\mu mg$.
