---
title: Un carro en una curva con peralte
topics: [newton]
---

# pt

Um carro se move numa pista circular inclinada de um ângulo $\theta$ em relação à horizontal. A figura abaixo mostra o plano transversal ao movimento do carro. O módulo da aceleração da gravidade é $g$.

![Carro visto por trás sobre uma pista que sobe para a direita com um ângulo θ em relação à horizontal.](mc1-pista.svg)

(a) Indique esquematicamente todas as forças que atuam no carro, se o atrito for desprezível.

(b) Ainda desprezando o atrito, encontre o módulo da velocidade com a qual o carro se move, se ele descreve um círculo de raio $R$.

(c) **A partir deste item, considere que haja atrito entre os pneus do carro e a pista e que o coeficiente de atrito estático seja $\mu$.** Se o carro se move com a velocidade máxima possível sem derrapar, indique esquematicamente todas as forças que atuam no carro.

(d) Qual é o módulo da velocidade máxima com a qual o carro é capaz de fazer a curva de raio $R$ sem derrapar?

(e) Suponha agora que $\sin\theta>\mu\cos\theta$ e que o carro se mova bem mais lentamente. Indique esquematicamente todas as forças que atuam no carro nesse caso. Determine a velocidade mínima com a qual o carro consegue descrever o círculo de raio $R$ sem derrapar.

# es

Un carro se mueve por una pista circular inclinada un ángulo $\theta$ respecto a la horizontal. La figura muestra el plano transversal al movimiento del carro. El módulo de la aceleración de la gravedad es $g$.

![Carro visto por detrás sobre una pista que sube hacia la derecha con un ángulo θ respecto a la horizontal.](mc1-pista.svg)

(a) Dibuja un esquema con todas las fuerzas que actúan sobre el carro si la fricción es despreciable.

(b) También sin fricción, halla el módulo de la velocidad del carro si describe un círculo de radio $R$.

(c) **Desde esta parte, hay fricción entre las llantas del carro y la pista, con coeficiente de fricción estática $\mu$.** Si el carro va a la velocidad máxima posible sin derrapar, dibuja un esquema con todas las fuerzas que actúan sobre él.

(d) ¿Cuál es el módulo de la velocidad máxima con la que el carro puede tomar la curva de radio $R$ sin derrapar?

(e) Ahora supón que $\sin\theta>\mu\cos\theta$ y que el carro va mucho más lento. Dibuja un esquema con todas las fuerzas que actúan sobre el carro en este caso. Determina la velocidad mínima con la que puede describir el círculo de radio $R$ sin derrapar.

# pistas

(a) Sin fricción, la pista solo puede empujar en dirección perpendicular a su superficie.

(b) La aceleración es horizontal, no paralela a la pista. ¿Qué componente de la normal apunta al centro?

(c) Si el carro va muy rápido, ¿hacia dónde tiende a deslizarse? La fricción se opone.

(d) En el límite, la fricción vale $\mu N$. Escribe las ecuaciones en horizontal y en vertical.

(e) Si va muy lento, el carro tiende a bajar por la pista. ¿Qué signo cambia en las ecuaciones de (d)?

# resultados

(a) Tu esquema debe tener solo dos fuerzas: el peso, vertical, y la normal, perpendicular a la pista.

![El peso mg apunta hacia abajo y la normal N, perpendicular a la pista, hacia arriba y a la izquierda.](mc1-sin-friccion.svg)

(b) $v=\sqrt{gR\tan\theta}$

(c) Tu esquema debe tener el peso, la normal y la fricción, que apunta hacia abajo a lo largo de la pista.

![El peso mg apunta hacia abajo, la normal N es perpendicular a la pista y la fricción f apunta hacia abajo a lo largo de la pista.](mc1-maxima.svg)

(d) $v_\text{máx}=\sqrt{gR\,\dfrac{\sin\theta+\mu\cos\theta}{\cos\theta-\mu\sin\theta}}$, si $\mu\tan\theta<1$.

(e) La fricción apunta ahora hacia arriba a lo largo de la pista.

![El peso mg apunta hacia abajo, la normal N es perpendicular a la pista y la fricción f apunta hacia arriba a lo largo de la pista.](mc1-minima.svg)

$$v_\text{mín}=\sqrt{gR\,\frac{\sin\theta-\mu\cos\theta}{\cos\theta+\mu\sin\theta}}$$

# solución

(a) Sobre el carro actúan el peso $mg$, hacia abajo, y la normal $N$, perpendicular a la pista. La fuerza centrípeta no se dibuja aparte: es la suma de estas dos.

![El peso mg apunta hacia abajo y la normal N, perpendicular a la pista, hacia arriba y a la izquierda.](mc1-sin-friccion.svg)

(b) **Vertical.** El carro no sube ni baja, así que las fuerzas verticales se anulan:

$$N\cos\theta=mg$$

**Horizontal.** La componente horizontal de la normal apunta al centro del círculo:

$$N\sin\theta=\frac{mv^2}R$$

Dividimos la segunda ecuación entre la primera:

$$\tan\theta=\frac{v^2}{gR}$$

$$v=\sqrt{gR\tan\theta}$$

(c) A más velocidad que en (b), la normal no basta para mantener el carro en el círculo, y este tiende a deslizarse hacia afuera, pista arriba. La fricción estática se opone: apunta pista abajo.

![El peso mg apunta hacia abajo, la normal N es perpendicular a la pista y la fricción f apunta hacia abajo a lo largo de la pista.](mc1-maxima.svg)

(d) A la velocidad máxima, la fricción llega a su límite, $f=\mu N$.

**Vertical.** La fricción tira hacia abajo:

$$N\cos\theta-\mu N\sin\theta=mg$$

**Horizontal.** La fricción ayuda a la normal a apuntar hacia el centro:

$$N\sin\theta+\mu N\cos\theta=\frac{mv_\text{máx}^2}R$$

Dividimos la segunda ecuación entre la primera. $N$ y $m$ se cancelan:

$$\frac{\sin\theta+\mu\cos\theta}{\cos\theta-\mu\sin\theta}=\frac{v_\text{máx}^2}{gR}$$

$$v_\text{máx}=\sqrt{gR\,\frac{\sin\theta+\mu\cos\theta}{\cos\theta-\mu\sin\theta}}$$

**Comprobación.** Con $\mu=0$ queda el resultado de (b). Si $\mu\tan\theta\ge1$, el denominador no es positivo: el carro no derrapa a ninguna velocidad.

(e) **Fuerzas.** A menos velocidad que en (b), el carro tiende a deslizarse pista abajo. La condición $\sin\theta>\mu\cos\theta$ dice que, en reposo, la fricción no alcanzaría para sostenerlo. La fricción apunta pista arriba:

![El peso mg apunta hacia abajo, la normal N es perpendicular a la pista y la fricción f apunta hacia arriba a lo largo de la pista.](mc1-minima.svg)

**Velocidad mínima.** Otra vez $f=\mu N$, pero la fricción cambia de signo en las dos ecuaciones:

$$N\cos\theta+\mu N\sin\theta=mg$$

$$N\sin\theta-\mu N\cos\theta=\frac{mv_\text{mín}^2}R$$

Dividimos la segunda entre la primera:

$$v_\text{mín}=\sqrt{gR\,\frac{\sin\theta-\mu\cos\theta}{\cos\theta+\mu\sin\theta}}$$
