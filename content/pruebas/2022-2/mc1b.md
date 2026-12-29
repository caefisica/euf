---
title: Palanca en L que equilibra un pistón
topics: [cuerpo-rigido, newton]
paper: false
---
# pt
A figura abaixo mostra um pistão que se movimenta dentro de um cilindro, sem folga nas paredes e sem atrito com elas. O pistão consiste de um disco de raio $r$. O pistão conecta-se no ponto $C$ à peça rígida $ABC$ (peça hachurada em forma de L). O ponto $B$ é fixo, mas possui uma rótula através da qual a peça pode girar no plano da figura. No cilindro aplica-se ar comprimido a uma pressão $P=p_0+p$, onde $p_0$ é a pressão atmosférica, de forma que a pressão resultante sobre o pistão seja $p$. Sobre o ponto $A$ é aplicada uma força $\mathbf F$, que faz um ângulo $\alpha$ com a vertical, como indicado na figura. Dados os comprimentos $\overline{AB}=y$ e $\overline{BC}=x$, o módulo de $\mathbf F$ para que a peça $ABC$ esteja em equilíbrio mecânico é:

![O ar comprimido, à esquerda, empurra o pistão para a direita. Uma haste horizontal liga o centro do pistão ao ponto C, a ponta de baixo da peça em L. O trecho CB é vertical, com a rótula fixa B em cima, e o trecho BA é horizontal, com A à direita. Em A, a força F aponta para baixo e para a esquerda e faz um ângulo α com a vertical.](mc1a-piston.svg)

- [x] $\dfrac{p\pi r^2x}{y\cos\alpha}$
- [ ] $\dfrac{p\pi r^2y}{4x\cos\alpha}$
- [ ] $\dfrac{p\pi r^2}{4\cos\alpha}$
- [ ] $\dfrac{p\pi r^2x^2}{y^2\cos\alpha}$
- [ ] $\dfrac{p\pi r^2y^2}{3x^2\cos\alpha}$

# es
La figura muestra un pistón que se mueve dentro de un cilindro, ajustado a sus paredes y sin fricción con ellas. El pistón es un disco de radio $r$. Está conectado en el punto $C$ a la pieza rígida $ABC$ (la pieza sombreada en forma de L). El punto $B$ es fijo, pero tiene una articulación que permite a la pieza girar en el plano de la figura. En el cilindro se inyecta aire comprimido a una presión $P=p_0+p$, donde $p_0$ es la presión atmosférica, de modo que la presión resultante sobre el pistón es $p$. En el punto $A$ se aplica una fuerza $\mathbf F$ que forma un ángulo $\alpha$ con la vertical, como indica la figura. Si las longitudes son $\overline{AB}=y$ y $\overline{BC}=x$, el módulo de $\mathbf F$ para que la pieza $ABC$ esté en equilibrio mecánico es:

![El aire comprimido, a la izquierda, empuja el pistón hacia la derecha. Una barra horizontal une el centro del pistón con el punto C, la punta de abajo de la pieza en L. El tramo CB es vertical, con la articulación fija B arriba, y el tramo BA es horizontal, con A a la derecha. En A, la fuerza F apunta hacia abajo y hacia la izquierda y forma un ángulo α con la vertical.](mc1a-piston.svg)

# pistas
1. La pieza solo puede girar alrededor de $B$. ¿Qué torques respecto de $B$ deben cancelarse?
2. La fuerza del pistón es la presión resultante por el área del disco. Actúa en $C$, perpendicular a $\overline{BC}$.
3. De $\mathbf F$ solo cuenta la componente perpendicular a $\overline{AB}$, que aquí es la vertical.

# errores

1. Invierte los brazos de palanca: $x$ es el del pistón e $y$ el de $\mathbf F$. Además, el $4$ sale de tomar $r$ como diámetro del pistón.
2. Iguala las fuerzas en vez de sus torques, así que no aparecen los brazos $x$ e $y$. El $4$ sale de tomar $r$ como diámetro.
3. Eleva al cuadrado los brazos de palanca. En el torque, cada fuerza se multiplica por su brazo una sola vez.
4. Crece cuando se alarga $y$, el brazo de $\mathbf F$. Con un brazo más largo hace falta menos fuerza, no más.

# solución
La pieza solo puede girar alrededor de $B$. Está en equilibrio si los torques respecto de $B$ se anulan entre sí. La reacción de la articulación pasa por $B$ y no hace torque, así que quedan dos.

**Fuerza del pistón.** La presión resultante $p$ actúa sobre un disco de área $\pi r^2$. La barra horizontal lleva esa fuerza hasta $C$, hacia la derecha:

$$F_p=p\,\pi r^2$$

**Torque en $C$.** El torque es la fuerza por la distancia de $B$ a su línea de acción. El tramo $\overline{BC}$ es vertical y la fuerza es horizontal, así que esa distancia es todo el largo $x$:

$$\tau_C=p\,\pi r^2\,x$$

$C$ está debajo de $B$ y se empuja hacia la derecha: el giro es antihorario.

**Torque en $A$.** Se descompone $\mathbf F$, que forma un ángulo $\alpha$ con la vertical:

- la componente horizontal, $F\sen\alpha$, va a lo largo de $\overline{AB}$. Su línea pasa por $B$ y no hace torque;
- la componente vertical, $F\cos\alpha$, es perpendicular a $\overline{AB}$, con brazo $y$.

$$\tau_A=F\cos\alpha\;y$$

$A$ está a la derecha de $B$ y se empuja hacia abajo: el giro es horario.

**Equilibrio.** Los dos torques son opuestos y deben tener el mismo valor:

$$F\cos\alpha\;y=p\,\pi r^2\,x$$

Se divide entre $y\cos\alpha$:

$$F=\frac{p\pi r^2x}{y\cos\alpha}$$

**Comprobación.** Es una palanca: un brazo $\overline{AB}=y$ más largo pide menos fuerza. Si $\alpha\to90^\circ$, $\mathbf F$ apunta hacia $B$, no hace torque y haría falta una fuerza infinita.
