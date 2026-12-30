---
title: Cuerpo celeste desviado a una órbita circular
topics: [gravitacion]
---

# pt

Um corpo celeste de massa $m$ se aproxima do Sol (massa $M\gg m$) seguindo uma trajetória hiperbólica e quando está a uma distância $r_0$ dele, a sua velocidade é $v_0$ e faz um ângulo de 30° com o raio vetor ao Sol.

(a) Calcule o momento angular $L$ e a energia $E$ desse corpo celeste.

(b) Determine a distância $r_p$ de máxima aproximação do corpo celeste ao Sol, expressando o seu resultado em termos de $L$ e $E$.

(c) Quando o corpo celeste atinge a distância $r_p$ de máxima aproximação, sofre um choque com um pequeno asteróide de tal maneira que sua massa não varia, porém ele passa a descrever órbita circular de raio $r_p$ no mesmo plano da órbita anterior. Calcule a nova energia e o novo momento angular do corpo celeste após a colisão, expressando o seu resultado em termos de $r_p$.

# es

Un cuerpo celeste de masa $m$ se acerca al Sol (masa $M\gg m$) en una trayectoria hiperbólica y, cuando está a una distancia $r_0$ de él, su velocidad es $v_0$ y forma un ángulo de 30° con el radio vector al Sol.

(a) Calcula el momento angular $L$ y la energía $E$ de ese cuerpo celeste.

(b) Determina la distancia $r_p$ de máxima aproximación del cuerpo celeste al Sol y expresa tu resultado en términos de $L$ y $E$.

(c) Cuando el cuerpo celeste llega a la distancia $r_p$ de máxima aproximación, choca con un pequeño asteroide de tal manera que su masa no varía, pero pasa a describir una órbita circular de radio $r_p$ en el mismo plano de la órbita anterior. Calcula la nueva energía y el nuevo momento angular del cuerpo celeste después de la colisión y expresa tu resultado en términos de $r_p$.

# pistas

(a) $L=mrv\sin\alpha$, con $\alpha$ el ángulo entre $\vec r$ y $\vec v$.

(b) En el punto más cercano la velocidad no tiene parte radial. Escribe $E$ con $L$ y $r_p$. Queda una ecuación de segundo grado.

(c) En una órbita circular, la gravedad es la fuerza centrípeta.

# resultados

(a) $L=\dfrac{mr_0v_0}2$ y $E=\dfrac{mv_0^2}2-\dfrac{GMm}{r_0}$

(b) $r_p=\dfrac{GMm}{2E}\bigg[\sqrt{1+\dfrac{2EL^2}{G^2M^2m^3}}-1\bigg]$

(c) $E'=-\dfrac{GMm}{2r_p}$ y $L'=m\sqrt{GMr_p}$

# solución

(a) **Momento angular.** Con 30° entre $\vec r_0$ y $\vec v_0$:

$$L=mr_0v_0\sin30°=\frac{mr_0v_0}2$$

**Energía.**

$$E=\frac{mv_0^2}2-\frac{GMm}{r_0}$$

Las dos se conservan. Como la trayectoria es hiperbólica, $E>0$.

(b) **Punto más cercano.** Ahí $\dot r=0$ y $L=mr_pv_p$:

$$E=\frac{mv_p^2}2-\frac{GMm}{r_p}=\frac{L^2}{2mr_p^2}-\frac{GMm}{r_p}$$

**Ecuación de segundo grado.** Se multiplica por $r_p^2$:

$$E\,r_p^2+GMm\,r_p-\frac{L^2}{2m}=0$$

$$r_p=\frac{-GMm\pm\sqrt{G^2M^2m^2+2EL^2/m}}{2E}$$

**Signo.** $r_p>0$ exige el signo $+$. Se saca $GMm$ como factor común:

$$r_p=\frac{GMm}{2E}\bigg[\sqrt{1+\frac{2EL^2}{G^2M^2m^3}}-1\bigg]$$

(c) **Órbita circular.**

$$\frac{mv'^2}{r_p}=\frac{GMm}{r_p^2}\;\Rightarrow\;v'^2=\frac{GM}{r_p}$$

**Energía.**

$$E'=\frac{mv'^2}2-\frac{GMm}{r_p}=-\frac{GMm}{2r_p}$$

**Momento angular.**

$$L'=mr_pv'=m\sqrt{GMr_p}$$

$E'<0<E$: el choque frenó al cuerpo, que quedó ligado al Sol.
