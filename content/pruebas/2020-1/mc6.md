---
title: Curva peraltada sin rozamiento
topics: [newton]
paper: false
---
# pt
Um carro está fazendo uma curva em uma estrada inclinada com relação à horizontal como indicado na figura, que mostra o plano transversal ao movimento do carro. A trajetória descrita pelo carro é uma circunferência de raio $R$.

![Um carro visto de trás, apoiado em uma rampa que sobe para a direita e forma um ângulo θ com a horizontal.](autopista.svg)

No caso em que o atrito pode ser desprezado, o módulo da velocidade com a qual o carro está fazendo a curva em função do raio de curvatura desta curva $R$, da aceleração da gravidade $g$ e do ângulo de inclinação da estrada $\theta$ é de:

- [x] $\sqrt{gR\tan\theta}$
- [ ] $\sqrt{gR\sen\theta}$
- [ ] $\sqrt{gR\cos\theta}$
- [ ] $\sqrt{gR/\tan\theta}$
- [ ] $\sqrt{2gR\tan\theta}$

# es
Un auto toma una curva en una pista inclinada respecto de la horizontal, como indica la figura, que muestra el plano transversal al movimiento del auto. La trayectoria del auto es una circunferencia de radio $R$.

![Un auto visto desde atrás, apoyado en una rampa que sube hacia la derecha y forma un ángulo θ con la horizontal.](autopista.svg)

Si se puede despreciar el rozamiento, el módulo de la velocidad con la que el auto toma la curva, en función del radio de curvatura $R$, de la aceleración de la gravedad $g$ y del ángulo de inclinación de la pista $\theta$, es:

# pistas
1. Sin rozamiento solo actúan el peso y la normal, que es perpendicular a la pista.
2. La circunferencia es horizontal, así que la aceleración también lo es. Descompón la normal en vertical y horizontal, no a lo largo de la rampa.
3. Divide la ecuación horizontal entre la vertical para eliminar la normal y la masa.

# errores

1. Toma la normal igual al peso. La vertical exige $N\cos\theta=mg$, así que $N$ es mayor, y al dividir queda la tangente.
2. En una pista plana daría $\sqrt{gR}$. Sin rozamiento ni inclinación no hay fuerza hacia el centro, y la velocidad debe ser cero.
3. Es la tangente invertida. En una pista casi plana la velocidad sería enorme, y debe tender a cero.
4. Sobra el $2$. La fuerza hacia el centro es $\frac{mv^2}R$, sin el $\frac12$ de la energía cinética.

# solución
**Paso 1: las fuerzas.** Sin rozamiento, sobre el auto de masa $m$ actúan solo dos fuerzas: el peso $mg$, vertical hacia abajo, y la normal $N$, perpendicular a la pista. Como la pista forma un ángulo $\theta$ con la horizontal, la normal forma el mismo ángulo $\theta$ con la vertical.

**Paso 2: la aceleración.** El auto recorre una circunferencia **horizontal** de radio $R$. Su aceleración es centrípeta, horizontal, y vale $v^2/R$ hacia el centro. En la vertical no hay aceleración.

**Paso 3: la segunda ley en cada dirección.** Separamos la normal en sus componentes. La vertical equilibra al peso:

$$N\cos\theta=mg$$

La horizontal es la fuerza centrípeta:

$$N\sen\theta=\frac{mv^2}{R}$$

**Paso 4: despejar $v$.** Dividimos la segunda ecuación entre la primera. Se cancelan $N$ y $m$:

$$\frac{N\sen\theta}{N\cos\theta}=\frac{mv^2/R}{mg}\quad\Rightarrow\quad\tan\theta=\frac{v^2}{gR}$$

$$v=\sqrt{gR\tan\theta}$$

**Comprobación.** Con la pista horizontal, $\theta=0$ y $v=0$: sin rozamiento nada empuja al auto hacia el centro y no puede tomar la curva. Con $R=100\ \mathrm m$ y $\theta=20^\circ$ sale $v\approx19\ \mathrm{m/s}$, unos $68\ \mathrm{km/h}$, un valor normal en una carretera.

**Error común.** Escribir $N=mg\cos\theta$, como en un bloque que resbala por una rampa. Esa igualdad supone que no hay aceleración perpendicular a la rampa, y aquí la aceleración es horizontal y tiene una parte perpendicular a ella. Por eso la normal, $mg/\cos\theta$, es mayor que el peso.
