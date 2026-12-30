---
title: Fotón que pierde energía en un choque Compton
topics: [cuantos]
paper: true
---
# pt
Considere o espalhamento Compton entre um elétron livre de massa $m_0$ e um fóton de comprimento de onda $\lambda=h/(2m_0c)$, onde $h$ é a constante de Planck e $c$ é a velocidade da luz. Após o espalhamento, a energia do fóton é $1/3$ de sua energia inicial. O ângulo de espalhamento para este fóton é de:

- [x] $90^\circ$
- [ ] $0^\circ$
- [ ] $45^\circ$
- [ ] $135^\circ$
- [ ] $180^\circ$

# es
Considera la dispersión Compton entre un electrón libre de masa $m_0$ y un fotón de longitud de onda $\lambda=h/(2m_0c)$, donde $h$ es la constante de Planck y $c$ es la velocidad de la luz. Después de la dispersión, la energía del fotón es $1/3$ de su energía inicial. El ángulo de dispersión de este fotón es:

# pistas
1. La energía del fotón es $hc/\lambda$. Si la energía baja a un tercio, ¿qué pasa con la longitud de onda?
2. El corrimiento Compton es $\lambda'-\lambda=\dfrac{h}{m_0c}(1-\cos\theta)$.

# errores

1. A $0^\circ$ el fotón no se desvía y conserva toda su energía.
2. A $45^\circ$ el fotón conserva cerca del $63\%$ de su energía. Para quedar con $\frac13$ debe desviarse más.
3. A $135^\circ$ el fotón conserva cerca del $23\%$ de su energía, menos de $\frac13$.
4. A $180^\circ$ el fotón pierde lo máximo posible y conserva $\frac15$ de su energía, menos de $\frac13$.

# solución
**Paso 1: la longitud de onda final.** La energía de un fotón es $E=hc/\lambda$, inversamente proporcional a $\lambda$. Si la energía baja a un tercio, la longitud de onda se triplica:

$$\frac{hc}{\lambda'}=\frac13\,\frac{hc}{\lambda}\quad\Rightarrow\quad\lambda'=3\lambda$$

**Paso 2: el corrimiento.** Es la diferencia entre las dos. Reemplazamos $\lambda=h/(2m_0c)$:

$$\lambda'-\lambda=3\lambda-\lambda=2\lambda=2\cdot\frac{h}{2m_0c}=\frac{h}{m_0c}$$

**Paso 3: el ángulo.** La fórmula de Compton, que viene de conservar la energía y el momento en el choque con un electrón en reposo, es

$$\lambda'-\lambda=\frac{h}{m_0c}(1-\cos\theta)$$

La igualamos al corrimiento hallado:

$$\frac{h}{m_0c}(1-\cos\theta)=\frac{h}{m_0c}$$

$$1-\cos\theta=1\quad\Rightarrow\quad\cos\theta=0$$

El ángulo es $\theta=90^\circ$.

**Comprobación.** A $180^\circ$ el corrimiento sería el doble, $2h/(m_0c)=4\lambda$. Entonces $\lambda'=5\lambda$ y al fotón le quedaría $1/5$ de su energía, lo mínimo posible. A $0^\circ$ no perdería nada. Un tercio está entre los dos extremos, y el ángulo también.

**Error común.** Usar $3\lambda$ como corrimiento. La longitud final es $3\lambda$; el corrimiento es $2\lambda$. Con $3\lambda$ sale $\cos\theta=-\frac12$, un ángulo de $120^\circ$ que no está entre las opciones.
