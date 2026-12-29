---
title: Densidad de un gas a partir de la oscilación de un globo
topics: [oscilaciones, newton]
paper: false
---
# pt
Considere um pêndulo invertido formado por um balão de volume $V$ imerso no ar e preso a um fio inextensível de comprimento $L$. O balão está preenchido com um gás de densidade desconhecida $\rho_g$. Ao ser levemente deslocado de sua posição de equilíbrio, o sistema oscila conforme ilustrado na figura. Sabendo que a densidade do gás é menor que a densidade do ar $\rho_a$ e que a frequência angular da oscilação é $\omega_0$, determine a razão $\rho_a/\rho_g$. Considere a aceleração da gravidade $\mathbf g$ orientada na direção vertical para baixo, enquanto o empuxo (a força devido ao volume de ar deslocado) é orientado verticalmente para cima. Suponha pequenas oscilações, ou seja, $\sen\theta\approx\theta$, e desconsidere forças dissipativas.

![Um balão preso ao chão por um fio de comprimento L, inclinado de um ângulo θ em relação à vertical. A gravidade g aponta para baixo.](globo.svg)

- [x] $\dfrac{\rho_a}{\rho_g}=\dfrac{\omega_0^2L}{g}+1$
- [ ] $\dfrac{\rho_a}{\rho_g}=\dfrac{\omega_0^2L}{g}-1$
- [ ] $\dfrac{\rho_a}{\rho_g}=\dfrac{\omega_0^2L}{g}$
- [ ] $\dfrac{\rho_a}{\rho_g}=\dfrac{g}{\omega_0^2L}$
- [ ] $\dfrac{\rho_a}{\rho_g}=1-\dfrac{\omega_0^2L}{g}$

# es
Considera un péndulo invertido formado por un globo de volumen $V$ inmerso en el aire y sujeto a un hilo inextensible de longitud $L$. El globo está lleno de un gas de densidad desconocida $\rho_g$. Cuando se desplaza levemente de su posición de equilibrio, el sistema oscila como muestra la figura. La densidad del gas es menor que la del aire, $\rho_a$, y la frecuencia angular de la oscilación es $\omega_0$. Determina la razón $\rho_a/\rho_g$. La aceleración de la gravedad $\mathbf g$ apunta verticalmente hacia abajo, mientras que el empuje (la fuerza debida al volumen de aire desplazado) apunta verticalmente hacia arriba. Supón pequeñas oscilaciones, es decir, $\sen\theta\approx\theta$, y no consideres fuerzas disipativas.

![Un globo sujeto al piso por un hilo de longitud L, inclinado un ángulo θ respecto de la vertical. La gravedad g apunta hacia abajo.](globo.svg)

# pistas
1. Halla primero $\omega_0$ en función de las densidades, y al final despeja la razón.
2. La fuerza que devuelve el globo a la vertical viene del empuje menos el peso: $(\rho_a-\rho_g)Vg$. La masa que oscila es $\rho_gV$.
3. El gas es más liviano que el aire, así que $\rho_a/\rho_g$ tiene que ser mayor que 1 para cualquier valor de $\omega_0$.

# errores

1. Pasa el 1 al otro lado con el signo equivocado. Con una oscilación muy lenta daría una razón negativa.
2. Olvida el peso del gas y cuenta solo el empuje. Con una oscilación muy lenta daría una razón menor que 1, y el gas es menos denso que el aire.
3. Olvida el peso del gas y además invierte la fracción. La razón debe crecer con $\omega_0$: cuanto más liviano es el gas, más rápido oscila el globo.
4. Es siempre menor que 1. El gas sería más denso que el aire y el globo no flotaría.

# solución
Es un péndulo al revés: la fuerza que lo devuelve al equilibrio apunta hacia arriba. Se halla la frecuencia en función de las densidades y luego se despeja la razón.

**Fuerzas.** Sobre el globo actúan tres:

- El empuje, $\rho_aVg$ hacia arriba: es el peso del aire desplazado.
- El peso del gas, $\rho_gVg$ hacia abajo.
- La tensión, a lo largo del hilo.

El empuje y el peso suman $(\rho_a-\rho_g)Vg$ hacia arriba.

**Movimiento.** El globo se mueve en un arco de radio $L$, con aceleración tangencial $L\ddot\theta$. La tensión es perpendicular al arco y no cuenta. La componente de la fuerza neta a lo largo del arco lleva $\sen\theta\approx\theta$, y apunta hacia la vertical. Con la masa del gas, $\rho_gV$,

$$\rho_gV\,L\ddot\theta=-(\rho_a-\rho_g)Vg\,\theta$$

**Frecuencia.** Se divide entre $\rho_gVL$:

$$\ddot\theta=-\left(\frac{\rho_a}{\rho_g}-1\right)\frac gL\,\theta$$

Es la ecuación del oscilador armónico, $\ddot\theta=-\omega_0^2\theta$, con

$$\omega_0^2=\left(\frac{\rho_a}{\rho_g}-1\right)\frac gL$$

**Razón de densidades.** Se multiplica por $L/g$ y se suma $1$:

$$\frac{\rho_a}{\rho_g}=\frac{\omega_0^2L}{g}+1$$

**Atajo.** El enunciado dice que $\rho_a/\rho_g>1$. Solo una alternativa es mayor que 1 para todo $\omega_0$.
