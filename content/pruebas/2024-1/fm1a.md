---
title: Velocidad relativista bajo una fuerza que crece con t
topics: [relatividad]
paper: true
---
# pt
Em um referencial inercial, a força resultante sobre uma partícula de massa de repouso $m$ é $\mathbf F=At\hat x$, onde $A$ é uma constante. Se o momento inicial da partícula nesse referencial é nulo, qual é a sua velocidade medida no tempo $t$ nesse mesmo referencial?

- [x] $\dfrac{At^2c}{\sqrt{4m^2c^2+A^2t^4}}\hat x$
- [ ] $\dfrac{At^2c}{\sqrt{2m^2c^2+A^2t^4}}\hat x$
- [ ] $\dfrac{At^2c}{\sqrt{m^2c^2+A^2t^4}}\hat x$
- [ ] $\dfrac{2At^2c}{\sqrt{m^2c^2+4A^2t^4}}\hat x$
- [ ] $\dfrac{At^2c}{\sqrt{4m^2c^2+2A^2t^4}}\hat x$

# es
En un marco inercial, la fuerza resultante sobre una partícula de masa en reposo $m$ es $\mathbf F=At\hat x$, donde $A$ es una constante. Si el momento lineal inicial de la partícula en ese marco es nulo, ¿cuál es su velocidad medida en el instante $t$ en ese mismo marco?

# pistas
1. En relatividad sigue valiendo $\mathbf F=\dfrac{\dd\mathbf p}{\dd t}$, pero $\mathbf p$ no es $m\mathbf v$.
2. Integra la fuerza para hallar $p(t)$.
3. Despeja $v$ de $p=\dfrac{mv}{\sqrt{1-v^2/c^2}}$.

# solución
**Momento lineal.** Como $\mathbf F=\dd\mathbf p/\dd t$ y $p(0)=0$,

$$p=\int_0^tAt'\,\dd t'=\frac{At^2}{2}$$

**Velocidad.** Al elevar al cuadrado $p=\gamma mv$ se obtiene $p^2(1-v^2/c^2)=m^2v^2$, y de ahí

$$v=\frac{pc}{\sqrt{m^2c^2+p^2}}$$

Reemplazamos $p$ y multiplicamos arriba y abajo por 2:

$$\mathbf v=\frac{At^2c}{\sqrt{4m^2c^2+A^2t^4}}\,\hat x$$

**Comprobación.** Para $t$ pequeño queda $v\approx At^2/(2m)$, el resultado de Newton. Para $t\to\infty$, $v\to c$ sin pasarse. Las dos condiciones juntas descartan las otras opciones.

**Error común.** Olvidar el factor $1/2$ de la integral, que deja $m^2c^2$ sin el 4.
