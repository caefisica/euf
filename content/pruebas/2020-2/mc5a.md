---
title: Pequeñas oscilaciones en un potencial con dos términos
topics: [oscilaciones]
paper: true
---
# pt
Uma partícula de massa $m$ se movimenta em uma dimensão sob a ação de uma força cuja energia potencial associada é dada por

$$U(x)=U_0\left(\frac xa+\frac ax\right),$$

onde $U_0$ e $a$ são constantes positivas.

O ponto de equilíbrio estável $x_0$ do potencial $U(x)$ e a correspondente frequência angular $\omega$ de pequenas oscilações da partícula em torno desse ponto de equilíbrio são dados por:

- [x] $x_0=+a$ e $\omega=\sqrt{2U_0/(ma^2)}$
- [ ] $x_0=+a$ e $\omega=\sqrt{U_0/(2ma^2)}$
- [ ] $x_0=2a$ e $\omega=\sqrt{U_0/(4ma^2)}$
- [ ] $x_0=-a$ e $\omega=\sqrt{U_0/(2ma^2)}$
- [ ] $x_0=-a$ e $\omega=\sqrt{2U_0/(ma^2)}$

# es
Una partícula de masa $m$ se mueve en una dimensión bajo la acción de una fuerza cuya energía potencial asociada es

$$U(x)=U_0\left(\frac xa+\frac ax\right),$$

donde $U_0$ y $a$ son constantes positivas.

El punto de equilibrio estable $x_0$ del potencial $U(x)$ y la frecuencia angular $\omega$ de las pequeñas oscilaciones de la partícula alrededor de ese punto son:

- [x] $x_0=+a$ y $\omega=\sqrt{2U_0/(ma^2)}$
- [ ] $x_0=+a$ y $\omega=\sqrt{U_0/(2ma^2)}$
- [ ] $x_0=2a$ y $\omega=\sqrt{U_0/(4ma^2)}$
- [ ] $x_0=-a$ y $\omega=\sqrt{U_0/(2ma^2)}$
- [ ] $x_0=-a$ y $\omega=\sqrt{2U_0/(ma^2)}$

# pistas
1. En el equilibrio $U'(x_0)=0$. Es estable si además $U''(x_0)>0$. Aquí hay dos candidatos.
2. Cerca del mínimo, $U$ se comporta como un resorte de constante $U''(x_0)$, y $\omega=\sqrt{U''(x_0)/m}$.

# errores

1. El punto es correcto, pero el $2$ está en el denominador. $U''(a)=\frac{2U_0}{a^2}$, y $\omega=\sqrt{U''(a)/m}$.
2. La frecuencia sale de $U''(2a)$, pero en $2a$ la fuerza no es cero: $U'(2a)=\frac{3U_0}{4a}$.
3. En $x=-a$ la energía potencial tiene un máximo, así que el equilibrio es inestable. Además, el $2$ de la frecuencia está invertido.
4. La frecuencia es correcta, pero $x=-a$ es un máximo de la energía potencial. Ahí el equilibrio es inestable.

# solución
**Puntos de equilibrio.** La fuerza es $F=-U'(x)$, y se anula donde $U'(x)=0$. La derivada de $\dfrac xa$ es $\dfrac1a$, y la de $\dfrac ax$ es $-\dfrac a{x^2}$:

$$U'(x)=U_0\left(\frac1a-\frac a{x^2}\right)=0\quad\Rightarrow\quad x^2=a^2$$

Hay dos puntos, $x=+a$ y $x=-a$.

**Cuál es estable.** El equilibrio es estable en un mínimo de $U$, donde $U''>0$:

$$U''(x)=\frac{2U_0a}{x^3}$$

$$U''(a)=\frac{2U_0}{a^2}>0,\qquad U''(-a)=-\frac{2U_0}{a^2}<0$$

El mínimo está en $x_0=+a$.

**La frecuencia.** Cerca del mínimo se desarrolla $U$ hasta segundo orden en $x-a$. El término lineal es cero porque $U'(a)=0$:

$$U(x)\approx U(a)+\frac12U''(a)(x-a)^2$$

Es la energía de un resorte con constante $U''(a)$. Su frecuencia angular es $\sqrt{\text{constante}/m}$:

$$\omega=\sqrt{\frac{U''(a)}m}=\sqrt{\frac{2U_0}{ma^2}}$$

**Comprobación.** Para $x>0$, una suma $s+\frac1s$ nunca es menor que 2, y vale 2 solo en $s=1$. Con $s=x/a$, el mínimo está en $x=a$, sin derivar. En unidades, $U_0/(ma^2)$ es energía entre masa por longitud al cuadrado, es decir, $1/\mathrm s^2$.

**Error común.** Aceptar $x=-a$ porque también anula la fuerza. Ahí $U$ tiene un máximo, y la partícula se aleja.
