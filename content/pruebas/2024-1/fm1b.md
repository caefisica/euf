---
title: Velocidad relativista bajo una fuerza que crece con t²
topics: [relatividad]
paper: true
---
# pt
Em um referencial inercial, a força resultante sobre uma partícula de massa de repouso $m$ é $\mathbf F=At^2\hat x$, onde $A$ é uma constante. Se o momento inicial da partícula nesse referencial é nulo, qual é a sua velocidade medida no tempo $t$ nesse mesmo referencial?

- [x] $\dfrac{At^3c}{\sqrt{9m^2c^2+A^2t^6}}\hat x$
- [ ] $\dfrac{At^3c}{\sqrt{9m^2c^2+3A^2t^6}}\hat x$
- [ ] $\dfrac{3At^3c}{\sqrt{m^2c^2+9A^2t^6}}\hat x$
- [ ] $\dfrac{At^3c}{\sqrt{m^2c^2+3A^2t^6}}\hat x$
- [ ] $\dfrac{At^3c}{\sqrt{m^2c^2+A^2t^6}}\hat x$

# es
En un marco inercial, la fuerza resultante sobre una partícula de masa en reposo $m$ es $\mathbf F=At^2\hat x$, donde $A$ es una constante. Si el momento lineal inicial de la partícula en ese marco es nulo, ¿cuál es su velocidad medida en el instante $t$ en ese mismo marco?

# pistas
1. En relatividad sigue valiendo $\mathbf F=\dfrac{\dd\mathbf p}{\dd t}$, pero $\mathbf p$ no es $m\mathbf v$.
2. Integra la fuerza para hallar $p(t)$.
3. Despeja $v$ de $p=\dfrac{mv}{\sqrt{1-v^2/c^2}}$.

# solución
**Momento lineal.** Como $\mathbf F=\dd\mathbf p/\dd t$ y $p(0)=0$,

$$p=\int_0^tAt'^2\,\dd t'=\frac{At^3}{3}$$

**Velocidad.** Al elevar al cuadrado $p=\gamma mv$ se obtiene $p^2(1-v^2/c^2)=m^2v^2$, y de ahí

$$v=\frac{pc}{\sqrt{m^2c^2+p^2}}$$

Reemplazamos $p$ y multiplicamos arriba y abajo por 3:

$$\mathbf v=\frac{At^3c}{\sqrt{9m^2c^2+A^2t^6}}\,\hat x$$

**Comprobación.** Para $t$ pequeño queda $v\approx At^3/(3m)$, el resultado de Newton. Para $t\to\infty$, $v\to c$ sin pasarse. Las dos condiciones juntas descartan las otras opciones.

**Error común.** Olvidar el factor $1/3$ de la integral, que deja $m^2c^2$ sin el 9.
