---
title: Momento angular y energía total de un satélite
topics: [gravitacion]
paper: true
---
# pt
Um satélite de massa $m$ se move em uma órbita circular de raio $r$, medido em relação ao centro da Terra. Dado um eixo que é perpendicular ao plano do movimento e passa pela origem (centro da Terra), qual é o módulo do momento angular do satélite em relação ao eixo e a energia total do sistema em termos da constante gravitacional $G$, da massa da Terra $M$, da massa do satélite $m$ e do raio da órbita $r$? Considere o atrito com a atmosfera como sendo desprezível e adote o zero de energia potencial gravitacional como sendo no infinito.

- [x] $L=\sqrt{GMm^2r}$; $E=-\dfrac12\dfrac{GMm}{r}$
- [ ] $L=\sqrt{GMm^2r}$; $E=-\dfrac{GMm}{r}$
- [ ] $L=\sqrt{GM^2mr}$; $E=\dfrac{GMm}{r}$
- [ ] $L=\sqrt{GM^2mr}$; $E=-\dfrac12\dfrac{GMm}{r^2}$
- [ ] $L=\sqrt{GMmr}$; $E=-\dfrac{GMm}{r^2}$

# es
Un satélite de masa $m$ se mueve en una órbita circular de radio $r$, medido desde el centro de la Tierra. Considera un eje perpendicular al plano del movimiento que pasa por el origen (el centro de la Tierra). ¿Cuáles son el módulo del momento angular del satélite respecto de ese eje y la energía total del sistema, en términos de la constante gravitacional $G$, la masa de la Tierra $M$, la masa del satélite $m$ y el radio de la órbita $r$? Desprecia el roce con la atmósfera y toma el cero de la energía potencial gravitatoria en el infinito.

# pistas
1. En una órbita circular, la gravedad es la fuerza centrípeta. De ahí sale la velocidad.
2. Con $v$ conocida, $L=mvr$. Mete $m$ y $r$ dentro de la raíz.
3. La energía total es $\frac12mv^2-\dfrac{GMm}{r}$. Escribe el primer término en función de $r$.

# errores

1. Da solo la energía potencial, $-GMm/r$. Falta sumar la cinética, que es la mitad de ese valor con signo positivo.
2. Intercambia las masas en $L$: con el doble de $m$, el momento angular tiene que ser el doble. Además, una energía positiva es la de un satélite que escapa.
3. Intercambia las masas en $L$. Además, $GMm/r^2$ es una fuerza, no una energía.
4. A $L$ le falta un factor $\sqrt m$, y no tiene unidades de momento angular. Además, $GMm/r^2$ es una fuerza, no una energía.

# solución
La condición de órbita circular fija la velocidad $v$. Con ella se calculan $L$ y $E$.

**Velocidad.** La única fuerza es la gravedad, $GMm/r^2$, hacia el centro. En un movimiento circular la aceleración hacia el centro es $v^2/r$. Por la segunda ley de Newton,

$$\frac{GMm}{r^2}=\frac{mv^2}{r}$$

Se multiplica por $r/m$:

$$v^2=\frac{GM}{r}$$

**Momento angular.** En una órbita circular la velocidad es perpendicular al radio, así que $L=|\vec r\times m\vec v|=mvr$:

$$L=mr\sqrt{\frac{GM}{r}}=m\sqrt{GMr}$$

Al meter $m$ en la raíz entra como $m^2$:

$$L=\sqrt{GMm^2r}$$

**Energía.** Con el cero en el infinito, la energía potencial es $-GMm/r$. La Tierra es mucho más pesada y se toma quieta, así que la energía cinética es solo la del satélite:

$$K=\frac12mv^2=\frac{GMm}{2r}$$

$$E=\frac{GMm}{2r}-\frac{GMm}{r}=-\frac12\frac{GMm}{r}$$

**Comprobación.** La energía es negativa, como debe ser en una órbita ligada. Además, $E=-K$, que es lo que da el teorema del virial para una fuerza $1/r^2$.

**Error común.** Quedarse solo con la energía potencial, $-GMm/r$, y olvidar que el satélite también tiene energía cinética.
