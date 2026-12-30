---
title: Peso en la superficie y a tres radios del centro
topics: [gravitacion]
paper: false
---
# pt
A magnitude da força gravitacional da Terra sobre uma partícula pontual é $F(r)$, em que $r$ é a distância do centro da Terra até a partícula. Assuma que a Terra seja uma esfera de raio $R$ com uma distribuição uniforme de massa. Qual é o valor de $F(r=R)/F(r=3R)$?

- [x] $9$
- [ ] $1$
- [ ] $3$
- [ ] $27$
- [ ] $81$

# es
La magnitud de la fuerza gravitatoria de la Tierra sobre una partícula puntual es $F(r)$, donde $r$ es la distancia del centro de la Tierra a la partícula. Supón que la Tierra es una esfera de radio $R$ con una distribución uniforme de masa. ¿Cuál es el valor de $F(r=R)/F(r=3R)$?

# pistas
1. Los dos puntos están sobre la superficie o fuera de ella. Allí la Tierra atrae como si toda su masa estuviera en el centro.
2. ¿Cómo cambia la fuerza de gravitación entre dos masas cuando cambia la distancia entre ellas?

# errores

1. Sería así si la fuerza no cambiara con la distancia. Al triplicar $r$, la gravedad disminuye.
2. Olvida el cuadrado y usa $F\propto1/r$. La fuerza va con $1/r^2$.
3. Usa $F\propto1/r^3$. La fuerza va con $1/r^2$, y $3^2=9$.
4. Usa $F\propto1/r^4$, como si elevara al cuadrado dos veces. La fuerza va con $1/r^2$.

# solución
Llamamos $M$ a la masa de la Tierra, $m$ a la de la partícula y $G$ a la constante de gravitación. Según el teorema de las cáscaras de Newton, una esfera uniforme atrae a una partícula que está fuera de ella, o sobre su superficie, como si toda su masa estuviera en el centro. Los dos puntos de la pregunta, $r=R$ y $r=3R$, cumplen $r\ge R$, así que en ambos vale

$$F(r)=\frac{GMm}{r^2}$$

**En la superficie.** Con $r=R$,

$$F(R)=\frac{GMm}{R^2}$$

**En el punto lejano.** Con $r=3R$ el cuadrado alcanza también al $3$:

$$F(3R)=\frac{GMm}{(3R)^2}=\frac{GMm}{9R^2}$$

**El cociente.** Dividir entre una fracción es multiplicar por su inversa, y $GMm$ y $R^2$ se cancelan:

$$\frac{F(R)}{F(3R)}=\frac{GMm}{R^2}\cdot\frac{9R^2}{GMm}=9$$

**Comprobación.** La fuerza es mayor en el punto más cercano, así que el cociente debe ser mayor que $1$.

**Error común.** Responder $3$ es olvidar el cuadrado de la distancia. Además, $r$ se mide desde el centro: $r=3R$ es una altura $2R$ sobre el suelo.
