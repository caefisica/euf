---
title: Cilindro que gira en una esquina con fricción
topics: [cuerpo-rigido]
paper: true
---
# en
![A cylinder rests in the corner between a wall, on its left, and the floor. It spins counterclockwise with angular velocity ω, and g points down.](mc4a-cilindro.svg)

A uniform cylinder of radius $R$ spins around its axis of symmetry with an initial angular velocity of $\omega$ and is placed at a corner of two perpendicular walls, as shown in the figure. The kinetic friction coefficient between these walls and the cylinder is $\mu$ and the acceleration of gravity is $g$. Given that the moment of inertia of a cylinder rotating around its axis is $\frac12mR^2$, where $m$ is the mass of the cylinder, the magnitude of the angular acceleration of this cylinder is:

- [x] $\dfrac{2\mu(1+\mu)g}{(1+\mu^2)R}$
- [ ] $\dfrac{2\mu g}{R}$
- [ ] $\dfrac{2\mu(1+\mu)g}{R}$
- [ ] $\dfrac{\mu g}{R}$
- [ ] $\dfrac{4\mu g}{R}$

# es
![Un cilindro apoyado en la esquina entre una pared, a su izquierda, y el suelo. Gira en sentido antihorario con velocidad angular ω, y g apunta hacia abajo.](mc4a-cilindro.svg)

Un cilindro uniforme de radio $R$ gira alrededor de su eje de simetría con velocidad angular inicial $\omega$ y se coloca en la esquina entre dos paredes perpendiculares, como muestra la figura. El coeficiente de fricción cinética entre las paredes y el cilindro es $\mu$ y la aceleración de la gravedad es $g$. El momento de inercia de un cilindro que gira alrededor de su eje es $\frac12mR^2$, donde $m$ es su masa. El módulo de la aceleración angular del cilindro es:

# pistas
1. Dibuja las cuatro fuerzas de contacto. ¿Hacia dónde resbala cada punto de apoyo?
2. El centro no se mueve, así que las fuerzas se equilibran en horizontal y en vertical.
3. La fricción del suelo aprieta el cilindro contra la pared, y la de la pared sostiene parte del peso.

# errores
1. Solo cuenta la fricción del suelo, con normal $mg$. La pared también frena el giro.
2. Toma $mg$ como normal del suelo. La fricción de la pared empuja hacia arriba y reduce esa normal.
3. Solo cuenta la fricción del suelo y además usa $mR^2$ como momento de inercia.
4. Toma $mg$ como normal en los dos apoyos. La normal de la pared es solo $\mu$ veces la del suelo.

# solución
El centro del cilindro queda en reposo. El equilibrio de fuerzas da las normales, y con ellas hallamos el torque de la fricción.

**Sentido de las fricciones.** El cilindro gira en sentido antihorario. El punto que toca el suelo resbala hacia la derecha, así que la fricción del suelo apunta a la izquierda, hacia la pared. El punto que toca la pared resbala hacia abajo, así que la fricción de la pared apunta hacia arriba.

**Equilibrio.** Sean $N_1$ la normal del suelo y $N_2$ la de la pared:

$$N_2=\mu N_1,\quad N_1+\mu N_2=mg$$

$$N_1=\frac{mg}{1+\mu^2},\quad N_2=\frac{\mu mg}{1+\mu^2}$$

**Torque.** Las normales pasan por el eje y no hacen torque. Las dos fricciones frenan el giro con brazo $R$:

$$\tau=\mu(N_1+N_2)R=\frac{\mu(1+\mu)mgR}{1+\mu^2}$$

**Aceleración angular.**

$$\alpha=\frac{\tau}{\frac12mR^2}=\frac{2\mu(1+\mu)g}{(1+\mu^2)R}$$

**Comprobación.** Sin fricción, $\mu\to0$, el cilindro no se frena. Con $\mu$ pequeño, $\alpha\approx2\mu g/R$: la pared casi no aprieta y solo cuenta el suelo.
