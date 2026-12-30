---
title: Espesor de un sensor que absorbe un fotón
topics: [cuantos]
paper: true
---
# en
A precision optical sensor's operation can be based on the confinement of electrons in a thin layer of a semiconductor of thickness $L$. In the first approximation, we can describe the electrons in the semiconductor as quantum particles of mass $m^*$, confined to one dimension in the direction orthogonal to the layer walls, by a square-well potential of hard walls separated by a distance $L$. A photon can be emitted or absorbed, in this approach, when these particles make transitions between the discrete energy levels resulting from the layer confinement.

Let $h$ be Planck's constant and $c$ the speed of light. The thickness $L$ for the absorption of a photon with wavelength $\lambda$ for transitions between the ground and the first excited states of the square well is:

- [x] $\sqrt{\dfrac{3h\lambda}{8m^*c}}$
- [ ] $\sqrt{\dfrac{h\lambda}{8m^*c}}$
- [ ] $\sqrt{\dfrac{3h\lambda}{4m^*c}}$
- [ ] $\sqrt{\dfrac{h\lambda}{4m^*c}}$
- [ ] $\sqrt{\dfrac{h\lambda}{2m^*c}}$

# es
Un sensor óptico de precisión puede funcionar con electrones confinados en una capa delgada de semiconductor de espesor $L$. En una primera aproximación, los electrones se describen como partículas cuánticas de masa $m^*$, confinadas en una dimensión, perpendicular a las paredes de la capa, por un pozo cuadrado de paredes rígidas separadas una distancia $L$. En este modelo, se emite o absorbe un fotón cuando las partículas pasan de uno a otro de los niveles discretos de energía que resultan del confinamiento.

Sean $h$ la constante de Planck y $c$ la velocidad de la luz. El espesor $L$ para que se absorba un fotón de longitud de onda $\lambda$ en la transición entre el estado fundamental y el primer excitado del pozo es:

# pistas
1. Los niveles de un pozo infinito son $E_n=\dfrac{n^2h^2}{8m^*L^2}$.
2. El estado fundamental es $n=1$ y el primer excitado es $n=2$.
3. Iguala $E_2-E_1$ con $hc/\lambda$ y despeja $L$.

# errores
1. Usa $E_1$ como energía del fotón. Falta el factor $2^2-1^2=3$ de la diferencia entre niveles.
2. Tiene bien el factor 3, pero un 4 en lugar del 8 del denominador de $E_n$.
3. Le falta el factor 3 de la diferencia de niveles y tiene un 4 en lugar de un 8.
4. Usa $E_2=4h^2/(8m^*L^2)$ como energía del fotón. Hay que restarle $E_1$.

# solución
El fotón absorbido tiene justo la diferencia de energía entre los dos niveles.

**Niveles del pozo.** En un pozo de paredes rígidas caben $n$ medias longitudes de onda, $L=n\lambda_e/2$. Con $p=h/\lambda_e=nh/(2L)$:

$$E_n=\frac{p^2}{2m^*}=\frac{n^2h^2}{8m^*L^2}$$

**Transición de $n=1$ a $n=2$.**

$$E_2-E_1=(4-1)\frac{h^2}{8m^*L^2}=\frac{3h^2}{8m^*L^2}$$

**Fotón.** Igualamos a $hc/\lambda$:

$$\frac{3h^2}{8m^*L^2}=\frac{hc}{\lambda}\quad\Rightarrow\quad L^2=\frac{3h\lambda}{8m^*c}$$

$$L=\sqrt{\frac{3h\lambda}{8m^*c}}$$

**Comprobación.** $h/(m^*c)$ es una longitud, así que $L$ sale como la raíz de un producto de dos longitudes. Además, una capa más gruesa tiene niveles más juntos y absorbe luz de mayor longitud de onda, como indica la fórmula.
