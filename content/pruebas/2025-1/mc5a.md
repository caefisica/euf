---
title: Globo de helio como péndulo invertido
topics: [oscilaciones, newton]
paper: false
---
# pt
Considere um pêndulo invertido formado por um balão de volume $V$ imerso no ar e preso a um fio inextensível de comprimento $L$. O balão está preenchido com hélio. Quando ligeiramente deslocado de sua posição de equilíbrio, o sistema oscila conforme ilustrado na figura. Sabendo que a densidade do hélio é $\rho_H$ e a densidade do ar é $\rho_a$, determine a frequência angular $\omega_0$ de oscilação do pêndulo. Considere a aceleração da gravidade $\mathbf g$ orientada na direção vertical para baixo, enquanto o empuxo (a força devido ao volume de ar deslocado) é orientado verticalmente para cima. Suponha pequenas oscilações, ou seja, $\sen\theta\approx\theta$, e desconsidere forças dissipativas.

![Um balão preso ao chão por um fio de comprimento L, inclinado de um ângulo θ em relação à vertical. A gravidade g aponta para baixo.](globo.svg)

- [x] $\omega_0=\sqrt{(\rho_a/\rho_H-1)\,g/L}$
- [ ] $\omega_0=\sqrt{(\rho_a/\rho_H)\,g/L}$
- [ ] $\omega_0=\sqrt{g/L}$
- [ ] $\omega_0=\sqrt{(1-\rho_H/\rho_a)\,g/L}$
- [ ] $\omega_0=\sqrt{(\rho_a/\rho_H-\rho_H/\rho_a)\,g/L}$

# es
Considera un péndulo invertido formado por un globo de volumen $V$ inmerso en el aire y sujeto a un hilo inextensible de longitud $L$. El globo está lleno de helio. Cuando se desplaza ligeramente de su posición de equilibrio, el sistema oscila como muestra la figura. La densidad del helio es $\rho_H$ y la del aire es $\rho_a$. Determina la frecuencia angular $\omega_0$ de oscilación del péndulo. La aceleración de la gravedad $\mathbf g$ apunta verticalmente hacia abajo, mientras que el empuje (la fuerza debida al volumen de aire desplazado) apunta verticalmente hacia arriba. Supón pequeñas oscilaciones, es decir, $\sen\theta\approx\theta$, y no consideres fuerzas disipativas.

![Un globo sujeto al piso por un hilo de longitud L, inclinado un ángulo θ respecto de la vertical. La gravedad g apunta hacia abajo.](globo.svg)

# pistas
1. Dibuja las fuerzas sobre el globo: el empuje $\rho_aVg$ hacia arriba, el peso $\rho_HVg$ hacia abajo y la tensión a lo largo del hilo.
2. Empuje y peso juntos son una gravedad neta que apunta hacia arriba. Es un péndulo normal, visto de cabeza.
3. Lo que oscila es la masa del helio, $\rho_HV$. Por eso la frecuencia no es $\sqrt{g/L}$.

# errores

1. Olvida el peso del helio y cuenta solo el empuje. Con $\rho_H=\rho_a$ el globo no sube ni baja y la frecuencia debería ser cero, pero esta opción da $\sqrt{g/L}$.
2. Es la frecuencia de un péndulo común. Aquí la fuerza que lo devuelve al equilibrio es el empuje menos el peso, y depende de las densidades.
3. Divide entre la masa del aire desplazado. La que oscila es la masa del helio, $\rho_HV$.
4. Al dividir el peso $\rho_HVg$ entre la masa $\rho_HV$ queda $g$, así que se resta 1, no $\rho_H/\rho_a$.

# solución
Es un péndulo al revés: la fuerza que lo devuelve al equilibrio apunta hacia arriba.

**Fuerzas.** Sobre el globo actúan tres:

- El empuje, $\rho_aVg$ hacia arriba: es el peso del aire desplazado.
- El peso del helio, $\rho_HVg$ hacia abajo.
- La tensión, a lo largo del hilo.

El empuje y el peso suman $(\rho_a-\rho_H)Vg$ hacia arriba.

**Movimiento.** El globo se mueve en un arco de radio $L$, con aceleración tangencial $L\ddot\theta$. La tensión es perpendicular al arco y no cuenta. La componente de la fuerza neta a lo largo del arco lleva $\sen\theta$, y apunta hacia la vertical. Con la masa del helio, $\rho_HV$,

$$\rho_HV\,L\ddot\theta=-(\rho_a-\rho_H)Vg\sen\theta$$

**Ángulos pequeños.** Con $\sen\theta\approx\theta$, se divide entre $\rho_HVL$ y el volumen se cancela:

$$\ddot\theta=-\left(\frac{\rho_a}{\rho_H}-1\right)\frac gL\,\theta$$

Es la ecuación del oscilador armónico, $\ddot\theta=-\omega_0^2\theta$, con

$$\omega_0=\sqrt{\left(\frac{\rho_a}{\rho_H}-1\right)\frac gL}$$

**Comprobación.** Si $\rho_H=\rho_a$ el globo no sube ni baja, no hay fuerza que lo devuelva y $\omega_0=0$.

El modelo desprecia la masa del globo vacío y la del aire que se mueve con él, como hace el enunciado.
