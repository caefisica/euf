---
title: Del lagrangiano (aq̇ + bq)² al hamiltoniano
topics: [lagrange]
paper: true
---
# pt
A lagrangiana de um sistema descrito pela coordenada generalizada $q$ e por sua derivada temporal $\dot q$ é $\mathcal L(\dot q,q)=(a\dot q+bq)^2$, onde $a$ e $b$ são constantes. Qual é a hamiltoniana correspondente?

- [x] $\mathcal H=\dfrac{p^2}{4a^2}-\dfrac{bpq}{a}$, onde o momento canônico é $p=2a(a\dot q+bq)$.
- [ ] $\mathcal H=\dfrac{1}{2a^2}p^2+\dfrac12a^2b^4q^2$, onde o momento canônico é $p=\sqrt a\dot q$.
- [ ] $\mathcal H=\dfrac{1}{2a^2}p^2-\dfrac12a^2b^4q^2$, onde o momento canônico é $p=\sqrt a\dot q$.
- [ ] $\mathcal H=\dfrac{1}{2a^2}p^2+\dfrac12a^2b^4q^2$, onde o momento canônico é $p=2a(a\dot q+bq)$.
- [ ] $\mathcal H=\dfrac{p^2}{4a^2}+\dfrac{bpq}{a}$, onde o momento canônico é $p=2a(a\dot q+bq)$.

# es
El lagrangiano de un sistema descrito por la coordenada generalizada $q$ y su derivada temporal $\dot q$ es $\mathcal L(\dot q,q)=(a\dot q+bq)^2$, donde $a$ y $b$ son constantes. ¿Cuál es el hamiltoniano correspondiente?

- [x] $\mathcal H=\dfrac{p^2}{4a^2}-\dfrac{bpq}{a}$, donde el momento canónico es $p=2a(a\dot q+bq)$.
- [ ] $\mathcal H=\dfrac{1}{2a^2}p^2+\dfrac12a^2b^4q^2$, donde el momento canónico es $p=\sqrt a\dot q$.
- [ ] $\mathcal H=\dfrac{1}{2a^2}p^2-\dfrac12a^2b^4q^2$, donde el momento canónico es $p=\sqrt a\dot q$.
- [ ] $\mathcal H=\dfrac{1}{2a^2}p^2+\dfrac12a^2b^4q^2$, donde el momento canónico es $p=2a(a\dot q+bq)$.
- [ ] $\mathcal H=\dfrac{p^2}{4a^2}+\dfrac{bpq}{a}$, donde el momento canónico es $p=2a(a\dot q+bq)$.

# pistas
1. Empieza por el momento canónico: $p=\dfrac{\partial\mathcal L}{\partial\dot q}$. Eso ya descarta dos alternativas.
2. El hamiltoniano es $\mathcal H=p\dot q-\mathcal L$, escrito en función de $q$ y $p$, sin $\dot q$.
3. No desarrolles el cuadrado. De la definición de $p$ sale $a\dot q+bq=\dfrac{p}{2a}$, y entonces $\mathcal L=\dfrac{p^2}{4a^2}$.

# errores

1. El momento canónico es $p=\frac{\partial\mathcal L}{\partial\dot q}=2a(a\dot q+bq)$. El de esta opción no contiene $q$ ni sale de esa derivada.
2. El momento canónico es $p=\frac{\partial\mathcal L}{\partial\dot q}=2a(a\dot q+bq)$. El de esta opción no contiene $q$ ni sale de esa derivada.
3. El momento es correcto, pero el hamiltoniano no. Al despejar $\dot q=\frac{p}{2a^2}-\frac{bq}{a}$ aparece un término con $pq$, y ninguno con $q^2$.
4. Tiene el signo cambiado en el término $\frac{bpq}{a}$. Al despejar $\dot q$, el término $bq$ pasa restando: $\dot q=\frac{p}{2a^2}-\frac{bq}{a}$.

# solución
El hamiltoniano se define a partir del lagrangiano como

$$\mathcal H(q,p)=p\,\dot q-\mathcal L$$

y se escribe en función de $q$ y $p$. Por eso hay que hallar $p$, despejar $\dot q$ y reemplazarla.

**Momento canónico.** Se deriva $\mathcal L=(a\dot q+bq)^2$ respecto de $\dot q$, con $q$ fija. Por la regla de la cadena, es dos veces el paréntesis por la derivada del paréntesis, que es $a$:

$$p=\frac{\partial\mathcal L}{\partial\dot q}=2(a\dot q+bq)\,a=2a(a\dot q+bq)$$

**Despejar la velocidad.** Se divide entre $2a$:

$$a\dot q+bq=\frac p{2a}$$

Se resta $bq$ y se divide entre $a$:

$$\dot q=\frac{p}{2a^2}-\frac{bq}{a}$$

**El lagrangiano en función de $p$.** El paréntesis de $\mathcal L$ es justo $p/2a$:

$$\mathcal L=(a\dot q+bq)^2=\left(\frac p{2a}\right)^2=\frac{p^2}{4a^2}$$

**El hamiltoniano.** Se reemplazan $\dot q$ y $\mathcal L$ en la definición:

$$\mathcal H=p\left(\frac{p}{2a^2}-\frac{bq}{a}\right)-\frac{p^2}{4a^2}$$

$$\mathcal H=\frac{p^2}{2a^2}-\frac{bpq}{a}-\frac{p^2}{4a^2}$$

Como $\dfrac12-\dfrac14=\dfrac14$, los dos términos en $p^2$ se juntan:

$$\mathcal H=\frac{p^2}{4a^2}-\frac{bpq}{a}$$

**Comprobación.** $\dfrac{\partial\mathcal H}{\partial p}=\dfrac{p}{2a^2}-\dfrac{bq}{a}$ es justo $\dot q$, como pide la ecuación de Hamilton. Con el otro signo no se cumple.
