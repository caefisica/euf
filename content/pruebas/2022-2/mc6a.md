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

# errores

1. En $x=a/2$ la fuerza no se anula, porque $a^4/x^3$ vale $8a$. El período $2\pi/\omega$ sale de mirar solo el término $-m\omega^2x$.
2. La posición es correcta, pero $1/\omega$ no es el período. Falta el $2\pi$ y la frecuencia de la oscilación es $2\omega$, no $\omega$.
3. El período es correcto, pero en $x=2a$ la fuerza no se anula: $a^4/x^3$ vale solo $a/8$.
4. Usa $k/m=4\omega^2$ sin sacar bien la raíz y toma $4\omega$ como frecuencia. La raíz es $2\omega$.

# solución
**Equilibrio.** Es el punto donde la fuerza vale cero:

$$x-\frac{a^4}{x^3}=0\quad\Rightarrow\quad x^4=a^4$$

En la región $x>0$, la única solución es $x_0=a$.

**Fuerza cerca del equilibrio.** Sea $\xi=x-a$ la distancia al equilibrio. Para $\xi$ pequeño se desarrolla $F$ a primer orden:

$$F(a+\xi)\approx F(a)+F'(a)\,\xi$$

Como $F(a)=0$, queda $F\approx F'(a)\,\xi$. Es la fuerza de un resorte, $-k\xi$, con $k=-F'(a)$.

**Derivada.** La derivada de $a^4x^{-3}$ es $-3a^4x^{-4}$, así que

$$F'(x)=-m\omega^2\left(1+\frac{3a^4}{x^4}\right)$$

$$k=-F'(a)=m\omega^2(1+3)=4m\omega^2$$

Es positiva: la fuerza devuelve la partícula a $x_0$ y el equilibrio es estable.

**Período.** La ecuación $m\ddot\xi=-k\xi$ es la de un oscilador armónico con frecuencia angular

$$\Omega=\sqrt{\frac{k}{m}}=2\omega$$

$$T=\frac{2\pi}{\Omega}=\frac{2\pi}{2\omega}=\frac\pi\omega$$

**Error común.** El período $2\pi/\omega$ sale de mirar solo el término $-m\omega^2x$. La otra parte de la fuerza también cambia con $x$, y hace el resorte cuatro veces más duro.
