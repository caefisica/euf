---
title: Energía en un capacitor de placas circulares
topics: [maxwell]
---

# pt

Um capacitor de placas planas paralelas é formado por dois discos circulares de raio $a$, separados entre si de uma distância $d\ll a$, no vácuo. As placas estão ligadas a um gerador de corrente alternada de frequência $\omega$, que produz uma carga uniforme na placa do capacitor, dada por $q(t)=q_0\sin(\omega t)$. São desprezados efeitos de borda. Supondo baixas frequências, de forma que $\omega a/c\ll1$ (onde $c=1/\sqrt{\mu_0\epsilon_0}$ é a velocidade da luz), o campo elétrico $\vec E$ entre as placas pode ser considerado uniforme. Considere um sistema de coordenadas cilíndricas, $(r,\theta,z)$, com eixo $z$ passando pelo centro das placas, conforme indicado na figura.

![Capacitor de discos horizontais de raio a, separados por d e ligados a um gerador. O eixo z passa pelo centro, para cima, e r é a distância ao eixo](em2-capacitor.svg)

(a) Calcule a expressão para o campo elétrico $\vec E$ entre as placas.

(b) Calcule o campo magnético $\vec B$, em função do raio $r$, na região entre as placas do capacitor.

(c) Calcule o vetor de Poynting $\vec S=(\vec E\times\vec B)/\mu_0$.

(d) Usando a aproximação de baixas frequências, mostre que é satisfeita a conservação de energia, expressa pela condição $\nabla\cdot\vec S+\partial u/\partial t=0$, onde $u=\frac12(\epsilon_0\vec E^2+\vec B^2/\mu_0)$ é a densidade de energia contida no campo eletromagnético.

# es

Un capacitor de placas planas paralelas está formado por dos discos circulares de radio $a$, separados por una distancia $d\ll a$, en el vacío. Las placas están conectadas a un generador de corriente alterna de frecuencia $\omega$, que produce una carga uniforme en la placa del capacitor, dada por $q(t)=q_0\sin(\omega t)$. Se desprecian los efectos de borde. Con bajas frecuencias, de modo que $\omega a/c\ll1$ (donde $c=1/\sqrt{\mu_0\epsilon_0}$ es la velocidad de la luz), el campo eléctrico $\vec E$ entre las placas puede considerarse uniforme. Considera un sistema de coordenadas cilíndricas, $(r,\theta,z)$, con el eje $z$ por el centro de las placas, como indica la figura.

![Capacitor de discos horizontales de radio a, separados por d y conectados a un generador. El eje z pasa por el centro, hacia arriba, y r es la distancia al eje](em2-capacitor.svg)

(a) Calcula la expresión del campo eléctrico $\vec E$ entre las placas.

(b) Calcula el campo magnético $\vec B$, en función del radio $r$, en la región entre las placas del capacitor.

(c) Calcula el vector de Poynting $\vec S=(\vec E\times\vec B)/\mu_0$.

(d) Con la aproximación de bajas frecuencias, muestra que se cumple la conservación de la energía, expresada por la condición $\nabla\cdot\vec S+\partial u/\partial t=0$, donde $u=\frac12(\epsilon_0\vec E^2+\vec B^2/\mu_0)$ es la densidad de energía contenida en el campo electromagnético.

# pistas

(a) Usa la ley de Gauss con la densidad $q/\pi a^2$. Elige qué placa tiene la carga $q$.

(b) Entre las placas no hay corriente, solo corriente de desplazamiento. Aplica la ley de Ampère-Maxwell a un círculo de radio $r$.

(c) $\hat z\times\hat\theta=-\hat r$.

(d) En cilíndricas, $\nabla\cdot\vec S=\dfrac1r\dfrac{\partial(rS_r)}{\partial r}$. Compara el tamaño de las dos partes de $u$.

# resultados

