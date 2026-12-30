---
title: Equilibrio y oscilaciones en un potencial cuártico
topics: [oscilaciones]
paper: true
---
# pt
Uma partícula de massa $m$ se movimenta em uma dimensão sob a ação de uma força cuja energia potencial associada é dada por

$$U(x)=\frac12ax^4-bx^2,$$

onde $a$ e $b$ são constantes positivas. Um dos possíveis pontos de equilíbrio estável $x_0$ do potencial $U(x)$ e a correspondente frequência $\omega$ de pequenas oscilações da partícula em torno desse ponto de equilíbrio são dados por:

- [x] $x_0=+\sqrt{b/a}$ e $\omega=\sqrt{4b/m}$
- [ ] $x_0=-\sqrt{b/a}$ e $\omega=\sqrt{2b/m}$
- [ ] $x_0=0$ e $\omega=\sqrt{2b/m}$
- [ ] $x_0=+\sqrt{2b/a}$ e $\omega=\sqrt{2b/m}$
- [ ] $x_0=-\sqrt{2b/a}$ e $\omega=\sqrt{4b/m}$

# es
Una partícula de masa $m$ se mueve en una dimensión bajo la acción de una fuerza cuya energía potencial asociada es

$$U(x)=\frac12ax^4-bx^2,$$

donde $a$ y $b$ son constantes positivas. Uno de los posibles puntos de equilibrio estable $x_0$ del potencial $U(x)$ y la frecuencia $\omega$ de las oscilaciones pequeñas de la partícula alrededor de ese punto son:

- [x] $x_0=+\sqrt{b/a}$ y $\omega=\sqrt{4b/m}$
- [ ] $x_0=-\sqrt{b/a}$ y $\omega=\sqrt{2b/m}$
- [ ] $x_0=0$ y $\omega=\sqrt{2b/m}$
- [ ] $x_0=+\sqrt{2b/a}$ y $\omega=\sqrt{2b/m}$
- [ ] $x_0=-\sqrt{2b/a}$ y $\omega=\sqrt{4b/m}$

# pistas
1. En un equilibrio la fuerza es cero: $U'(x_0)=0$. Es estable si además $U''(x_0)>0$.
2. Cerca de un mínimo, $U$ se parece a la energía de un resorte de constante $k=U''(x_0)$.
3. Reemplaza $x_0^2$ en $U''(x)=6ax^2-2b$. ¿Qué signo tiene en $x=0$?

# errores

1. El punto es un mínimo, pero la frecuencia toma solo el $2b$ del término $x^2$. En el mínimo $U''=6b-2b=4b$.
2. En $x=0$ hay un máximo local: $U''(0)=-2b$. El equilibrio es inestable, y la partícula no oscila alrededor de ese punto.
3. Es donde $U=0$, no donde $U'=0$. Además, la constante del resorte en el mínimo es $4b$.
4. La frecuencia es correcta, pero el punto es donde $U=0$. El equilibrio está donde $U'=0$, en $x=\pm\sqrt{b/a}$.

# solución
**Paso 1: los puntos de equilibrio.** La partícula está en equilibrio donde la fuerza $F=-\dfrac{\dd U}{\dd x}$ es cero. Derivamos $U=\frac12ax^4-bx^2$ término a término:

$$U'(x)=\frac12a\cdot4x^3-2bx=2ax^3-2bx$$

Sacamos factor común y lo igualamos a cero:

$$2x\left(ax^2-b\right)=0$$

Un producto es cero cuando lo es alguno de sus factores. Hay tres equilibrios:

$$x=0,\qquad x=+\sqrt{\frac ba},\qquad x=-\sqrt{\frac ba}$$

**Paso 2: cuáles son estables.** Un equilibrio es estable si está en un mínimo de $U$, es decir, si $U''>0$. Derivamos otra vez:

$$U''(x)=6ax^2-2b$$

En $x=0$ queda $U''(0)=-2b$. Es negativo: hay un máximo y el equilibrio es inestable.

En $x=\pm\sqrt{b/a}$ se tiene $x^2=b/a$, así que

$$U''(x_0)=6a\cdot\frac ba-2b=6b-2b=4b$$

Es positivo: los dos son mínimos y los dos equilibrios son estables.

**Paso 3: la frecuencia.** Cerca de $x_0$ desarrollamos $U$ en potencias de $\xi=x-x_0$. El término lineal es cero porque $U'(x_0)=0$:

$$U(x)\approx U(x_0)+\frac12U''(x_0)\,\xi^2$$

Los términos que siguen, en $\xi^3$ y $\xi^4$, son despreciables si la oscilación es pequeña. La fuerza es entonces $F=-U''(x_0)\,\xi$, igual a la de un resorte de constante $k=U''(x_0)=4b$. La segunda ley de Newton da

$$m\ddot\xi=-4b\,\xi$$

que es un oscilador armónico de frecuencia

$$\omega=\sqrt{\frac km}=\sqrt{\frac{4b}{m}}$$

El par pedido es $x_0=+\sqrt{b/a}$ con $\omega=\sqrt{4b/m}$.

**Comprobación.** $U(-x)=U(x)$, así que los dos mínimos deben tener la misma frecuencia, y la tienen. En unidades, $b$ es energía entre longitud al cuadrado, igual que la constante de un resorte, y $\sqrt{b/m}$ es una frecuencia.

**Error común.** Tomar $2b$, que sale del término $x^2$ solo, como constante del resorte. En el mínimo el término $x^4$ también aporta a $U''$, y aporta más: $6b$ contra $-2b$.
