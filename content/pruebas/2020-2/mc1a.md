---
title: Tres masas iguales en dos poleas
topics: [newton]
paper: false
---
# pt
Um sistema de polias e três massas está disposto conforme a figura abaixo. Considere que $M_1=M_2=M_3=1{,}0$ kg e a aceleração da gravidade é $g=10\ \mathrm{m/s^2}$.

![Duas polias fixas no teto. Um fio passa pela polia da esquerda e liga M1, do lado de fora, a M3, no centro. Outro fio passa pela polia da direita e liga M2, do lado de fora, a M3. Todos os trechos dos fios são verticais.](poleas.svg)

Determine o módulo da aceleração da massa $M_3$, considerando que os fios são inextensíveis, que as polias e os fios não têm massa e que não há perdas dissipativas no mecanismo.

- [x] $3{,}3\ \mathrm{m/s^2}$
- [ ] $10\ \mathrm{m/s^2}$
- [ ] $0{,}0\ \mathrm{m/s^2}$
- [ ] $6{,}7\ \mathrm{m/s^2}$
- [ ] $2{,}5\ \mathrm{m/s^2}$

# es
Un sistema de poleas y tres masas está dispuesto como en la figura. Considera que $M_1=M_2=M_3=1{,}0$ kg y que la aceleración de la gravedad es $g=10\ \mathrm{m/s^2}$.

![Dos poleas fijas al techo. Un hilo pasa por la polea izquierda y une M1, del lado de fuera, con M3, en el centro. Otro hilo pasa por la polea derecha y une M2, del lado de fuera, con M3. Todos los tramos de los hilos son verticales.](poleas.svg)

Determina el módulo de la aceleración de la masa $M_3$. Considera que los hilos son inextensibles, que las poleas y los hilos no tienen masa y que no hay pérdidas por disipación en el mecanismo.

# pistas
1. Los hilos son inextensibles y verticales: si $M_3$ sube con aceleración $a$, las otras dos masas bajan con la misma $a$.
2. Por simetría, las dos tensiones son iguales. Escribe la segunda ley para $M_3$ y para una de las masas laterales.

# errores

1. Toma $T=Mg$ en cada hilo, como si $M_1$ y $M_2$ estuvieran en equilibrio. Las dos bajan acelerando, y la tensión es menor.
2. Las masas no se equilibran. De los dos lados tiran $M_1$ y $M_2$, con $2Mg$ en total, y $M_3$ solo pesa $Mg$.
3. Es la cifra de la tensión: $T=M(g-a)=6{,}7\un N$. La aceleración es $\frac g3$.
4. Es $\frac g4$, como si se movieran cuatro masas. La fuerza que sobra, $Mg$, acelera solo tres.

# solución
**La relación entre los movimientos.** Los hilos son inextensibles y las poleas están fijas. Si $M_3$ sube una distancia $x$, cada masa lateral baja la misma distancia $x$. Las tres aceleraciones tienen el mismo módulo $a$. Se toma $a$ positiva cuando $M_3$ sube.

**Las tensiones.** Las poleas y los hilos no tienen masa y no hay fricción, así que la tensión es la misma en todo un hilo. Las masas laterales son iguales y se mueven igual, por lo que los dos hilos tienen la misma tensión $T$.

**Segunda ley para cada masa.** Sea $M$ el valor común de las masas. Sobre una masa lateral, que baja, actúan el peso y un hilo:

$$Mg-T=Ma$$

Sobre $M_3$, que sube, actúan los dos hilos y su peso:

$$2T-Mg=Ma$$

**La aceleración.** De la primera ecuación, $T=M(g-a)$. Se pone en la segunda:

$$2M(g-a)-Mg=Ma$$

$$2g-2a-g=a\quad\Rightarrow\quad g=3a$$

$$a=\frac g3=\frac{10}3\un{m/s^2}\approx3{,}3\un{m/s^2}$$

**Comprobación.** Visto como un solo sistema, las masas laterales empujan con $2Mg$ y la central se opone con $Mg$. La fuerza neta $Mg$ mueve una masa $3M$, y $a=g/3$. La tensión es $T=\frac23Mg$: menor que el peso de la masa lateral, que por eso baja.

**Error común.** Tomar $T=Mg$, como si las masas laterales estuvieran en equilibrio. Eso da $a=g=10\un{m/s^2}$.
