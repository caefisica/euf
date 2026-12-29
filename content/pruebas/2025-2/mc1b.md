---
title: Dos bloques que frenan, con otra fricción
topics: [newton]
paper: true
---
# pt
Em um plano inclinado há dois blocos: um descendo com velocidade inicial $v_1$ e outro subindo com velocidade inicial $v_2$. Os coeficientes de atrito entre os blocos e o plano inclinado são iguais a $\mu=3/2$, o ângulo de inclinação do plano em relação ao plano horizontal é igual a $\pi/4$. Sendo que os blocos deslizam exatamente a mesma distância antes de pararem, qual a relação entre suas velocidades iniciais?

- [x] $\dfrac{v_1}{v_2}=\sqrt{\dfrac15}$
- [ ] Nenhuma das outras alternativas.
- [ ] $\dfrac{v_1}{v_2}=\dfrac15$
- [ ] $\dfrac{v_1}{v_2}=\sqrt{\dfrac13}$
- [ ] $\dfrac{v_1}{v_2}=\dfrac13$

# es
En un plano inclinado hay dos bloques: uno baja con velocidad inicial $v_1$ y el otro sube con velocidad inicial $v_2$. Los coeficientes de fricción entre los bloques y el plano inclinado son iguales a $\mu=3/2$, y el ángulo de inclinación del plano respecto de la horizontal es $\pi/4$. Si los dos bloques se deslizan exactamente la misma distancia antes de detenerse, ¿qué relación hay entre sus velocidades iniciales?

- [x] $\dfrac{v_1}{v_2}=\sqrt{\dfrac15}$
- [ ] Ninguna de las otras alternativas.
- [ ] $\dfrac{v_1}{v_2}=\dfrac15$
- [ ] $\dfrac{v_1}{v_2}=\sqrt{\dfrac13}$
- [ ] $\dfrac{v_1}{v_2}=\dfrac13$

# pistas
1. La fricción siempre va contra el movimiento, pero la componente del peso a lo largo del plano siempre apunta hacia abajo. ¿En qué bloque se ayudan y en cuál se oponen?
2. Si un bloque frena con desaceleración constante $a$ y recorre $d$, entonces $v^2=2ad$. Con la misma $d$, el cociente de velocidades depende solo del cociente de desaceleraciones.
3. Con $\theta=\pi/4$, $\sen\theta=\cos\theta$, y ese factor común se cancela.

# errores

1. La relación sí está entre las opciones: el cociente de los cuadrados es $\frac{\mu-1}{\mu+1}=\frac15$, y falta sacar la raíz.
2. Es el cociente de los cuadrados, $v_1^2/v_2^2$. Falta sacar la raíz.
3. Olvida el peso en el bloque que sube y lo frena solo con la fricción. Así $\frac{v_1^2}{v_2^2}=\frac{\mu-1}{\mu}=\frac13$.
4. Olvida el peso en el bloque que sube, con lo que sale $\frac{v_1^2}{v_2^2}=\frac13$, y además no saca la raíz.

# solución
Se halla la desaceleración de cada bloque a lo largo del plano y se relaciona con la distancia que recorre.

**Fuerzas.** Para un bloque de masa $m$, la normal equilibra la componente del peso perpendicular al plano: $N=mg\cos\theta$. La fricción cinética vale $\mu N=\mu mg\cos\theta$ y siempre se opone al movimiento. La componente del peso a lo largo del plano vale $mg\sen\theta$ y siempre apunta hacia abajo.

**El que baja.** La fricción lo frena y el peso lo empuja:

$$ma_1=\mu mg\cos\theta-mg\sen\theta$$

$$a_1=g(\mu\cos\theta-\sen\theta)$$

**El que sube.** La fricción apunta ahora hacia abajo, igual que el peso, y los dos lo frenan:

$$a_2=g(\mu\cos\theta+\sen\theta)$$

**Distancia.** Un cuerpo que frena con desaceleración constante $a$ hasta detenerse cumple $0=v^2-2ad$, es decir, $v^2=2ad$. La distancia $d$ es la misma para los dos y se cancela:

$$\frac{v_1^2}{v_2^2}=\frac{a_1}{a_2}=\frac{\mu\cos\theta-\sen\theta}{\mu\cos\theta+\sen\theta}$$

**Datos.** Con $\theta=\pi/4$, el seno y el coseno son iguales y se cancelan. Con $\mu=3/2$:

$$\frac{v_1^2}{v_2^2}=\frac{\mu-1}{\mu+1}=\frac{1/2}{5/2}=\frac15\quad\Rightarrow\quad\frac{v_1}{v_2}=\sqrt{\frac15}$$

**Comprobación.** Con $\mu=1$ el bloque que baja no frenaría nunca: $a_1=0$. Con $\mu$ apenas mayor que $1$ basta una velocidad $v_1$ casi nula para recorrer $d$, y la fórmula da $v_1/v_2\to0$.

**Error común.** $1/5$ es el cociente de los cuadrados de las velocidades. Falta la raíz.
