---
title: Dos masas en planos inclinados con polea real
topics: [cuerpo-rigido, newton]
paper: true
---
# pt
Um sistema é formado por duas massas conectadas por intermédio de um fio inextensível de massa desprezível que passa por uma roldana que gira sem atrito no seu eixo, conforme mostrado na figura abaixo. O fio não desliza na roldana.

![Dois planos inclinados formam uma cunha, com ângulo α à esquerda e β à direita. Uma roldana de momento de inércia I e raio R está no topo. Um fio liga uma massa m no plano esquerdo, com tração T1, a outra massa m no plano direito, com tração T2.](mc5a-planos.svg)

A roldana na figura tem momento de inércia $I$ e raio $R$. Suponha que não haja atrito entre os planos inclinados e as massas e que $\beta>\alpha$. Sabe-se que a aceleração das massas tem módulo $a$. As trações $T_1$ e $T_2$ dos fios são dadas por:

- [x] $T_1=m(a+g\sen\alpha)$ e $T_2=\left(m+\frac{I}{R^2}\right)a+mg\sen\alpha$
- [ ] $T_1=m(a+g\sen\alpha)$ e $T_2=\left(m+2\frac{I}{R^2}\right)a$
- [ ] $T_1=m(a+g\sen\alpha)$ e $T_2=ma+mg\sen\alpha$
- [ ] $T_1=mg\sen\alpha$ e $T_2=2\left(m+\frac{I}{R^2}\right)a+mg\sen\alpha$
- [ ] $T_1=m(a+g\sen\alpha)$ e $T_2=\left(m+\frac{I}{2R^2}\right)a+mg\sen\alpha$

# es
Un sistema está formado por dos masas unidas por un hilo inextensible de masa despreciable que pasa por una polea que gira sin fricción en su eje, como muestra la figura. El hilo no desliza en la polea.

![Dos planos inclinados forman una cuña, con ángulo α a la izquierda y β a la derecha. Una polea de momento de inercia I y radio R está en la cima. Un hilo une una masa m en el plano izquierdo, con tensión T1, con otra masa m en el plano derecho, con tensión T2.](mc5a-planos.svg)

La polea de la figura tiene momento de inercia $I$ y radio $R$. Supón que no hay fricción entre los planos inclinados y las masas y que $\beta>\alpha$. Se sabe que la aceleración de las masas tiene módulo $a$. Las tensiones $T_1$ y $T_2$ de los hilos están dadas por:

- [x] $T_1=m(a+g\sen\alpha)$ y $T_2=\left(m+\frac{I}{R^2}\right)a+mg\sen\alpha$
- [ ] $T_1=m(a+g\sen\alpha)$ y $T_2=\left(m+2\frac{I}{R^2}\right)a$
- [ ] $T_1=m(a+g\sen\alpha)$ y $T_2=ma+mg\sen\alpha$
- [ ] $T_1=mg\sen\alpha$ y $T_2=2\left(m+\frac{I}{R^2}\right)a+mg\sen\alpha$
- [ ] $T_1=m(a+g\sen\alpha)$ y $T_2=\left(m+\frac{I}{2R^2}\right)a+mg\sen\alpha$

# pistas
1. Las masas son iguales y $\beta>\alpha$. ¿Hacia qué lado se mueve el sistema?
2. Escribe la segunda ley para la masa de la izquierda, a lo largo de su plano. De ahí sale $T_1$.
3. La polea tiene inercia: para que gire hace falta un torque neto, $(T_2-T_1)R=I\dfrac aR$.

# errores

1. A $T_2$ le falta el término $mg\sen\alpha$, y el de la polea está duplicado. Con $a=0$ daría $T_2=0$, aunque el hilo sostiene las masas.
2. Toma $T_1=T_2$. Con tensiones iguales el torque neto es cero y la polea no podría acelerar su giro.
3. Con $T_1=mg\sen\alpha$ la fuerza neta sobre la masa izquierda sería cero y no aceleraría. Falta el término $ma$.
4. El $\frac12$ sobra. La diferencia de tensiones cumple $(T_2-T_1)R=Ia/R$, y el $\frac12$ de un disco ya estaría dentro de $I$.

# solución
Se escribe la segunda ley para la masa de la izquierda, que da $T_1$, y la ecuación de giro de la polea, que da $T_2$.

**Hacia dónde se mueve.** Las masas son iguales. La componente del peso a lo largo de cada plano es $mg\sen\alpha$ a la izquierda y $mg\sen\beta$ a la derecha. Como $\beta>\alpha$, gana la derecha: esa masa baja y la de la izquierda sube. El hilo es inextensible, así que las dos tienen aceleración de módulo $a$.

**Masa de la izquierda.** A lo largo del plano actúan la tensión $T_1$, hacia arriba, y la componente del peso, hacia abajo. La normal es perpendicular al plano y no hay fricción. La masa acelera hacia arriba:

$$T_1-mg\sen\alpha=ma$$

$$T_1=m(a+g\sen\alpha)$$

**Polea.** Los dos lados del hilo tiran en sentidos de giro opuestos, cada uno con brazo $R$. La polea gira hacia la derecha, así que el torque de $T_2$ es el mayor:

$$T_2R-T_1R=I\alpha_p$$

Aquí $\alpha_p$ es la aceleración angular de la polea. El hilo no desliza, y el borde de la polea se mueve con el hilo: $a=\alpha_pR$. Al reemplazar $\alpha_p=a/R$ y dividir entre $R$,

$$T_2-T_1=\frac{I}{R^2}\,a$$

**Tensión de la derecha.** Se suma el valor de $T_1$:

$$T_2=ma+mg\sen\alpha+\frac{I}{R^2}\,a$$

$$T_2=\left(m+\frac{I}{R^2}\right)a+mg\sen\alpha$$

**Comprobación.** La masa de la derecha cumple $mg\sen\beta-T_2=ma$. Con el $T_2$ hallado queda

$$mg(\sen\beta-\sen\alpha)=\left(2m+\frac{I}{R^2}\right)a$$

La aceleración es positiva si $\beta>\alpha$ y nula si los ángulos son iguales, como debe ser.

**Error común.** Tomar $T_1=T_2$. Con tensiones iguales el torque neto es cero y la polea no podría acelerar su giro. Solo vale si $I=0$.
