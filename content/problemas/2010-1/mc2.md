---
title: Salto de altura como una barra que gira
topics: [cuerpo-rigido]
---

# pt

Atualmente, a totalidade dos atletas de alto nível de salto em altura utiliza uma técnica para o salto batizada de “Salto Fosbury”. Suponha que nesse salto o atleta possa ser aproximado por uma barra rígida de comprimento $\ell$, inclinada por um ângulo $\theta$ e movendo-se com uma velocidade $\nu_0$ para a direita conforme mostra a figura abaixo. No momento do “salto” essa barra começa a girar em torno do ponto **P**. A barra possui uma massa $m$ homogeneamente distribuída.

![À esquerda, a barra inclinada um ângulo θ desliza com velocidade v0 para um obstáculo no ponto P. À direita, a barra toca P e sua velocidade aponta para cima e para a direita](mc2-salto.svg)

(a) Calcule o momento de inércia da barra em relação à sua extremidade.

(b) A conservação de uma grandeza física permite que a barra obtenha uma componente vertical para a velocidade do seu centro de massa. Qual é essa grandeza física?

(c) Calcule a componente vertical $\nu_v$ da velocidade do seu centro de massa imediatamente após atingir o ponto **P**.

(d) Qual é a altura máxima atingida pelo seu centro de massa em relação ao solo.

# es

Hoy todos los atletas de alto nivel de salto de altura usan una técnica llamada “salto Fosbury”. Supón que en ese salto el atleta se puede aproximar por una barra rígida de longitud $\ell$, inclinada un ángulo $\theta$, que se mueve con velocidad $\nu_0$ hacia la derecha, como muestra la figura. En el momento del “salto”, esa barra empieza a girar alrededor del punto **P**. La barra tiene una masa $m$ distribuida de forma homogénea.

![A la izquierda, la barra inclinada un ángulo θ se desliza con velocidad v0 hacia un obstáculo en el punto P. A la derecha, la barra toca P y su velocidad apunta hacia arriba y a la derecha](mc2-salto.svg)

(a) Calcula el momento de inercia de la barra respecto a su extremo.

(b) La conservación de una magnitud física permite que la barra obtenga una componente vertical de la velocidad de su centro de masa. ¿Cuál es esa magnitud física?

(c) Calcula la componente vertical $\nu_v$ de la velocidad de su centro de masa inmediatamente después de llegar al punto **P**.

(d) ¿Cuál es la altura máxima que alcanza su centro de masa respecto al suelo?

# pistas

(a) Integra $r^2\,dm$ desde el extremo, con $dm=\dfrac m\ell\,dr$.

(b) La fuerza del choque actúa en **P**. ¿Respecto a qué punto no hace torque?

(c) Antes del choque, $L=m\nu_0$ por la altura del centro de masa. Después, $L=I\omega$.

(d) Supón que la barra despega justo después del choque. Desde ahí solo actúa el peso.

# resultados

(a) $I=\dfrac13m\ell^2$

(b) El momento angular respecto a **P**

(c) $\nu_v=\dfrac34\nu_0\sin\theta\cos\theta$

(d) Si la barra despega justo después del choque:

$$h=\frac\ell2\sin\theta+\frac{9\,\nu_0^2\sin^2\theta\cos^2\theta}{32g}$$

# solución

(a) **Momento de inercia.** Desde el extremo, $dm=\dfrac m\ell\,dr$:

$$I=\int_0^\ell r^2\,\frac m\ell\,dr=\frac13m\ell^2$$

(b) **Momento angular respecto a P.** Durante el choque el obstáculo ejerce una fuerza muy grande, pero aplicada en **P**: no hace torque respecto a ese punto. El torque del peso es finito y el choque dura casi nada, así que no alcanza a cambiar $L$.

Ni el momento lineal ni la energía se conservan: la fuerza en **P** cambia el primero y el choque disipa parte de la segunda.

(c) **Antes del choque.** El centro de masa está a una altura $\dfrac\ell2\sin\theta$ y la barra no gira:

$$L=m\nu_0\,\frac\ell2\sin\theta$$

**Después.** La barra gira alrededor de **P**:

$$L=I\omega=\frac13m\ell^2\omega$$

**Se igualan.**

$$\omega=\frac{3\nu_0\sin\theta}{2\ell}$$

**Velocidad del centro de masa.** Está a $\ell/2$ de **P**:

$$\nu=\omega\,\frac\ell2=\frac34\nu_0\sin\theta$$

Es perpendicular a la barra, así que forma un ángulo $\theta$ con la vertical:

$$\nu_v=\nu\cos\theta=\frac34\nu_0\sin\theta\cos\theta$$

(d) **Despegue.** El atleta salta: se toma que la barra deja el suelo justo después del choque. Desde ahí el centro de masa se mueve como un proyectil, con altura inicial $\dfrac\ell2\sin\theta$ y velocidad vertical $\nu_v$:

$$h=\frac\ell2\sin\theta+\frac{\nu_v^2}{2g}$$

$$h=\frac\ell2\sin\theta+\frac{9\,\nu_0^2\sin^2\theta\cos^2\theta}{32g}$$

**Cuál ángulo conviene.** $\nu_v$ es máxima con $\theta=45°$, donde vale $\dfrac38\nu_0$.
