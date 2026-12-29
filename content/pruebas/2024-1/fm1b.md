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

# errores

1. Para $t\to\infty$ da $v\to c/\sqrt3$. Con una fuerza que no deja de crecer, la velocidad se acerca a $c$.
2. Multiplica por 3 en vez de dividir: toma $p=3At^3$, cuando la integral da $p=At^3/3$.
3. Falla en los dos límites. Para $t$ pequeño da $At^3/m$ en vez de $At^3/(3m)$, y para $t\to\infty$ da $c/\sqrt3$ en vez de $c$.
4. Olvida el factor $1/3$ de la integral de la fuerza y toma $p=At^3$.

# solución
En relatividad la segunda ley se escribe con el momento lineal, $\mathbf F=\dd\mathbf p/\dd t$, y el momento es $p=\gamma mv$ con $\gamma=1/\sqrt{1-v^2/c^2}$. Primero hallamos $p(t)$ y después despejamos $v$.

**Momento lineal.** Integramos la fuerza desde $t=0$, donde $p=0$:

$$p=\int_0^tAt'^2\,\dd t'=\frac{At^3}{3}$$

**Despejamos la velocidad.** Elevamos $p=\gamma mv$ al cuadrado y pasamos la raíz al otro lado:

$$p^2\left(1-\frac{v^2}{c^2}\right)=m^2v^2$$

Juntamos los términos con $v^2$ y multiplicamos por $c^2$:

$$p^2c^2=v^2\left(m^2c^2+p^2\right)$$

$$v=\frac{pc}{\sqrt{m^2c^2+p^2}}$$

**El resultado.** Reemplazamos $p=At^3/3$:

$$v=\frac{At^3c/3}{\sqrt{m^2c^2+A^2t^6/9}}$$

Multiplicamos arriba y abajo por 3, que dentro de la raíz entra como 9:

$$\mathbf v=\frac{At^3c}{\sqrt{9m^2c^2+A^2t^6}}\,\hat x$$

**Comprobación.** Para $t$ pequeño queda $v\approx At^3/(3m)$, el resultado de Newton. Para $t\to\infty$, $v\to c$ sin pasarse. Las dos condiciones juntas descartan las otras opciones.

**Error común.** Olvidar el factor $1/3$ de la integral, que deja $m^2c^2$ sin el 9.
