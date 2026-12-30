---
title: Esfera que rueda por un plano inclinado
topics: [cuerpo-rigido, newton]
---

# pt

Uma esfera de bronze sólida de massa $m$ e raio $r$ rola sem deslizar ao longo de um plano inclinado após ser solta do repouso de uma altura $h$. O momento de inércia da esfera em relação a um eixo que passa pelo seu centro é $I=2mr^2/5$ e a aceleração da gravidade é $g$. O plano inclinado forma um ângulo $\theta$ com a horizontal, como mostra a figura.

![Uma esfera no alto de um plano inclinado de altura h, que forma um ângulo θ com a horizontal.](mc1-plano.svg)

(a) Há atrito entre a esfera e o plano inclinado? Como você chegou a essa conclusão?

(b) Há conservação de energia mecânica? Justifique sua resposta levando em consideração o respondido no item (a).

(c) Utilizando considerações de energia, determine a velocidade com que a esfera atinge a base do plano inclinado.

(d) Obtenha a velocidade na base do plano inclinado já calculada no item (c) utilizando agora considerações de dinâmica (ou seja, aplicando a segunda lei de Newton).

# es

Una esfera sólida de bronce de masa $m$ y radio $r$ rueda sin deslizar por un plano inclinado después de soltarse del reposo desde una altura $h$. El momento de inercia de la esfera respecto a un eje que pasa por su centro es $I=2mr^2/5$ y la aceleración de la gravedad es $g$. El plano inclinado forma un ángulo $\theta$ con la horizontal, como muestra la figura.

![Una esfera en lo alto de un plano inclinado de altura h, que forma un ángulo θ con la horizontal.](mc1-plano.svg)

(a) ¿Hay fricción entre la esfera y el plano inclinado? ¿Cómo llegaste a esa conclusión?

(b) ¿Se conserva la energía mecánica? Justifica tu respuesta teniendo en cuenta lo que respondiste en (a).

(c) Con consideraciones de energía, determina la velocidad con que la esfera llega a la base del plano inclinado.

(d) Obtén la velocidad en la base del plano inclinado, ya calculada en (c), ahora con consideraciones de dinámica (es decir, aplicando la segunda ley de Newton).

# pistas

(a) La esfera empieza en reposo y termina girando. ¿Qué fuerza puede hacer torque respecto a su centro?

(b) ¿Qué velocidad tiene el punto de la esfera que toca el plano?

(c) Al llegar abajo, la esfera se traslada y además gira. Rodar sin deslizar relaciona las dos velocidades.

(d) Escribe una ecuación para la traslación y otra para el giro. La fricción aparece en las dos.

# resultados

(a) Sí. Tu respuesta debe decir que la fricción es la única fuerza con torque respecto al centro, y sin torque la esfera no empezaría a girar.

(b) Sí. Tu respuesta debe decir que la fricción es estática y no hace trabajo, porque el punto de contacto tiene velocidad nula.

(c) $v=\sqrt{\dfrac{10}{7}gh}$

(d) $a=\dfrac57g\sin\theta$, que lleva otra vez a $v=\sqrt{\dfrac{10}{7}gh}$

# solución

(a) Sobre la esfera actúan tres fuerzas: el peso, la normal y, si existe, la fricción.

El peso se aplica en el centro, así que no hace torque respecto a él. La normal apunta hacia el centro, así que tampoco.

La esfera parte del reposo y rueda sin deslizar: su velocidad angular $\omega=v/r$ crece mientras baja. Para que crezca hace falta un torque, y solo la fricción puede darlo. Por lo tanto, **hay fricción**, y apunta hacia arriba del plano.

(b) El punto de la esfera que toca el plano tiene dos velocidades: $v$ hacia abajo del plano, por la traslación, y $\omega r$ hacia arriba, por el giro. Al rodar sin deslizar, $v=\omega r$ y se cancelan.

Ese punto está en reposo en cada instante, así que la fricción es estática. Su potencia es la fuerza por la velocidad del punto donde se aplica, que es cero, y no hace trabajo.

La normal tampoco hace trabajo, porque es perpendicular al movimiento. Solo trabaja el peso, que es conservativo. Por lo tanto, **la energía mecánica se conserva**.

(c) Tomamos la energía potencial igual a cero en la base. Al inicio la esfera está en reposo a una altura $h$:

$$E_i=mgh$$

En la base tiene energía de traslación y de giro:

$$E_f=\frac12mv^2+\frac12I\omega^2$$

Rodar sin deslizar da $\omega=v/r$. Con $I=\frac25mr^2$:

$$E_f=\frac12mv^2+\frac12\cdot\frac25mr^2\cdot\frac{v^2}{r^2}=\frac12mv^2+\frac15mv^2=\frac7{10}mv^2$$

Como la energía se conserva, $E_i=E_f$:

$$mgh=\frac7{10}mv^2\Rightarrow v=\sqrt{\frac{10}{7}gh}$$

(d) Sea $f$ la fricción y $a$ la aceleración del centro, positiva hacia abajo del plano.

**Traslación.** A lo largo del plano actúan la componente del peso y la fricción:

$$mg\sin\theta-f=ma$$

**Giro.** Solo la fricción hace torque respecto al centro, con brazo $r$:

$$fr=I\alpha=\frac25mr^2\alpha$$

Al derivar $v=\omega r$ respecto al tiempo queda $a=\alpha r$. Entonces:

$$f=\frac25mr\alpha=\frac25ma$$

**Aceleración.** Ponemos esta fricción en la primera ecuación:

$$mg\sin\theta=ma+\frac25ma=\frac75ma\Rightarrow a=\frac57g\sin\theta$$

**Velocidad.** La aceleración es constante y la esfera recorre $d=h/\sin\theta$ desde el reposo:

$$v^2=2ad=2\cdot\frac57g\sin\theta\cdot\frac h{\sin\theta}=\frac{10}{7}gh$$

Es la misma velocidad que en (c), y no depende de $\theta$, $m$ ni $r$.
