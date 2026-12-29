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

# errores

1. En $x=a/2$ la fuerza no se anula, porque $a^3/x^2$ vale $4a$. La frecuencia $\omega$ sale de mirar solo el término $-m\omega^2x$.
2. Divide entre $\sqrt3$ en vez de multiplicar. La segunda parte de la fuerza también empuja hacia $a$, así que la frecuencia sube.
3. La frecuencia es correcta, pero en $x=2a$ la fuerza no se anula: $a^3/x^2$ vale solo $a/4$.
4. Mira solo el término $-m\omega^2x$. La otra parte de la fuerza también cambia con $x$ y hace el resorte tres veces más duro.

# solución
**Equilibrio.** Es el punto donde la fuerza vale cero:

$$x-\frac{a^3}{x^2}=0\quad\Rightarrow\quad x^3=a^3$$

La única solución real es $x_0=a$.

**Fuerza cerca del equilibrio.** Sea $\xi=x-a$ la distancia al equilibrio. Para $\xi$ pequeño se desarrolla $F$ a primer orden:

$$F(a+\xi)\approx F(a)+F'(a)\,\xi$$

Como $F(a)=0$, queda $F\approx F'(a)\,\xi$. Es la fuerza de un resorte, $-k\xi$, con $k=-F'(a)$.

**Derivada.** La derivada de $a^3x^{-2}$ es $-2a^3x^{-3}$, así que

$$F'(x)=-m\omega^2\left(1+\frac{2a^3}{x^3}\right)$$

$$k=-F'(a)=m\omega^2(1+2)=3m\omega^2$$

Es positiva: la fuerza devuelve la partícula a $x_0$ y el equilibrio es estable.

**Frecuencia.** La ecuación $m\ddot\xi=-k\xi$ es la de un oscilador armónico con frecuencia angular

$$\Omega=\sqrt{\frac{k}{m}}=\sqrt3\,\omega$$

**Error común.** La frecuencia $\omega$ sale de mirar solo el término $-m\omega^2x$. La otra parte de la fuerza también cambia con $x$, y hace el resorte tres veces más duro.
