---
title: Bloque pequeño sobre una máquina de Atwood
topics: [newton]
paper: true
---
# pt
Dois blocos de massa $M$ estão unidos por um fio inextensível de massa desprezível que passa por uma polia, também de massa desprezível, com um eixo fixo. Há atrito entre a polia e o fio de forma que a polia rode sem que o fio deslize por ela, mas não há atrito entre a polia e o seu eixo. Inicialmente o sistema estava em repouso. Um terceiro bloco de massa $m$ é então colocado suavemente sobre um dos blocos, como mostra a figura.

![Uma polia presa ao teto com um bloco de massa M pendurado de cada lado. O bloco pequeno de massa m está apoiado sobre o bloco da direita. A gravidade aponta para baixo.](atwood.svg)

O módulo da força exercida pelo pequeno bloco de massa $m$ no bloco sobre o qual foi colocado é:

- [x] $mg\left(\dfrac{2M}{2M+m}\right)$
- [ ] $(M+m)g$
- [ ] $mg$
- [ ] $(2M+m)g$
- [ ] $mg\left(\dfrac{M}{M+m}\right)$

# es
Dos bloques de masa $M$ están unidos por un hilo inextensible de masa despreciable que pasa por una polea, también de masa despreciable, con un eje fijo. Hay fricción entre la polea y el hilo, de modo que la polea gira sin que el hilo resbale, pero no hay fricción entre la polea y su eje. Al inicio el sistema está en reposo. Entonces se coloca con suavidad un tercer bloque de masa $m$ sobre uno de los bloques, como muestra la figura.

![Una polea sujeta al techo con un bloque de masa M colgado de cada lado. El bloque pequeño de masa m está apoyado sobre el bloque de la derecha. La gravedad apunta hacia abajo.](atwood.svg)

El módulo de la fuerza que ejerce el bloque pequeño de masa $m$ sobre el bloque en que se colocó es:

# pistas
1. Primero halla la aceleración de todo el sistema. ¿Qué peso queda sin equilibrar?
2. Después aísla el bloque pequeño. Sobre él actúan solo su peso y la normal, y baja con esa aceleración.
3. La fuerza que pide el problema es la reacción de esa normal.

# errores

1. Es el peso de los dos bloques de ese lado. El bloque pequeño solo aprieta con parte de su propio peso.
2. Solo vale si el bloque pequeño no acelera. Aquí baja con aceleración $a$, y aprieta con $m(g-a)$.
3. Es el peso de los tres bloques. La fuerza de contacto no puede pasar de $mg$, porque el bloque pequeño acelera hacia abajo.
4. Olvida la inercia del bloque del otro lado y toma $a=\frac{mg}{M+m}$. Se mueven los tres: $a=\frac{mg}{2M+m}$.

# solución
**La aceleración del conjunto.** El hilo es inextensible, así que todo se mueve con el mismo módulo de aceleración $a$. El lado con el bloque pequeño baja. La polea no tiene masa y gira sin fricción en su eje, por lo que la tensión $T$ es igual a los dos lados.

El lado que sube tiene masa $M$, y el que baja, $M+m$:

$$T-Mg=Ma$$

$$(M+m)g-T=(M+m)a$$

Al sumar las dos ecuaciones se cancela $T$:

$$mg=(2M+m)a\quad\Rightarrow\quad a=\frac{mg}{2M+m}$$

**El bloque pequeño.** Sobre él actúan su peso, hacia abajo, y la normal $N$ del bloque de abajo, hacia arriba. Baja con aceleración $a$:

$$mg-N=ma$$

$$N=m(g-a)=mg\left(1-\frac m{2M+m}\right)$$

Se escribe el 1 con el mismo denominador:

$$N=mg\,\frac{2M+m-m}{2M+m}=mg\left(\frac{2M}{2M+m}\right)$$

**La fuerza que se pide.** Es la que el bloque pequeño ejerce sobre el de abajo. Por la tercera ley de Newton tiene el mismo módulo $N$, en sentido contrario.

**Comprobación.** Si $M\gg m$, casi no hay aceleración y $N\to mg$. Si $M\to0$, el bloque pequeño cae libremente y $N\to0$.

**Error común.** Responder $mg$. Eso solo vale si el bloque pequeño no acelera.
