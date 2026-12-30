---
title: Fotones por un espejo semitransparente y polarizadores
topics: [formalismo]
paper: false
---
# pt
O estado de polarização de uma onda eletromagnética clássica no vácuo pode ser descrito em termos das polarizações horizontal e vertical da onda, definidas no plano perpendicular à sua direção de propagação. De maneira análoga, o estado de polarização de um fóton também pode ser descrito como uma superposição quântica dos estados $\{\ket H,\ket V\}$, correspondentes às polarizações horizontal e vertical, respectivamente. Esses estados formam uma base ortonormal do espaço de Hilbert bidimensional das polarizações.

Um laser produz fótons com polarização vertical, enviados um a um a um aparato onde um espelho semitransparente (com coeficiente de reflexão $R=1/2$) permite que a luz possa seguir por dois caminhos alternativos. Em certos pontos desses caminhos são colocados polarizadores ópticos. Polarizadores ópticos são instrumentos caracterizados por um **eixo de polarização**. O eixo define uma direção no plano perpendicular à direção de propagação da luz que atravessa o polarizador. Ao passar por um desses instrumentos, o estado quântico do fóton é projetado na direção do eixo de polarização daquele polarizador.

O caminho A tem um polarizador cujo eixo de polarização faz um ângulo de 45 graus ($\pi/4$ radianos) com a direção vertical. O caminho B tem dois polarizadores consecutivos. O primeiro é idêntico ao do caminho A. O segundo tem o eixo de polarização alinhado na direção horizontal.

Detetores ultrassensíveis, capazes de contar todos os fótons que chegam até eles, são colocados no final de cada um dos caminhos ópticos A e B descritos acima. Após enviar 1000 fótons através do aparato, qual será aproximadamente a contagem nos detetores A e B, respectivamente?

- [x] 250; 125
- [ ] 500; 0
- [ ] 500; 500
- [ ] 750; 250
- [ ] 250; 750

# es
El estado de polarización de una onda electromagnética clásica en el vacío se puede describir con las polarizaciones horizontal y vertical de la onda, definidas en el plano perpendicular a su dirección de propagación. De manera análoga, el estado de polarización de un fotón se puede describir como una superposición cuántica de los estados $\{\ket H,\ket V\}$, que corresponden a las polarizaciones horizontal y vertical. Estos estados forman una base ortonormal del espacio de Hilbert de dos dimensiones de las polarizaciones.

Un láser produce fotones con polarización vertical. Se envían uno a uno a un aparato donde un espejo semitransparente (con coeficiente de reflexión $R=1/2$) permite que la luz siga por dos caminos. En ciertos puntos de esos caminos se colocan polarizadores ópticos. Un polarizador óptico se caracteriza por un **eje de polarización**. El eje define una dirección en el plano perpendicular a la propagación de la luz que atraviesa el polarizador. Al pasar por uno de estos instrumentos, el estado cuántico del fotón se proyecta en la dirección del eje de polarización de ese polarizador.

El camino A tiene un polarizador cuyo eje forma un ángulo de 45 grados ($\pi/4$ radianes) con la dirección vertical. El camino B tiene dos polarizadores seguidos. El primero es idéntico al del camino A. El segundo tiene el eje en la dirección horizontal.

Al final de cada camino hay detectores ultrasensibles, capaces de contar todos los fotones que les llegan. Después de enviar 1000 fotones por el aparato, ¿cuál será aproximadamente el conteo en los detectores A y B, respectivamente?

# pistas
1. El espejo reparte los fotones por mitades y no cambia su polarización.
2. La probabilidad de pasar un polarizador es el cuadrado de la proyección del estado sobre su eje.
3. Después del primer polarizador, el fotón ya no es vertical. ¿Cuál es su estado al llegar al segundo?

# errores

1. Olvida el polarizador de A, que deja pasar la mitad. En B llegan fotones, porque el polarizador a 45° les da una componente horizontal.
2. Solo cuenta el espejo. Cada polarizador deja pasar la mitad de los fotones que le llegan.
3. Los conteos suman $1000$, como si los polarizadores no absorbieran nada. Al camino A solo entran $500$ fotones.
4. El conteo de A es correcto, pero al camino B solo entran $500$ fotones. Los que A absorbe no pasan a B.

# solución
**El espejo.** Con $R=\frac12$, cada fotón va por A o por B con probabilidad $\frac12$. Llegan unos 500 fotones a cada camino, todos en el estado $\ket V$.

**El polarizador a 45°.** Su eje corresponde al estado

$$\ket D=\frac{\ket V+\ket H}{\sqrt2}$$

La probabilidad de que un fotón vertical pase es

$$|\langle D|V\rangle|^2=\left|\frac1{\sqrt2}\right|^2=\frac12$$

**Detector A.** Pasa la mitad de 500:

$$N_A\approx500\cdot\frac12=250$$

**Detector B.** El primer polarizador es igual, y deja pasar unos 250 fotones. Los que pasan quedan en el estado $\ket D$, no en $\ket V$. El segundo polarizador tiene el eje en $\ket H$:

$$|\langle H|D\rangle|^2=\left|\frac1{\sqrt2}\right|^2=\frac12$$

$$N_B\approx250\cdot\frac12=125$$

**Comprobación.** Con luz clásica vale la ley de Malus, $I=I_0\cos^2\theta$. Cada polarizador forma 45° con la polarización que le llega, y $\cos^245^\circ=\frac12$. Las fracciones son $\frac12\cdot\frac12=\frac14$ en A y $\frac12\cdot\frac12\cdot\frac12=\frac18$ en B, las mismas.

**Error común.** Pensar que en B no llega nada, porque $\ket V$ y $\ket H$ son ortogonales. Eso pasaría sin el polarizador a 45°. Al proyectar el estado sobre $\ket D$, ese polarizador le da una componente horizontal.
