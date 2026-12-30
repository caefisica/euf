---
title: Lagrangiano con una fuerza central y un potencial en x
topics: [lagrange]
paper: true
---
# en
A particle of mass $m$ moves in three dimensions and its motion is described in terms of the spherical coordinates $r$, $\theta$, and $\varphi$. The particle is under the action of the force $\mathbf F_1(r)=-ar^3\hat r$ and the potential $V_2(x)=bx$, where $a$ and $b$ are positive constants.

Analyze the three statements below about this system and choose the correct alternative.

I. $\nabla\times\mathbf F_1=0$.

II. The Lagrangian of the particle is given by: $L=\frac12m(\dot r^2+r^2\dot\theta^2+r^2\sin^2\theta\,\dot\varphi^2)\allowbreak-\frac14ar^4-br\sin\theta\sin\varphi$.

III. The canonically conjugate momentum $p_\varphi=mr^2\sin^2\theta\,\dot\varphi$ is a constant of the motion.

- [x] Only the statement I is correct.
- [ ] Only the statement II is correct.
- [ ] Only the statement III is correct.
- [ ] Only statements I and II are correct.
- [ ] Only statements I and III are correct.

# es
Una partícula de masa $m$ se mueve en tres dimensiones y su movimiento se describe con las coordenadas esféricas $r$, $\theta$ y $\varphi$. Sobre ella actúan la fuerza $\mathbf F_1(r)=-ar^3\hat r$ y el potencial $V_2(x)=bx$, donde $a$ y $b$ son constantes positivas.

Analiza las tres afirmaciones sobre este sistema y elige la alternativa correcta.

I. $\nabla\times\mathbf F_1=0$.

II. El lagrangiano de la partícula es: $L=\frac12m(\dot r^2+r^2\dot\theta^2+r^2\sin^2\theta\,\dot\varphi^2)\allowbreak-\frac14ar^4-br\sin\theta\sin\varphi$.

III. El momento canónico conjugado $p_\varphi=mr^2\sin^2\theta\,\dot\varphi$ es una constante de movimiento.

- [x] Solo la afirmación I es correcta.
- [ ] Solo la afirmación II es correcta.
- [ ] Solo la afirmación III es correcta.
- [ ] Solo las afirmaciones I y II son correctas.
- [ ] Solo las afirmaciones I y III son correctas.

# pistas
1. ¿Qué cumple el rotacional de una fuerza central que solo depende de $r$?
2. Escribe $x$ en coordenadas esféricas y compáralo con el último término de la II.
3. $p_\varphi$ se conserva solo si $L$ no depende de $\varphi$.

# errores
1. En esféricas, $x=r\sin\theta\cos\varphi$. El término de la II, con $\sin\varphi$, corresponde a $y$. Además, la I es correcta.
2. El potencial $bx$ depende de $\varphi$, así que $\dot p_\varphi=-\partial V/\partial\varphi\neq0$.
3. La I es correcta, pero la II no: usa $\sin\varphi$ donde va $\cos\varphi$.
4. La I es correcta, pero la III no: $L$ depende de $\varphi$ por el potencial $bx$.

# solución
Revisamos cada afirmación con el potencial total escrito en coordenadas esféricas.

**Afirmación I.** $\mathbf F_1$ es central y solo depende de $r$, así que viene de un potencial:

$$V_1(r)=\int ar^3\,\dd r=\frac14ar^4,\quad\mathbf F_1=-\nabla V_1$$

El rotacional de un gradiente es cero. La afirmación es **correcta**.

**Afirmación II.** La energía cinética y $V_1$ están bien. Falta revisar $V_2=bx$. En esféricas,

$$x=r\sin\theta\cos\varphi\quad\Rightarrow\quad V_2=br\sin\theta\cos\varphi$$

La afirmación tiene $\sin\varphi$, que corresponde a $y$. Es **falsa**.

**Afirmación III.** La ecuación de Lagrange para $\varphi$ da

$$\dot p_\varphi=\frac{\partial L}{\partial\varphi}=br\sin\theta\sin\varphi$$

No es cero en general, así que $p_\varphi$ no se conserva. La afirmación es **falsa**.

**Comprobación.** $p_\varphi$ es la componente $z$ del momento angular. La fuerza de $V_2$ es $-b\hat x$ y su torque en $z$ es $xF_y-yF_x=by=br\sin\theta\sin\varphi$, lo mismo que antes. Se conserva la componente $x$, porque esa fuerza es paralela al eje $x$ y $\mathbf F_1$ no hace torque.
