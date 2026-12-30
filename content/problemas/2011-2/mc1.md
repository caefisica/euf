---
title: Dos esferas que se acercan mientras giran
topics: [cuerpo-rigido]
---

# pt

Duas esferas ocas, ambas de massa $M$ e raio $R$, que estão girando em torno do centro de massa (CM) do sistema com um período inicial $T_0$, são mantidas distantes $d_0=8R$ uma da outra por um fio ideal que passa pelos respectivos centros, conforme ilustra a figura abaixo. Num dado instante um motor, colocado dentro de uma das esferas, começa a enrolar o fio lentamente, aproximando uma esfera da outra. Considere que o momento de inércia do motor seja desprezível quando comparado ao das esferas. Desconsidere efeitos da gravidade e expresse todos os seus resultados em termos de $M$, $R$ e $T_0$. Dado: o momento de inércia da casca esférica em relação a um eixo que passa pelo seu centro é $\frac23MR^2$.

![Duas esferas de massa M e raio R unidas por um fio. Os centros estão a uma distância d0 e o conjunto gira em torno do ponto médio, CM](mc1-esferas.svg)

(a) Determine o momento angular desse sistema em relação ao seu centro de massa, antes do motor ser ligado.

(b) Calcule a velocidade angular de rotação, $\omega_f$, no instante em que uma esfera encosta-se à outra.

(c) Calcule a variação da energia cinética do sistema até esse instante.

(d) Qual foi o trabalho realizado pelo motor para fazer com que as esferas se encostem?

# es

Dos esferas huecas, ambas de masa $M$ y radio $R$, que giran alrededor del centro de masa (CM) del sistema con un periodo inicial $T_0$, se mantienen a una distancia $d_0=8R$ una de la otra con un hilo ideal que pasa por sus centros, como ilustra la figura. En cierto instante un motor, colocado dentro de una de las esferas, empieza a enrollar el hilo lentamente y acerca una esfera a la otra. Considera que el momento de inercia del motor es despreciable comparado con el de las esferas. No consideres los efectos de la gravedad y expresa todos tus resultados en términos de $M$, $R$ y $T_0$. Dato: el momento de inercia de la cáscara esférica respecto a un eje que pasa por su centro es $\frac23MR^2$.

![Dos esferas de masa M y radio R unidas por un hilo. Los centros están a una distancia d0 y el conjunto gira alrededor del punto medio, CM](mc1-esferas.svg)

(a) Determina el momento angular de este sistema respecto a su centro de masa, antes de encender el motor.

(b) Calcula la velocidad angular de rotación, $\omega_f$, en el instante en que una esfera toca a la otra.

(c) Calcula la variación de la energía cinética del sistema hasta ese instante.

(d) ¿Cuál fue el trabajo realizado por el motor para hacer que las esferas se toquen?

# pistas

(a) Usa el teorema de los ejes paralelos. ¿A qué distancia del CM está cada centro?

(b) No hay torque externo. Cuando se tocan, los centros están a una distancia $2R$.

(c) $K=\dfrac{L\omega}2$, con el mismo $L$ antes y después.

(d) Solo el motor entrega energía al sistema.

# resultados

(a) $L=\dfrac{200\pi}3\,\dfrac{MR^2}{T_0}$

(b) $\omega_f=\dfrac{20\pi}{T_0}$, diez veces la inicial

(c) $\Delta K=\dfrac{600\pi^2MR^2}{T_0^2}$

(d) $W=\dfrac{600\pi^2MR^2}{T_0^2}$

# solución

(a) **Momento de inercia.** Cada centro está a $d_0/2=4R$ del CM. Por ejes paralelos:

$$I_0=2\bigg[\frac23MR^2+M(4R)^2\bigg]=\frac{100}3MR^2$$

**Momento angular.** Con $\omega_0=2\pi/T_0$:

$$L=I_0\omega_0=\frac{200\pi}3\,\frac{MR^2}{T_0}$$

(b) **Al tocarse.** Cada centro queda a una distancia $R$ del CM:

$$I_f=2\bigg[\frac23MR^2+MR^2\bigg]=\frac{10}3MR^2$$

**Conservación.** No hay torque externo, así que $I_0\omega_0=I_f\omega_f$:

$$\omega_f=\frac{I_0}{I_f}\,\omega_0=10\,\omega_0=\frac{20\pi}{T_0}$$

(c) **Energía cinética.** Con $K=\frac12I\omega^2=\frac12L\omega$:

$$\Delta K=\frac L2(\omega_f-\omega_0)=\frac12\cdot\frac{200\pi}3\frac{MR^2}{T_0}\cdot\frac{18\pi}{T_0}$$

$$\Delta K=\frac{600\pi^2MR^2}{T_0^2}$$

Como el hilo se enrolla lentamente, la velocidad radial no cuenta.

(d) **Trabajo y energía.** No hay fuerzas externas que hagan trabajo ni gravedad. Todo el aumento viene del motor:

$$W=\Delta K=\frac{600\pi^2MR^2}{T_0^2}$$
