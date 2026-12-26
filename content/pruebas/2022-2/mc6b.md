---
title: Pequeñas oscilaciones con una fuerza inversa al cuadrado
topics: [oscilaciones]
paper: true
---
# pt
Uma partícula de massa $m$ move-se em uma dimensão na região $x>0$ sob a ação da força $F=-m\omega^2\left(x-a^3/x^2\right)$, em que $\omega$ e $a$ são constantes. A posição de equilíbrio e a frequência angular de pequenas oscilações ao seu redor são, respectivamente:

- [x] $a$ e $\sqrt3\omega$
- [ ] $a/2$ e $\omega$
- [ ] $a$ e $\omega/\sqrt3$
- [ ] $2a$ e $\sqrt3\omega$
- [ ] $a$ e $\omega$

# es
Una partícula de masa $m$ se mueve en una dimensión en la región $x>0$ bajo la acción de la fuerza $F=-m\omega^2\left(x-a^3/x^2\right)$, donde $\omega$ y $a$ son constantes. La posición de equilibrio y la frecuencia angular de las pequeñas oscilaciones a su alrededor son, respectivamente:

- [x] $a$ y $\sqrt3\omega$
- [ ] $a/2$ y $\omega$
- [ ] $a$ y $\omega/\sqrt3$
- [ ] $2a$ y $\sqrt3\omega$
- [ ] $a$ y $\omega$

# pistas
1. En el equilibrio la fuerza vale cero.
2. Cerca del equilibrio la fuerza se parece a la de un resorte: $F\approx-k(x-x_0)$, con $k=-F'(x_0)$.
3. La frecuencia angular de las oscilaciones es $\sqrt{k/m}$, que no tiene por qué ser la $\omega$ del enunciado.

# solución
**Equilibrio.** $F=0$ pide $x=a^3/x^2$, es decir $x^3=a^3$. En la región $x>0$, la solución es $x_0=a$.

**Oscilaciones.** La constante del resorte equivalente es menos la derivada de la fuerza en $x_0$:

$$k=-F'(x)=m\omega^2\left(1+\frac{2a^3}{x^3}\right)$$

$$k=-F'(a)=3m\omega^2$$

Es positiva, así que el equilibrio es estable. Entonces

$$\Omega=\sqrt{\frac{k}{m}}=\sqrt3\,\omega$$

**Error común.** La frecuencia $\omega$ sale de mirar solo el término $-m\omega^2x$. La otra parte de la fuerza también cambia con $x$, y hace el resorte tres veces más duro.
