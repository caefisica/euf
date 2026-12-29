---
title: Momento angular y energía cinética de un satélite
topics: [gravitacion]
paper: true
---
# pt
Um satélite de massa $m$ se move em uma órbita circular de raio $r$, medido em relação ao centro da Terra. Dado um eixo que é perpendicular ao plano do movimento e passa pela origem (centro da Terra), qual é o módulo do momento angular do satélite em relação ao eixo e a sua energia cinética em termos da constante gravitacional $G$, da massa da Terra $M$, da massa do satélite $m$ e do raio da órbita $r$? Considere o atrito com a atmosfera como sendo desprezível.

- [x] $L=\sqrt{GMm^2r}$; $K=\dfrac12\dfrac{GMm}{r}$
- [ ] $L=\sqrt{GMm^2r}$; $K=-\dfrac{GMm}{r}$
- [ ] $L=\sqrt{GM^2mr}$; $K=\dfrac{GMm}{r}$
- [ ] $L=\sqrt{GM^2mr}$; $K=-\dfrac12\dfrac{GMm}{r^2}$
- [ ] $L=\sqrt{GMmr}$; $K=\dfrac{GMm}{r^2}$

# es
Un satélite de masa $m$ se mueve en una órbita circular de radio $r$, medido desde el centro de la Tierra. Considera un eje perpendicular al plano del movimiento que pasa por el origen (el centro de la Tierra). ¿Cuáles son el módulo del momento angular del satélite respecto de ese eje y su energía cinética, en términos de la constante gravitacional $G$, la masa de la Tierra $M$, la masa del satélite $m$ y el radio de la órbita $r$? Desprecia el roce con la atmósfera.

# pistas
1. En una órbita circular, la gravedad es la fuerza centrípeta. De ahí sale $v^2$.
2. Una energía cinética no puede ser negativa.
3. Con $v$ conocida, $L=mvr$. Mete $m$ y $r$ dentro de la raíz.

# errores

1. Da la energía potencial en lugar de la cinética. Una energía cinética nunca es negativa.
2. Intercambia las masas en $L$: con el doble de $m$, el momento angular tiene que ser el doble. Además, a $K$ le falta el $\frac12$.
3. Intercambia las masas en $L$. Además, da una energía cinética negativa y con unidades de fuerza.
4. A $L$ le falta un factor $\sqrt m$, y no tiene unidades de momento angular. Además, $GMm/r^2$ es una fuerza, no una energía.

# solución
La condición de órbita circular fija la velocidad $v$. Con ella se calculan $K$ y $L$.

**Velocidad.** La única fuerza es la gravedad, $GMm/r^2$, hacia el centro. En un movimiento circular la aceleración hacia el centro es $v^2/r$. Por la segunda ley de Newton,

$$\frac{GMm}{r^2}=\frac{mv^2}{r}$$

Se multiplica por $r/m$:

$$v^2=\frac{GM}{r}$$

**Energía cinética.**

$$K=\frac12mv^2=\frac12\frac{GMm}{r}$$

**Momento angular.** En una órbita circular la velocidad es perpendicular al radio, así que $L=|\vec r\times m\vec v|=mvr$:

$$L=mr\sqrt{\frac{GM}{r}}=m\sqrt{GMr}$$

Al meter $m$ en la raíz entra como $m^2$:

$$L=\sqrt{GMm^2r}$$

**Comprobación.** Las dos magnitudes se relacionan por $K=\dfrac{L^2}{2mr^2}$. Con $L^2=GMm^2r$ queda $\dfrac{GMm}{2r}$, el mismo valor.

**Atajo.** $GMm/r$ es una energía, pero $GMm/r^2$ es una fuerza. Eso y el signo positivo de $K$ ya descartan casi todas las opciones.
