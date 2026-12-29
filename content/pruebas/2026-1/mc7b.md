---
title: Barra con una partícula en la punta, velocidad lineal
topics: [cuerpo-rigido]
paper: true
---
# pt
![Uma barra de comprimento L está presa por uma extremidade a um suporte no teto e tem uma partícula de massa M na outra. Uma linha tracejada marca a posição horizontal inicial e uma seta curva mostra que a barra desce.](barra-pendulo.svg)

Uma barra delgada e homogênea, de comprimento $L$ e massa $m$, está presa por uma de suas extremidades a um eixo fixo no teto, podendo girar livremente em torno desse eixo. Na outra extremidade da barra, está presa uma partícula de massa $M=m$, conforme ilustrado na figura. O sistema “barra + partícula” é solto a partir do repouso, com a barra formando um ângulo de 90° com a vertical. Determine a velocidade linear $v$ da partícula no instante em que a barra passa pela posição vertical (0° com a vertical). Adote $g$ como a aceleração da gravidade e despreze as perdas de energia por atrito. Considere $I_b=\dfrac{mL^2}3$ como o momento de inércia da barra em torno de um eixo que passa por uma de suas extremidades.

- [x] $v=\dfrac32\sqrt{gL}$
- [ ] $v=\dfrac12\sqrt{gL}$
- [ ] $v=\dfrac23\sqrt{gL}$
- [ ] $v=\dfrac52\sqrt{gL}$
- [ ] $v=\sqrt{gL}$

# es
![Una barra de longitud L está sujeta por un extremo a un soporte en el techo y tiene una partícula de masa M en el otro. Una línea punteada marca la posición horizontal inicial y una flecha curva muestra que la barra baja.](barra-pendulo.svg)

Una barra delgada y homogénea, de longitud $L$ y masa $m$, está sujeta por uno de sus extremos a un eje fijo en el techo y puede girar libremente alrededor de ese eje. En el otro extremo de la barra está sujeta una partícula de masa $M=m$, como muestra la figura. El sistema “barra + partícula” se suelta desde el reposo, con la barra formando un ángulo de 90° con la vertical. Halla la velocidad lineal $v$ de la partícula en el instante en que la barra pasa por la posición vertical (0° con la vertical). Usa $g$ como la aceleración de la gravedad y desprecia las pérdidas de energía por fricción. Considera $I_b=\dfrac{mL^2}3$ como el momento de inercia de la barra respecto a un eje que pasa por uno de sus extremos.

# pistas
1. Conserva la energía del conjunto entre la posición horizontal y la vertical.
2. La barra también baja y también gira. Su centro de masa está a $L/2$ del eje.
3. La partícula está a una distancia $L$ del eje, así que $v=\omega L$. Halla primero $\omega$.

# errores
1. Es demasiado lenta: explica solo la novena parte de la energía que se pierde al bajar, $\frac32mgL$.
2. Invierte la fracción. Es demasiado lenta: la partícula sola, en un hilo, ya llegaría abajo con $\sqrt{2gL}$.
3. Es demasiado rápida. La punta de la barra sola llegaría abajo con $\sqrt{3gL}$ y la partícula sola con $\sqrt{2gL}$; el conjunto queda entre las dos.
4. Es demasiado lenta. La partícula sola, en un hilo, llegaría abajo con $\sqrt{2gL}$, y la punta de la barra sola con $\sqrt{3gL}$.

# solución
No hay fricción, y la fuerza del eje actúa sobre un punto fijo y no hace trabajo. Se conserva la energía mecánica entre la posición horizontal y la vertical.

**Energía potencial perdida.** La partícula baja $L$. La barra es homogénea, y su centro de masa está en la mitad y baja $L/2$:

$$|\Delta U|=mgL+mg\,\frac L2=\frac32mgL$$

**Momento de inercia.** Todo gira alrededor del eje. Se suma el de la barra y el de la partícula, que está a una distancia $L$:

$$I=\frac{mL^2}3+mL^2=\frac43mL^2$$

**Velocidad angular.** El sistema parte del reposo. La energía potencial perdida es la energía cinética ganada, $\frac12I\omega^2$:

$$\frac12\cdot\frac43mL^2\omega^2=\frac32mgL$$

Se divide entre $\frac23mL^2$, y $\frac32\cdot\frac32=\frac94$:

$$\omega^2=\frac94\,\frac gL\quad\Rightarrow\quad\omega=\frac32\sqrt{\frac gL}$$

**Velocidad lineal.** La partícula está a una distancia $L$ del eje, y $L\sqrt{g/L}=\sqrt{gL}$:

$$v=\omega L=\frac32\sqrt{gL}$$

**Comprobación.** Una partícula sola en un hilo llegaría con $v=\sqrt{2gL}\approx1{,}41\sqrt{gL}$. Aquí llega con $1{,}5\sqrt{gL}$, un poco más rápido: la barra sola caería más rápido que la partícula, así que la jala hacia adelante.
