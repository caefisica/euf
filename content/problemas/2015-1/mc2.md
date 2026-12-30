---
title: Partícula sobre una esfera
topics: [lagrange]
---

# pt

Uma partícula de massa $m$ está confinada sobre uma superfície esférica de raio fixo $a$, e nenhuma força externa age sobre a mesma.

(a) Determine a lagrangiana da partícula usando coordenadas apropriadas no espaço tridimensional ($\mathbb R^3$) e estabeleça a equação de vínculo.

(b) Usando o método dos multiplicadores de Lagrange, encontre as equações de movimento e determine a força de vínculo, i.e., determine o multiplicador de Lagrange e interprete o resultado.

(c) Estabeleça as constantes do movimento da partícula.

(d) Supondo, agora, que o raio da esfera varia no tempo com a função $a(t)=a_0\,(1+\cos\omega t)$, com $a_0$ e $\omega$ constantes, determine as constantes de movimento da partícula.

# es

Una partícula de masa $m$ está confinada sobre una superficie esférica de radio fijo $a$, y ninguna fuerza externa actúa sobre ella.

(a) Determina la lagrangiana de la partícula con coordenadas apropiadas en el espacio tridimensional ($\mathbb R^3$) y establece la ecuación de ligadura.

(b) Con el método de los multiplicadores de Lagrange, encuentra las ecuaciones de movimiento y determina la fuerza de ligadura, es decir, determina el multiplicador de Lagrange e interpreta el resultado.

(c) Establece las constantes del movimiento de la partícula.

(d) Supón ahora que el radio de la esfera varía en el tiempo según la función $a(t)=a_0\,(1+\cos\omega t)$, con $a_0$ y $\omega$ constantes. Determina las constantes de movimiento de la partícula.

# pistas

(a) Usa coordenadas esféricas y deja $r$ libre. La ligadura se escribe aparte.

(b) Agrega $\lambda\,\partial f/\partial q$ a cada ecuación de Lagrange, con $f=r-a$. Solo aparece en la de $r$.

(c) ¿La fuerza de ligadura hace trabajo? ¿Ejerce torque respecto del centro?

(d) Repite las dos preguntas de (c) con la superficie en movimiento.

# resultados

(a) $\mathcal L=\dfrac m2\big(\dot r^2+r^2\dot\theta^2+r^2\sin^2\theta\,\dot\phi^2\big)$, con $f=r-a=0$

(b) Tu respuesta debe incluir:

- $\ddot\theta=\sin\theta\cos\theta\,\dot\phi^2$ y $ma^2\sin^2\theta\,\dot\phi=$ constante
- $\lambda=-ma\big(\dot\theta^2+\sin^2\theta\,\dot\phi^2\big)=-\dfrac{mv^2}a$
- que $\lambda$ es la fuerza normal, radial y hacia el centro: la fuerza centrípeta

(c) La energía $E=\frac12mv^2$ y el vector momento angular $\vec L$

(d) Solo $\vec L$. La energía ya no se conserva.

# solución

(a) En coordenadas esféricas no hay energía potencial y $r$ queda libre:

$$\mathcal L=\frac m2\big(\dot r^2+r^2\dot\theta^2+r^2\sin^2\theta\,\dot\phi^2\big)$$

La ligadura es:

$$f(r)=r-a=0$$

(b) **Ecuaciones con multiplicador.** Para cada coordenada $q$:

$$\frac d{dt}\frac{\partial\mathcal L}{\partial\dot q}-\frac{\partial\mathcal L}{\partial q}=\lambda\frac{\partial f}{\partial q}$$

Solo $\partial f/\partial r=1$ es distinta de cero:

$$m\ddot r-mr\dot\theta^2-mr\sin^2\theta\,\dot\phi^2=\lambda$$

$$\frac d{dt}(mr^2\dot\theta)-mr^2\sin\theta\cos\theta\,\dot\phi^2=0$$

$$\frac d{dt}(mr^2\sin^2\theta\,\dot\phi)=0$$

**Con la ligadura.** Se pone $r=a$, $\dot r=\ddot r=0$:

$$\ddot\theta=\sin\theta\cos\theta\,\dot\phi^2$$

$$ma^2\sin^2\theta\,\dot\phi=\text{constante}$$

$$\lambda=-ma\big(\dot\theta^2+\sin^2\theta\,\dot\phi^2\big)$$

**Interpretación.** La rapidez sobre la esfera cumple $v^2=a^2(\dot\theta^2+\sin^2\theta\,\dot\phi^2)$:

$$\lambda=-\frac{mv^2}a$$

Es la fuerza que la superficie ejerce sobre la partícula, en la dirección radial. El signo negativo indica que apunta al centro: es la fuerza centrípeta.

(c) **Energía.** La fuerza de ligadura es perpendicular a la velocidad y no hace trabajo:

$$E=\frac m2a^2\big(\dot\theta^2+\sin^2\theta\,\dot\phi^2\big)=\text{constante}$$

**Momento angular.** La fuerza es radial y no ejerce torque respecto del centro, así que las tres componentes de $\vec L=m\,\vec r\times\vec v$ son constantes. Una de ellas es la que da la ecuación de $\phi$:

$$L_z=ma^2\sin^2\theta\,\dot\phi$$

El módulo no aporta una constante nueva: $L=mav$ y $E=L^2/2ma^2$. La partícula recorre un círculo máximo, perpendicular a $\vec L$, con rapidez constante.

(d) **Momento angular.** La ligadura ahora es $r-a(t)=0$ y la fuerza sigue siendo radial. El torque es cero y $\vec L$ se conserva:

$$L_z=ma(t)^2\sin^2\theta\,\dot\phi$$

$$L^2=m^2a(t)^4\big(\dot\theta^2+\sin^2\theta\,\dot\phi^2\big)$$

**Energía.** La superficie se mueve en la dirección de la fuerza y hace trabajo:

$$E=\frac m2\dot a^2+\frac{L^2}{2ma^2}$$

Depende del tiempo a través de $a(t)$, así que no se conserva. Las constantes de movimiento son las tres componentes de $\vec L$.

El resultado vale mientras $a(t)>0$, es decir, antes de $\omega t=\pi$, cuando la esfera se cierra en un punto.
