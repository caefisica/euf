---
title: Péndulo doble plano
topics: [lagrange]
---

# pt

O pêndulo duplo plano consiste de duas partículas de massas $m_1$ e $m_2$ e duas hastes rígidas de massas desprezíveis e comprimentos $l_1$ e $l_2$, que oscilam, sob a ação da gravidade $\vec g$, em um mesmo plano vertical fixo, como representado na figura abaixo. Considerando $\vec g$ constante e adotando como coordenadas generalizadas os ângulos $\theta_1$ e $\theta_2$ da figura, obtenha:

![Pêndulo duplo: a massa m1 pende do teto por uma haste l1, com ângulo θ1 em relação à vertical, e a massa m2 pende de m1 por uma haste l2, com ângulo θ2.](mc2-pendulo.svg)

(a) A energia cinética do sistema.

(b) A energia potencial do sistema.

(c) A Lagrangiana do sistema.

(d) As equações de movimento relativas a $\theta_1$ e $\theta_2$.

# es

El péndulo doble plano consiste en dos partículas de masas $m_1$ y $m_2$ y dos varillas rígidas de masa despreciable y longitudes $l_1$ y $l_2$, que oscilan por la gravedad $\vec g$ en un mismo plano vertical fijo, como muestra la figura. Considera $\vec g$ constante y toma como coordenadas generalizadas los ángulos $\theta_1$ y $\theta_2$ de la figura. Obtén:

![Péndulo doble: la masa m1 cuelga del techo con una varilla l1, a un ángulo θ1 de la vertical, y la masa m2 cuelga de m1 con una varilla l2, a un ángulo θ2.](mc2-pendulo.svg)

(a) La energía cinética del sistema.

(b) La energía potencial del sistema.

(c) La lagrangiana del sistema.

(d) Las ecuaciones de movimiento para $\theta_1$ y $\theta_2$.

# pistas

(a) Escribe las coordenadas $x$ e $y$ de cada masa. Las de $m_2$ se suman a las de $m_1$.

(b) Usa las alturas que ya escribiste en (a). ¿Dónde pones el cero?

(c) Es $L=T-V$. Junta los términos que se parecen.

(d) El término con $\cos(\theta_1-\theta_2)$ depende de los ángulos y de las velocidades. Al derivarlo respecto al tiempo salen dos partes.

# resultados

(a) $T=\frac12(m_1+m_2)l_1^2\dot\theta_1^2\allowbreak+\frac12m_2l_2^2\dot\theta_2^2\allowbreak+m_2l_1l_2\dot\theta_1\dot\theta_2\cos(\theta_1-\theta_2)$

(b) Con el cero en el punto de apoyo:

$$V=-(m_1+m_2)gl_1\cos\theta_1\allowbreak-m_2gl_2\cos\theta_2$$

Con otro cero, solo cambia una constante.

(c) $L=\frac12(m_1+m_2)l_1^2\dot\theta_1^2\allowbreak+\frac12m_2l_2^2\dot\theta_2^2\allowbreak+m_2l_1l_2\dot\theta_1\dot\theta_2\cos(\theta_1-\theta_2)\allowbreak+(m_1+m_2)gl_1\cos\theta_1\allowbreak+m_2gl_2\cos\theta_2$

(d) Para $\theta_1$:

$$\begin{aligned}&(m_1+m_2)(l_1\ddot\theta_1+g\sin\theta_1)\\&+m_2l_2\ddot\theta_2\cos(\theta_1-\theta_2)\\&+m_2l_2\dot\theta_2^2\sin(\theta_1-\theta_2)=0\end{aligned}$$

Para $\theta_2$:

$$\begin{aligned}&l_2\ddot\theta_2+g\sin\theta_2\\&+l_1\ddot\theta_1\cos(\theta_1-\theta_2)\\&-l_1\dot\theta_1^2\sin(\theta_1-\theta_2)=0\end{aligned}$$

Las tuyas pueden llevar un factor $l_1$ en la primera y $m_2l_2$ en la segunda.

# solución

(a) Ponemos el origen en el punto de apoyo, con $x$ hacia la derecha e $y$ hacia abajo.

**Posiciones.** La segunda masa cuelga de la primera:

$$x_1=l_1\sin\theta_1,\quad y_1=l_1\cos\theta_1$$

$$x_2=l_1\sin\theta_1+l_2\sin\theta_2$$

$$y_2=l_1\cos\theta_1+l_2\cos\theta_2$$

**Velocidades.** Derivamos respecto al tiempo:

$$\dot x_1=l_1\dot\theta_1\cos\theta_1,\quad\dot y_1=-l_1\dot\theta_1\sin\theta_1$$

$$\dot x_2=l_1\dot\theta_1\cos\theta_1+l_2\dot\theta_2\cos\theta_2$$

$$\dot y_2=-l_1\dot\theta_1\sin\theta_1-l_2\dot\theta_2\sin\theta_2$$

**Primera masa.** Como $\cos^2\theta_1+\sin^2\theta_1=1$:

