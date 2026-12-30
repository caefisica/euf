---
title: Una espira que entra y sale de un campo magnético
topics: [induccion, magnetostatica]
---

# pt

Um disco de raio $a$ feito de um material isolante gira em torno do seu eixo de simetria com velocidade angular $\omega$ constante. Uma espira de cobre, na forma de um setor circular de ângulo $\pi/4$ e mesmo raio $a$, está presa à superfície do disco como mostra a figura abaixo. A resistência elétrica da espira é $R$. Um campo magnético externo de módulo $B$, perpendicular ao disco e entrando no plano da figura, está presente na região do espaço delimitada pelos ângulos fixos $\theta=\pi/4$ e $\theta=3\pi/4$.

![Disco de raio a que gira no sentido anti-horário. O campo B entra no plano entre os ângulos π/4 e 3π/4. A espira ocupa o setor entre os ângulos 0 e −π/4.](em1-disco.svg)

(a) Calcule o módulo da corrente elétrica induzida na espira quando esta entra ou sai da região de campo magnético.

(b) Convencionando como positiva a corrente que circula na espira no sentido horário, faça o gráfico da corrente induzida como função do tempo para o intervalo de tempo de uma revolução do disco. Considere como instante inicial aquele ilustrado na figura.

(c) Calcule a energia total dissipada na espira em um ciclo.

(d) Calcule o torque da força magnética sobre a espira, com relação ao centro do disco, quando ela entra na região de campo magnético. Além do módulo, determine a direção e o sentido do **vetor** torque.

# es

Un disco de radio $a$ hecho de un material aislante gira alrededor de su eje de simetría con velocidad angular $\omega$ constante. Una espira de cobre, con forma de sector circular de ángulo $\pi/4$ y el mismo radio $a$, está sujeta a la superficie del disco, como muestra la figura. La resistencia eléctrica de la espira es $R$. Un campo magnético externo de módulo $B$, perpendicular al disco y que entra en el plano de la figura, está presente en la región delimitada por los ángulos fijos $\theta=\pi/4$ y $\theta=3\pi/4$.

![Disco de radio a que gira en sentido antihorario. El campo B entra en el plano entre los ángulos π/4 y 3π/4. La espira ocupa el sector entre los ángulos 0 y −π/4.](em1-disco.svg)

(a) Calcula el módulo de la corriente eléctrica inducida en la espira cuando entra o sale de la región con campo magnético.

(b) Toma como positiva la corriente que circula en la espira en sentido horario y dibuja el gráfico de la corriente inducida en función del tiempo durante una revolución del disco. El instante inicial es el de la figura.

(c) Calcula la energía total disipada en la espira en un ciclo.

(d) Calcula el torque de la fuerza magnética sobre la espira, respecto al centro del disco, cuando entra en la región con campo magnético. Además del módulo, determina la dirección y el sentido del **vector** torque.

# pistas

(a) ¿Qué área del sector entra en el campo por unidad de tiempo?

(b) El borde delantero sale del ángulo 0 y el trasero de $-\pi/4$. ¿Cuándo cruza cada uno los límites del campo? Usa la ley de Lenz para el signo.

(c) La corriente solo circula mientras la espira entra y mientras sale.

(d) Solo el lado recto que está dentro del campo aporta torque. ¿Qué dirección tiene la fuerza sobre el arco?

# resultados

(a) $I_0=\dfrac{B\omega a^2}{2R}$

(b) Con $T=2\pi/\omega$, tu gráfico debe tener $-I_0$ entre $T/8$ y $T/4$, $+I_0$ entre $3T/8$ y $T/2$, y cero el resto del tiempo.

![La corriente vale −I0 entre T/8 y T/4, +I0 entre 3T/8 y T/2, y cero en los demás instantes.](em1-corriente.svg)

(c) $E=\dfrac{\pi B^2\omega a^4}{8R}$

(d) $\tau=\dfrac{B^2\omega a^4}{4R}$, perpendicular al disco y hacia dentro del plano de la figura: se opone al giro.

# solución

(a) Mientras la espira entra, el área dentro del campo es un sector de ángulo $\omega t'$, con $t'$ medido desde que el borde delantero cruza el límite:

$$\Phi=B\cdot\frac12a^2\omega t'$$

$$|\mathcal E|=\frac{d\Phi}{dt}=\frac12B\omega a^2$$

$$I_0=\frac{|\mathcal E|}R=\frac{B\omega a^2}{2R}$$

Al salir, el flujo disminuye al mismo ritmo y la corriente tiene el mismo módulo.

(b) **Tiempos.** El disco gira en sentido antihorario con período $T=2\pi/\omega$, y recorre $\pi/4$ en $T/8$.

- $t=T/8$: el borde delantero llega a $\pi/4$ y la espira empieza a entrar.
- $t=T/4$: el borde trasero llega a $\pi/4$. La espira está toda dentro.
- $t=3T/8$: el borde delantero llega a $3\pi/4$ y la espira empieza a salir.
- $t=T/2$: el borde trasero llega a $3\pi/4$. La espira está toda fuera.

**Signos.** Al entrar aumenta el flujo hacia dentro del plano. La corriente inducida se opone y crea un campo hacia fuera: es antihoraria, negativa. Al salir ocurre lo contrario y es horaria, positiva. Con la espira toda dentro, el flujo no cambia y no hay corriente.

![La corriente vale −I0 entre T/8 y T/4, +I0 entre 3T/8 y T/2, y cero en los demás instantes.](em1-corriente.svg)

(c) La corriente circula durante dos intervalos de $T/8$, en total $T/4=\pi/(2\omega)$:

$$E=I_0^2R\cdot\frac T4=\frac{B^2\omega^2a^4}{4R}\cdot\frac\pi{2\omega}$$

$$E=\frac{\pi B^2\omega a^4}{8R}$$

(d) **Qué lados aportan.** El lado trasero está fuera del campo. Sobre el arco la fuerza es radial y su torque es cero. Queda el lado delantero, de longitud $a$.

**Módulo.** Sobre un trozo $dr$ a distancia $r$ del centro actúa una fuerza $I_0B\,dr$, perpendicular al lado:

$$\tau=\int_0^ar\,I_0B\,dr=\frac12I_0Ba^2$$

$$\tau=\frac{B^2\omega a^4}{4R}$$

**Sentido.** La corriente es antihoraria, así que recorre el lado delantero del borde hacia el centro. Con $\vec B$ hacia dentro del plano, $I\,d\vec l\times\vec B$ apunta contra el movimiento. El torque es horario: el vector es perpendicular al disco y entra en el plano de la figura.

**Comprobación.** La potencia necesaria para mantener el giro, $\tau\omega=B^2\omega^2a^4/(4R)$, es igual a la disipada, $I_0^2R$.
