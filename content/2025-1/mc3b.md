---
title: Del lagrangiano (aq̇ − bq)² al hamiltoniano
topics: [lagrange]
paper: true
---
# pt
A lagrangiana de um sistema descrito pela coordenada generalizada $q$ e por sua derivada temporal $\dot q$ é $\mathcal L(\dot q,q)=(a\dot q-bq)^2$, onde $a$ e $b$ são constantes. Qual é a hamiltoniana correspondente?

- [x] $\mathcal H=\dfrac{p^2}{4a^2}+\dfrac{bpq}{a}$, onde o momento canônico é $p=2a(a\dot q-bq)$.
- [ ] $\mathcal H=\dfrac{1}{2a^2}p^2+\dfrac12a^2b^4q^2$, onde o momento canônico é $p=\sqrt a\dot q$.
- [ ] $\mathcal H=\dfrac{1}{2a^2}p^2-\dfrac12a^2b^4q^2$, onde o momento canônico é $p=\sqrt a\dot q$.
- [ ] $\mathcal H=\dfrac{1}{2a^2}p^2+\dfrac12a^2b^4q^2$, onde o momento canônico é $p=2a(a\dot q-bq)$.
- [ ] $\mathcal H=\dfrac{p^2}{4a^2}-\dfrac{bpq}{a}$, onde o momento canônico é $p=2a(a\dot q-bq)$.

# es
El lagrangiano de un sistema descrito por la coordenada generalizada $q$ y su derivada temporal $\dot q$ es $\mathcal L(\dot q,q)=(a\dot q-bq)^2$, donde $a$ y $b$ son constantes. ¿Cuál es el hamiltoniano correspondiente?

- [x] $\mathcal H=\dfrac{p^2}{4a^2}+\dfrac{bpq}{a}$, donde el momento canónico es $p=2a(a\dot q-bq)$.
- [ ] $\mathcal H=\dfrac{1}{2a^2}p^2+\dfrac12a^2b^4q^2$, donde el momento canónico es $p=\sqrt a\dot q$.
- [ ] $\mathcal H=\dfrac{1}{2a^2}p^2-\dfrac12a^2b^4q^2$, donde el momento canónico es $p=\sqrt a\dot q$.
- [ ] $\mathcal H=\dfrac{1}{2a^2}p^2+\dfrac12a^2b^4q^2$, donde el momento canónico es $p=2a(a\dot q-bq)$.
- [ ] $\mathcal H=\dfrac{p^2}{4a^2}-\dfrac{bpq}{a}$, donde el momento canónico es $p=2a(a\dot q-bq)$.

# pistas
1. Empieza por el momento canónico: $p=\dfrac{\partial\mathcal L}{\partial\dot q}$. Eso ya descarta dos alternativas.
2. El hamiltoniano es $\mathcal H=p\dot q-\mathcal L$, escrito en función de $q$ y $p$, sin $\dot q$.
3. No desarrolles el cuadrado. De la definición de $p$ sale $a\dot q-bq=\dfrac{p}{2a}$, y entonces $\mathcal L=\dfrac{p^2}{4a^2}$.

# solución
El momento canónico es

$$p=\frac{\partial\mathcal L}{\partial\dot q}=2a(a\dot q-bq)$$

Al despejar la velocidad y el lagrangiano queda

$$\dot q=\frac{p}{2a^2}+\frac{bq}{a},\qquad \mathcal L=(a\dot q-bq)^2=\frac{p^2}{4a^2}$$

Entonces

$$\mathcal H=p\dot q-\mathcal L=\frac{p^2}{2a^2}+\frac{bpq}{a}-\frac{p^2}{4a^2}=\frac{p^2}{4a^2}+\frac{bpq}{a}$$

**Comprobación.** $\dfrac{\partial\mathcal H}{\partial p}=\dfrac{p}{2a^2}+\dfrac{bq}{a}$ es justo $\dot q$, como pide la ecuación de Hamilton. Con el otro signo no se cumple.
