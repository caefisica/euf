---
title: Capacitancia e inductancia de un cable coaxial
topics: [electrostatica, induccion]
---

# pt

Um guia de ondas muito usado em laboratórios é o cabo coaxial. Ele consiste de um fio condutor interno rodeado por um isolante (branco) dentro de uma malha condutora, protegida por um encapamento isolante (preto), como mostrado na foto da esquerda. Ele pode ser modelado como um fio metálico interno de raio $a$ dentro de um dielétrico com permissividade elétrica $\epsilon$ e permeabilidade magnética $\mu$ e uma casca metálica cilíndrica de raio interno $b$, como indicado na figura da direita. A corrente percorre o fio interno numa direção e a casca cilíndrica na direção contrária.

![À esquerda, cabo coaxial com as camadas à vista: fio, isolante, malha e capa. À direita, o modelo: fio de raio a no eixo z dentro de uma casca de raio interno b.](em2-cable.svg)

(a) Use a simetria do problema e a lei de Gauss para obter a capacitância por unidade de comprimento do cabo em termos de $\epsilon$, $\mu$, $a$ e $b$.

(b) Use a simetria do problema e a lei de Ampère para obter a auto-indutância por unidade de comprimento do cabo em termos de $\epsilon$, $\mu$, $a$ e $b$. Dica: calcule a energia armazenada no campo magnético em um comprimento finito do cabo e iguale o resultado a $LI^2/2$, onde $L$ é a auto-indutância e $I$ é a corrente pelo cabo.

# es

El cable coaxial es una guía de ondas muy usada en los laboratorios. Consiste en un hilo conductor interno rodeado por un aislante (blanco), dentro de una malla conductora protegida por una cubierta aislante (negra), como muestra la imagen de la izquierda. Se puede modelar como un hilo metálico interno de radio $a$ dentro de un dieléctrico con permitividad eléctrica $\epsilon$ y permeabilidad magnética $\mu$, y una cáscara metálica cilíndrica de radio interno $b$, como indica la figura de la derecha. La corriente recorre el hilo interno en un sentido y la cáscara en el sentido contrario.

![A la izquierda, cable coaxial con las capas a la vista: hilo, aislante, malla y cubierta. A la derecha, el modelo: hilo de radio a en el eje z dentro de una cáscara de radio interno b.](em2-cable.svg)

(a) Usa la simetría del problema y la ley de Gauss para obtener la capacitancia por unidad de longitud del cable en términos de $\epsilon$, $\mu$, $a$ y $b$.

(b) Usa la simetría del problema y la ley de Ampère para obtener la autoinductancia por unidad de longitud del cable en términos de $\epsilon$, $\mu$, $a$ y $b$. Sugerencia: calcula la energía almacenada en el campo magnético en una longitud finita del cable e iguala el resultado a $LI^2/2$, donde $L$ es la autoinductancia e $I$ es la corriente del cable.

# pistas

(a) Pon una carga $\lambda$ por unidad de longitud en el hilo y $-\lambda$ en la cáscara. Halla $E(r)$ e integra para obtener el voltaje.

(b) Entre los conductores el campo es el de un hilo recto. La densidad de energía es $B^2/(2\mu)$.

# resultados

(a) $\dfrac{C}{\ell}=\dfrac{2\pi\epsilon}{\ln(b/a)}$

(b) $\dfrac{L}{\ell}=\dfrac{\mu}{2\pi}\ln\dfrac ba$, con la corriente en la superficie del hilo.

# solución

(a) **Campo.** El hilo lleva una carga $\lambda$ por unidad de longitud y la cáscara, $-\lambda$. Por simetría el campo es radial y solo depende de $r$. En un cilindro de radio $r$ y longitud $\ell$, con $a<r<b$:

$$\epsilon E\,2\pi r\ell=\lambda\ell\;\Rightarrow\;E=\frac{\lambda}{2\pi\epsilon r}$$

**Voltaje.**

$$V=\int_a^bE\,dr=\frac{\lambda}{2\pi\epsilon}\ln\frac ba$$

**Capacitancia.** La carga en una longitud $\ell$ es $\lambda\ell$:

$$\frac C\ell=\frac{\lambda}{V}=\frac{2\pi\epsilon}{\ln(b/a)}$$

(b) **Campo.** Por simetría las líneas de $\mathbf B$ son círculos alrededor del eje. Para $a<r<b$, el círculo solo encierra la corriente del hilo:

$$B\,2\pi r=\mu I\;\Rightarrow\;B=\frac{\mu I}{2\pi r}$$

Fuera del cable la corriente encerrada es $I-I=0$ y no hay campo. Suponemos que la corriente va por la superficie del hilo, como ocurre a alta frecuencia: dentro del hilo tampoco hay campo.

**Energía.** En una longitud $\ell$, con $dV=2\pi r\ell\,dr$:

$$U=\int_a^b\frac{B^2}{2\mu}\,2\pi r\ell\,dr$$

$$U=\frac{\mu I^2\ell}{4\pi}\int_a^b\frac{dr}{r}=\frac{\mu I^2\ell}{4\pi}\ln\frac ba$$

**Inductancia.** Igualamos a $LI^2/2$:

$$\frac L\ell=\frac{\mu}{2\pi}\ln\frac ba$$

**Comprobación.** El producto de los dos resultados es $\epsilon\mu$, sin depender de la geometría. Por eso las ondas viajan por el cable a $1/\sqrt{\epsilon\mu}$, la velocidad de la luz en el dieléctrico.
