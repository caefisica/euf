---
title: Péndulo con un resorte a dos quintos de la barra
topics: [oscilaciones]
paper: true
---
# pt
O pêndulo da figura, formado por uma barra rígida de massa desprezível e comprimento $L$ com uma massa pontual $M$ suspensa, está ligado a uma mola horizontal e longa de massa desprezível e constante de mola $k$ a uma distância $2L/5$ de seu eixo de rotação. A mola está relaxada quando o pêndulo se encontra na posição vertical de equilíbrio $\theta=0$. Sendo $g$ a aceleração da gravidade, considere as seguintes afirmações tendo em mente o regime de pequenas oscilações, ou seja, pequenas amplitudes de oscilação em torno do equilíbrio $\theta\ll1$, onde $\cos\theta\approx1-\frac12\theta^2$ e $\sen\theta\approx\theta$.

![Um pêndulo de barra rígida, preso ao teto, faz um ângulo θ com a vertical e leva a massa M na ponta. Uma mola horizontal de constante k liga a parede ao ponto da barra que está a 2L/5 do eixo.](mc4b-pendulo.svg)

I. A energia potencial elástica é conservada durante o movimento.
II. A energia mecânica do sistema é $E=\dfrac12ML^2$ $\left[\dot\theta^2+\left(\dfrac gL+\dfrac{4k}{25M}\right)\theta^2\right]$.
III. A frequência de oscilação é $\omega=\sqrt{\dfrac gL+\dfrac{4k}{25M}}$.

Qual das alternativas abaixo é a verdadeira?

- [x] Apenas as afirmações II e III são verdadeiras.
- [ ] Nenhuma das outras alternativas.
- [ ] Apenas a afirmação I é verdadeira.
- [ ] Apenas as afirmações I e III são verdadeiras.
- [ ] A afirmação I é verdadeira e a afirmação II é falsa.

# es
El péndulo de la figura está formado por una barra rígida de masa despreciable y longitud $L$ con una masa puntual $M$ en el extremo. Está unido a un resorte horizontal y largo, de masa despreciable y constante $k$, a una distancia $2L/5$ de su eje de rotación. El resorte está relajado cuando el péndulo está en la posición vertical de equilibrio, $\theta=0$. La aceleración de la gravedad es $g$. Considera las siguientes afirmaciones en el régimen de pequeñas oscilaciones, es decir, amplitudes pequeñas alrededor del equilibrio, $\theta\ll1$, donde $\cos\theta\approx1-\frac12\theta^2$ y $\sen\theta\approx\theta$.

![Un péndulo de barra rígida, sujeto al techo, forma un ángulo θ con la vertical y lleva la masa M en la punta. Un resorte horizontal de constante k une la pared con el punto de la barra que está a 2L/5 del eje.](mc4b-pendulo.svg)

I. La energía potencial elástica se conserva durante el movimiento.
II. La energía mecánica del sistema es $E=\dfrac12ML^2$ $\left[\dot\theta^2+\left(\dfrac gL+\dfrac{4k}{25M}\right)\theta^2\right]$.
III. La frecuencia de oscilación es $\omega=\sqrt{\dfrac gL+\dfrac{4k}{25M}}$.

¿Cuál de las alternativas es la verdadera?

- [x] Solo las afirmaciones II y III son verdaderas.
- [ ] Ninguna de las otras alternativas.
- [ ] Solo la afirmación I es verdadera.
- [ ] Solo las afirmaciones I y III son verdaderas.
- [ ] La afirmación I es verdadera y la afirmación II es falsa.

# pistas
1. Fíjate en qué energía se conserva: ¿cada parte por separado o la suma?
2. El punto donde se une el resorte se mueve una distancia $2L/5\cdot\sen\theta$.
3. Si la energía tiene la forma $A\dot\theta^2+B\theta^2$, el movimiento es armónico con $\omega^2=B/A$.

# errores

1. Las afirmaciones II y III son verdaderas, y hay una alternativa que dice justo eso.
2. La energía potencial elástica cambia con lo que se estira el resorte. Lo que se conserva es la energía mecánica total.
3. Acierta con la III, pero acepta la I, que es falsa. También deja fuera la II, de donde sale esa misma frecuencia.
4. Es al revés: la I es falsa y la II es verdadera.

# solución
**I es falsa.** Se conserva la energía mecánica total. La energía potencial elástica cambia todo el tiempo: es cero en $\theta=0$ y máxima en los extremos.

**II es verdadera.** Medimos la energía potencial desde $\theta=0$ y sumamos tres partes.

La barra no tiene masa. La masa $M$ gira a una distancia $L$ del eje, con velocidad $L\dot\theta$:

$$K=\frac12ML^2\dot\theta^2$$

La masa sube $L-L\cos\theta$ respecto del punto más bajo. Con $\cos\theta\approx1-\frac12\theta^2$,

$$U_g=MgL(1-\cos\theta)\approx\frac12MgL\,\theta^2$$

$$U_g=\frac12ML^2\,\frac gL\,\theta^2$$

El punto donde está el resorte se mueve $\frac{2L}5\sen\theta\approx\frac{2L}5\theta$ en horizontal. Eso es lo que se deforma el resorte:

$$U_k=\frac12k\left(\frac{2L}{5}\,\theta\right)^2=\frac12ML^2\,\frac{4k}{25M}\,\theta^2$$

La suma de las tres, con $\frac12ML^2$ como factor común, es la expresión de II.

**III es verdadera.** Llamemos $\Omega^2$ al paréntesis, $\frac gL+\frac{4k}{25M}$. La energía $E$ es constante, así que su derivada en el tiempo es cero:

$$\dot E=\frac12ML^2\left[2\dot\theta\ddot\theta+2\Omega^2\theta\dot\theta\right]=0$$

Se divide entre $ML^2\dot\theta$:

$$\ddot\theta+\left(\frac gL+\frac{4k}{25M}\right)\theta=0$$

Es la ecuación del oscilador armónico, $\ddot\theta=-\omega^2\theta$. El paréntesis es $\omega^2$, y su raíz es la frecuencia de III.

**Comprobación.** Con $k=0$ queda el péndulo simple, $\omega=\sqrt{g/L}$. Con el resorte, la fuerza que devuelve la barra al centro es mayor y la frecuencia sube.

**Error común.** La distancia $2L/5$ entra al cuadrado: una vez por lo que se estira el resorte y otra por el brazo de su torque.
