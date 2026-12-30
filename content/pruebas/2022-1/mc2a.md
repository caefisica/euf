---
title: Una partícula a medio camino del centro de la Tierra
topics: [gravitacion]
paper: false
---
# pt
A magnitude da força gravitacional da Terra sobre uma partícula é $F(r)$, em que $r$ é a distância do centro da Terra até a partícula. Considere que a Terra seja uma esfera de raio $R$ com uma distribuição uniforme de massa. Assuma que perfuremos um buraco bem fino de forma que essa partícula pontual possa ser colocada a uma distância $R/2$ do centro da Terra. Qual é o valor de $F(r=R)/F(r=R/2)$?

- [x] $2$
- [ ] $4$
- [ ] $8$
- [ ] $1/2$
- [ ] $1/4$

# es
La magnitud de la fuerza gravitatoria de la Tierra sobre una partícula es $F(r)$, donde $r$ es la distancia del centro de la Tierra a la partícula. Considera que la Tierra es una esfera de radio $R$ con una distribución uniforme de masa. Supón que perforamos un agujero muy fino, de modo que esa partícula puntual pueda colocarse a una distancia $R/2$ del centro de la Tierra. ¿Cuál es el valor de $F(r=R)/F(r=R/2)$?

# pistas
1. Una cáscara esférica uniforme no ejerce fuerza sobre una partícula que está dentro de ella.
2. En el interior solo atrae la masa que está más cerca del centro que la partícula. Con densidad uniforme, esa masa es proporcional a $r^3$.

# errores

1. Toma bien la masa interior, que es la octava parte, pero la divide entre $r$ en lugar de $r^2$.
2. Es la razón entre las masas interiores, $2^3=8$. Falta dividir cada una entre $r^2$.
3. Es la razón invertida. Dentro de la Tierra la fuerza crece con $r$, así que es mayor en la superficie.
4. Usa toda la masa de la Tierra también en $r=R/2$. Dentro solo atrae la masa que está más cerca del centro que la partícula.

# solución
Llamamos $M$ a la masa de la Tierra, $m$ a la de la partícula y $G$ a la constante de gravitación. El punto $r=R/2$ está dentro de la Tierra. Allí se usa el teorema de las cáscaras de Newton, que dice dos cosas: las capas que quedan por fuera de la partícula no ejercen ninguna fuerza sobre ella, y las que quedan por dentro atraen como si su masa estuviera en el centro.

**Masa que atrae.** Solo cuenta la masa $M(r)$ encerrada en la esfera de radio $r$. Como la densidad es uniforme, es la densidad de toda la Tierra por el volumen de esa esfera:

$$M(r)=\frac{M}{\frac43\pi R^3}\cdot\frac43\pi r^3=M\,\frac{r^3}{R^3}$$

**Fuerza en el interior.** Se reemplaza en la ley de gravitación, y $r^3/r^2=r$:

$$F(r)=\frac{G\,M(r)\,m}{r^2}=\frac{Gm}{r^2}\cdot\frac{Mr^3}{R^3}=\frac{GMm}{R^3}\,r$$

Dentro de la Tierra la fuerza es proporcional a $r$.

**El cociente.** La fórmula vale hasta la superficie, $r=R$. El factor $GMm/R^3$ es el mismo arriba y abajo y se cancela:

$$\frac{F(R)}{F(R/2)}=\frac{R}{R/2}=2$$

**Comprobación.** En el centro la fórmula da $F=0$, como pide la simetría. En $r=R$ da $GMm/R^2$, igual que la fórmula de afuera.

**Error común.** Usar $F\propto1/r^2$ con toda la masa daría $1/4$. Esa ley solo vale fuera de la esfera.
