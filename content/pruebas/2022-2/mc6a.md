---
title: Pequeñas oscilaciones con una fuerza inversa al cubo
topics: [oscilaciones]
paper: true
---
# pt
Uma partícula de massa $m$ move-se em uma dimensão na região $x>0$ sob a ação da força $F=-m\omega^2\left(x-a^4/x^3\right)$, em que $\omega$ e $a$ são constantes. A posição de equilíbrio e o período de pequenas oscilações ao seu redor são, respectivamente:

- [x] $a$ e $\pi/\omega$
- [ ] $a/2$ e $2\pi/\omega$
- [ ] $a$ e $1/\omega$
- [ ] $2a$ e $\pi/\omega$
- [ ] $a$ e $\pi/2\omega$

# es
Una partícula de masa $m$ se mueve en una dimensión en la región $x>0$ bajo la acción de la fuerza $F=-m\omega^2\left(x-a^4/x^3\right)$, donde $\omega$ y $a$ son constantes. La posición de equilibrio y el período de las pequeñas oscilaciones a su alrededor son, respectivamente:

- [x] $a$ y $\pi/\omega$
- [ ] $a/2$ y $2\pi/\omega$
- [ ] $a$ y $1/\omega$
- [ ] $2a$ y $\pi/\omega$
- [ ] $a$ y $\pi/2\omega$

# pistas
1. En el equilibrio la fuerza vale cero.
2. Cerca del equilibrio la fuerza se parece a la de un resorte: $F\approx-k(x-x_0)$, con $k=-F'(x_0)$.
3. La frecuencia angular de las oscilaciones es $\sqrt{k/m}$, que no tiene por qué ser la $\omega$ del enunciado.

# solución
**Equilibrio.** $F=0$ pide $x=a^4/x^3$, es decir $x^4=a^4$. En la región $x>0$, la solución es $x_0=a$.

**Oscilaciones.** La constante del resorte equivalente es menos la derivada de la fuerza en $x_0$:

$$k=-F'(x)=m\omega^2\left(1+\frac{3a^4}{x^4}\right)$$

$$k=-F'(a)=4m\omega^2$$

Es positiva, así que el equilibrio es estable. Entonces

$$\Omega=\sqrt{\frac{k}{m}}=2\omega,\qquad T=\frac{2\pi}{\Omega}=\frac\pi\omega$$

**Error común.** El período $2\pi/\omega$ sale de mirar solo el término $-m\omega^2x$. La otra parte de la fuerza también cambia con $x$, y hace el resorte cuatro veces más duro.
