---
title: Ecuación de Schrödinger en el espacio de momentos
topics: [formalismo, oscilador]
---

# pt

Uma partícula de massa $m$ está num potencial tal que a equação de Schrödinger (com $\hbar=1$) no espaço dos momentos é

$$\bigg(\frac{\vec p^{\,2}}{2m}-a\nabla_p^2\bigg)\bar\psi(\vec p,t)=i\frac\partial{\partial t}\bar\psi(\vec p,t)$$

onde

$$\nabla_p^2=\frac{\partial^2}{\partial p_x^2}+\frac{\partial^2}{\partial p_y^2}+\frac{\partial^2}{\partial p_z^2}.$$

(a) Escreva a equação de Schrödinger no espaço das coordenadas.

(b) Qual é o potencial $V(r)$, $r=|\vec r|$?

(c) Qual é a força, $\vec F(\vec r)$, sobre a partícula?

# es

Una partícula de masa $m$ está en un potencial tal que la ecuación de Schrödinger (con $\hbar=1$) en el espacio de momentos es

$$\bigg(\frac{\vec p^{\,2}}{2m}-a\nabla_p^2\bigg)\bar\psi(\vec p,t)=i\frac\partial{\partial t}\bar\psi(\vec p,t)$$

donde

$$\nabla_p^2=\frac{\partial^2}{\partial p_x^2}+\frac{\partial^2}{\partial p_y^2}+\frac{\partial^2}{\partial p_z^2}.$$

(a) Escribe la ecuación de Schrödinger en el espacio de coordenadas.

(b) ¿Cuál es el potencial $V(r)$, $r=|\vec r|$?

(c) ¿Cuál es la fuerza, $\vec F(\vec r)$, sobre la partícula?

# pistas

(a) Escribe $\psi(\vec r,t)$ como transformada de Fourier de $\bar\psi(\vec p,t)$. ¿Qué le hace $\nabla_p^2$ a $e^{i\vec p\cdot\vec r}$?

(b) Compara con $-\dfrac{\nabla^2}{2m}+V$.

(c) $\vec F=-\nabla V$.

# resultados

(a) $-\dfrac{\nabla^2\psi}{2m}+ar^2\psi=i\dfrac{\partial\psi}{\partial t}$, con $\psi=\psi(\vec r,t)$

(b) $V(r)=ar^2$

(c) $\vec F(\vec r)=-2a\,\vec r$

# solución

(a) **Transformada de Fourier.** Con $\hbar=1$:

$$\psi(\vec r,t)=\frac1{(2\pi)^{3/2}}\int\bar\psi(\vec p,t)\,e^{i\vec p\cdot\vec r}\,d^3p$$

La ecuación se multiplica por $e^{i\vec p\cdot\vec r}/(2\pi)^{3/2}$ y se integra en $\vec p$, término a término.

**Término cinético.** Al derivar la exponencial dos veces respecto a la posición, $\nabla^2e^{i\vec p\cdot\vec r}=-p^2e^{i\vec p\cdot\vec r}$. Entonces $p^2$ pasa a ser $-\nabla^2$:

$$\frac{p^2}{2m}\,\bar\psi\;\to\;-\frac{\nabla^2}{2m}\,\psi$$

**Término con $\nabla_p^2$.** Se integra por partes dos veces. Los términos de borde son nulos porque $\bar\psi\to0$ cuando $p\to\infty$:

$$\int(\nabla_p^2\bar\psi)\,e^{i\vec p\cdot\vec r}d^3p=\int\bar\psi\,\nabla_p^2e^{i\vec p\cdot\vec r}d^3p$$

Como $\nabla_p^2e^{i\vec p\cdot\vec r}=-r^2e^{i\vec p\cdot\vec r}$:

$$-a\nabla_p^2\,\bar\psi\;\to\;+ar^2\,\psi$$

**Resultado.**

$$\bigg(-\frac{\nabla^2}{2m}+ar^2\bigg)\psi(\vec r,t)=i\frac\partial{\partial t}\psi(\vec r,t)$$

(b) La ecuación de Schrödinger con $\hbar=1$ es:

$$\bigg(-\frac{\nabla^2}{2m}+V\bigg)\psi=i\frac{\partial\psi}{\partial t}$$

Al comparar:

$$V(r)=ar^2$$

(c) **Gradiente.** $V$ depende solo de $r$:

$$\vec F=-\frac{dV}{dr}\,\hat r=-2ar\,\hat r=-2a\,\vec r$$

Con $a>0$ es la fuerza de un oscilador armónico isótropo en tres dimensiones, con $a=m\omega^2/2$.
