---
title: Momento angular de un proyectil
topics: [newton]
---

# pt

Uma partícula de massa $m$ movimenta-se num plano vertical (plano $xz$, sendo $x$ a direção horizontal e $z$ a direção vertical) sob a ação da força gravitacional $\mathbf F_g=m\mathbf g=-mg\hat{\mathbf z}$, onde $g$ é a aceleração da gravidade. No instante inicial $t=0$, a partícula está na origem e sua velocidade é $\mathbf v_0=(v_0\cos\theta)\hat{\mathbf x}+(v_0\sin\theta)\hat{\mathbf z}$, onde $v_0>0$ e $0<\theta<\pi/4$.

(a) Escreva as equações de movimento para as componentes $x$ e $z$ da posição da partícula.

(b) Determine as componentes $v_x(t)$ e $v_z(t)$ da velocidade da partícula como funções do tempo.

(c) Determine as componentes $x(t)$ e $z(t)$ da posição da partícula como funções do tempo.

(d) Determine o **vetor** momento angular $\mathbf L(t)$ da partícula em relação à origem como função do tempo.

(e) Determine o **vetor** torque $\mathbf N(t)$ em relação à origem associado à força gravitacional $\mathbf F_g$ (como função do tempo) e encontre a relação entre $\mathbf L(t)$ e $\mathbf N(t)$.

# es

Una partícula de masa $m$ se mueve en un plano vertical (plano $xz$, con $x$ horizontal y $z$ vertical) bajo la fuerza gravitatoria $\mathbf F_g=m\mathbf g=-mg\hat{\mathbf z}$, donde $g$ es la aceleración de la gravedad. En el instante inicial $t=0$, la partícula está en el origen y su velocidad es $\mathbf v_0=(v_0\cos\theta)\hat{\mathbf x}+(v_0\sin\theta)\hat{\mathbf z}$, donde $v_0>0$ y $0<\theta<\pi/4$.

(a) Escribe las ecuaciones de movimiento para las componentes $x$ y $z$ de la posición de la partícula.

(b) Determina las componentes $v_x(t)$ y $v_z(t)$ de la velocidad de la partícula en función del tiempo.

(c) Determina las componentes $x(t)$ y $z(t)$ de la posición de la partícula en función del tiempo.

(d) Determina el **vector** momento angular $\mathbf L(t)$ de la partícula respecto al origen en función del tiempo.

(e) Determina el **vector** torque $\mathbf N(t)$ de la fuerza gravitatoria $\mathbf F_g$ respecto al origen (en función del tiempo) y encuentra la relación entre $\mathbf L(t)$ y $\mathbf N(t)$.

# pistas

(a) Escribe la segunda ley de Newton en cada eje. La única fuerza es el peso.

(b) Integra las aceleraciones una vez y usa la velocidad inicial.

(c) Integra otra vez. La partícula sale del origen.

(d) $\mathbf L=m\,\mathbf r\times\mathbf v$. Con $\mathbf r$ y $\mathbf v$ en el plano $xz$ solo queda la componente $y$, y $\hat{\mathbf z}\times\hat{\mathbf x}=\hat{\mathbf y}$.

(e) $\mathbf N=\mathbf r\times\mathbf F_g$. Compáralo con la derivada de $\mathbf L$.

# resultados

(a) $m\ddot x=0$ y $m\ddot z=-mg$

(b) $v_x=v_0\cos\theta$ y $v_z=v_0\sin\theta-gt$

(c) $x=v_0t\cos\theta$ y $z=v_0t\sin\theta-\tfrac12gt^2$

(d) $\mathbf L=\tfrac12mgv_0t^2\cos\theta\,\hat{\mathbf y}$, con $\hat{\mathbf y}=\hat{\mathbf z}\times\hat{\mathbf x}$

(e) $\mathbf N=mgv_0t\cos\theta\,\hat{\mathbf y}$ y $\dfrac{d\mathbf L}{dt}=\mathbf N$

# solución

(a) El peso solo tiene componente $z$:

$$m\ddot x=0$$

$$m\ddot z=-mg$$

(b) Integramos desde $t=0$, con $v_x(0)=v_0\cos\theta$ y $v_z(0)=v_0\sin\theta$:

$$v_x(t)=v_0\cos\theta$$

$$v_z(t)=v_0\sin\theta-gt$$

(c) Integramos otra vez, con $x(0)=z(0)=0$:

$$x(t)=v_0t\cos\theta$$

$$z(t)=v_0t\sin\theta-\frac12gt^2$$

(d) **Producto vectorial.** Como $\hat{\mathbf z}\times\hat{\mathbf x}=\hat{\mathbf y}$ y $\hat{\mathbf x}\times\hat{\mathbf z}=-\hat{\mathbf y}$,

$$\mathbf L=m\,\mathbf r\times\mathbf v=m(zv_x-xv_z)\hat{\mathbf y}$$

**Los dos términos.**

$$zv_x=v_0\cos\theta\left(v_0t\sin\theta-\frac12gt^2\right)$$

$$xv_z=v_0\cos\theta\left(v_0t\sin\theta-gt^2\right)$$

**Resta.** Los términos con $\sin\theta$ se cancelan:

$$\mathbf L(t)=\frac12mgv_0t^2\cos\theta\,\hat{\mathbf y}$$

(e) **Torque.** Con $\mathbf F_g=-mg\hat{\mathbf z}$, la componente $z$ de $\mathbf r$ no contribuye:

$$\mathbf N=x\hat{\mathbf x}\times(-mg\hat{\mathbf z})=mgx\,\hat{\mathbf y}$$

$$\mathbf N(t)=mgv_0t\cos\theta\,\hat{\mathbf y}$$

**Relación.** Derivamos el resultado de (d):

$$\frac{d\mathbf L}{dt}=mgv_0t\cos\theta\,\hat{\mathbf y}=\mathbf N$$

El torque es la derivada temporal del momento angular.
