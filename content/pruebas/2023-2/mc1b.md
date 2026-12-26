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

# solución
La gravedad da la aceleración centrípeta:

$$\frac{GMm}{r^2}=\frac{mv^2}{r}\quad\Rightarrow\quad v^2=\frac{GM}{r}$$

La energía cinética es

$$K=\frac12mv^2=\frac12\frac{GMm}{r}$$

y el momento angular es

$$L=mvr=m\sqrt{GMr}=\sqrt{GMm^2r}$$

**Comprobación.** Las dos magnitudes se relacionan por $K=\dfrac{L^2}{2mr^2}$. Con $L^2=GMm^2r$ queda $\dfrac{GMm}{2r}$, el mismo valor.

**Atajo.** $GMm/r$ es una energía, pero $GMm/r^2$ es una fuerza. Eso y el signo positivo de $K$ ya descartan casi todas las opciones.