$$T_1=\frac{m_1}2(\dot x_1^2+\dot y_1^2)=\frac12m_1l_1^2\dot\theta_1^2$$

**Segunda masa.** Los cuadrados se simplifican igual. Los dos productos cruzados se juntan con $\cos\theta_1\cos\theta_2+\sin\theta_1\sin\theta_2=\cos(\theta_1-\theta_2)$:

$$\begin{aligned}\dot x_2^2+\dot y_2^2={}&l_1^2\dot\theta_1^2+l_2^2\dot\theta_2^2\\&+2l_1l_2\dot\theta_1\dot\theta_2\cos(\theta_1-\theta_2)\end{aligned}$$

**Total.** Sumamos $T_1$ y $T_2=\frac{m_2}2(\dot x_2^2+\dot y_2^2)$:

$$\begin{aligned}T={}&\frac12(m_1+m_2)l_1^2\dot\theta_1^2+\frac12m_2l_2^2\dot\theta_2^2\\&+m_2l_1l_2\dot\theta_1\dot\theta_2\cos(\theta_1-\theta_2)\end{aligned}$$

(b) Tomamos el cero en el punto de apoyo. Como $y$ apunta hacia abajo, la altura de cada masa es $-y$:

$$V=-m_1gy_1-m_2gy_2$$

$$V=-(m_1+m_2)gl_1\cos\theta_1\allowbreak-m_2gl_2\cos\theta_2$$

(c) Restamos, $L=T-V$:

$$\begin{aligned}L={}&\frac12(m_1+m_2)l_1^2\dot\theta_1^2+\frac12m_2l_2^2\dot\theta_2^2\\&+m_2l_1l_2\dot\theta_1\dot\theta_2\cos(\theta_1-\theta_2)\\&+(m_1+m_2)gl_1\cos\theta_1\\&+m_2gl_2\cos\theta_2\end{aligned}$$

(d) Usamos la ecuación de Euler-Lagrange para cada ángulo:

$$\frac d{dt}\frac{\partial L}{\partial\dot\theta_i}-\frac{\partial L}{\partial\theta_i}=0$$

Llamamos $\Delta=\theta_1-\theta_2$ para abreviar, con $\dot\Delta=\dot\theta_1-\dot\theta_2$.

**Ángulo $\theta_1$.** Las dos derivadas de $L$ son:

$$\frac{\partial L}{\partial\dot\theta_1}=(m_1+m_2)l_1^2\dot\theta_1+m_2l_1l_2\dot\theta_2\cos\Delta$$

$$\begin{aligned}\frac{\partial L}{\partial\theta_1}={}&-m_2l_1l_2\dot\theta_1\dot\theta_2\sin\Delta\\&-(m_1+m_2)gl_1\sin\theta_1\end{aligned}$$

Derivamos la primera respecto al tiempo:

$$\begin{aligned}\frac d{dt}\frac{\partial L}{\partial\dot\theta_1}={}&(m_1+m_2)l_1^2\ddot\theta_1+m_2l_1l_2\ddot\theta_2\cos\Delta\\&-m_2l_1l_2\dot\theta_2(\dot\theta_1-\dot\theta_2)\sin\Delta\end{aligned}$$

Al restar, los términos con $\dot\theta_1\dot\theta_2\sin\Delta$ se cancelan y queda el de $\dot\theta_2^2$. Dividimos entre $l_1$:

$$\begin{aligned}&(m_1+m_2)(l_1\ddot\theta_1+g\sin\theta_1)\\&+m_2l_2\ddot\theta_2\cos(\theta_1-\theta_2)\\&+m_2l_2\dot\theta_2^2\sin(\theta_1-\theta_2)=0\end{aligned}$$

**Ángulo $\theta_2$.** Ahora $\partial\Delta/\partial\theta_2=-1$ cambia un signo:

$$\frac{\partial L}{\partial\dot\theta_2}=m_2l_2^2\dot\theta_2+m_2l_1l_2\dot\theta_1\cos\Delta$$

$$\frac{\partial L}{\partial\theta_2}=m_2l_1l_2\dot\theta_1\dot\theta_2\sin\Delta-m_2gl_2\sin\theta_2$$

$$\begin{aligned}\frac d{dt}\frac{\partial L}{\partial\dot\theta_2}={}&m_2l_2^2\ddot\theta_2+m_2l_1l_2\ddot\theta_1\cos\Delta\\&-m_2l_1l_2\dot\theta_1(\dot\theta_1-\dot\theta_2)\sin\Delta\end{aligned}$$

Otra vez se cancelan los términos con $\dot\theta_1\dot\theta_2$. Dividimos entre $m_2l_2$:

$$\begin{aligned}&l_2\ddot\theta_2+g\sin\theta_2\\&+l_1\ddot\theta_1\cos(\theta_1-\theta_2)\\&-l_1\dot\theta_1^2\sin(\theta_1-\theta_2)=0\end{aligned}$$

**Comprobación.** Con $m_2=0$, la primera ecuación queda $l_1\ddot\theta_1+g\sin\theta_1=0$, la del péndulo simple.