(a) $\vec E=\dfrac{q_0\sin(\omega t)}{\pi\epsilon_0a^2}\,\hat z$, si $q$ es la carga de la placa inferior. Si es la superior, cambian los signos de $\vec E$ y $\vec B$.

(b) $\vec B=\dfrac{\mu_0q_0\omega r\cos(\omega t)}{2\pi a^2}\,\hat\theta$

(c) $\vec S=-\dfrac{q_0^2\,\omega\,r\sin(\omega t)\cos(\omega t)}{2\pi^2\epsilon_0a^4}\,\hat r$

(d) Tu respuesta debe incluir:

- $\nabla\cdot\vec S=-\dfrac{q_0^2\,\omega\sin(\omega t)\cos(\omega t)}{\pi^2\epsilon_0a^4}$
- Que la energía magnética se desprecia, porque es menor que la eléctrica en un factor del orden de $(\omega a/c)^2$.

# solución

(a) **Ley de Gauss.** Sea $q(t)$ la carga de la placa inferior. La superior tiene $-q(t)$, y el campo va hacia arriba:

$$\vec E=\frac{q}{\epsilon_0\pi a^2}\,\hat z=\frac{q_0\sin(\omega t)}{\pi\epsilon_0a^2}\,\hat z$$

(b) **Ley de Ampère-Maxwell.** En un círculo de radio $r<a$ entre las placas no hay corriente de conducción:

$$B\cdot2\pi r=\mu_0\epsilon_0\,\pi r^2\,\frac{\partial E}{\partial t}$$

**Derivada.**

$$\frac{\partial E}{\partial t}=\frac{q_0\omega\cos(\omega t)}{\pi\epsilon_0a^2}$$

$$\vec B=\frac{\mu_0q_0\omega r\cos(\omega t)}{2\pi a^2}\,\hat\theta$$

(c) Con $\hat z\times\hat\theta=-\hat r$:

$$\vec S=-\frac{E\,B}{\mu_0}\,\hat r$$

$$\vec S=-\frac{q_0^2\,\omega\,r\sin(\omega t)\cos(\omega t)}{2\pi^2\epsilon_0a^4}\,\hat r$$

Cuando la carga aumenta, $\sin(\omega t)\cos(\omega t)>0$ y la energía entra al capacitor por el borde. Cuando disminuye, sale.

(d) **Divergencia.** $rS_r$ es proporcional a $r^2$:

$$\nabla\cdot\vec S=\frac1r\frac{\partial(rS_r)}{\partial r}=-\frac{q_0^2\,\omega\sin(\omega t)\cos(\omega t)}{\pi^2\epsilon_0a^4}$$

**Energía eléctrica.**

$$u_E=\frac{\epsilon_0E^2}2=\frac{q_0^2\sin^2(\omega t)}{2\pi^2\epsilon_0a^4}$$

$$\frac{\partial u_E}{\partial t}=\frac{q_0^2\,\omega\sin(\omega t)\cos(\omega t)}{\pi^2\epsilon_0a^4}$$

**Energía magnética.**

$$u_B=\frac{B^2}{2\mu_0}=\frac{\mu_0q_0^2\omega^2r^2\cos^2(\omega t)}{8\pi^2a^4}$$

$$\frac{\partial u_B}{\partial t}=-\frac{\mu_0q_0^2\omega^3r^2\sin(\omega t)\cos(\omega t)}{4\pi^2a^4}$$

**Comparación.** Con $\mu_0\epsilon_0=1/c^2$:

$$\bigg|\frac{\partial u_B/\partial t}{\partial u_E/\partial t}\bigg|=\frac{\mu_0\epsilon_0\,\omega^2r^2}4=\bigg(\frac{\omega r}{2c}\bigg)^2\ll1$$

A bajas frecuencias queda solo $u_E$:

$$\nabla\cdot\vec S+\frac{\partial u}{\partial t}\approx\nabla\cdot\vec S+\frac{\partial u_E}{\partial t}=0$$
