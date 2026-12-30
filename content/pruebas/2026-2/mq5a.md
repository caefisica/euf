---
title: Energía mínima con paredes en x y condición periódica en y
topics: [potenciales-1d]
paper: true
---
# pt
Uma partícula de massa $m$ se move no plano $(x,y)$, sujeita apenas ao confinamento por paredes infinitas em $x=0$ e $x=a$, enquanto a direção $y$ está sujeita à condição periódica de contorno, ou seja, a função de onda satisfaz

$$\psi(0,y)=\psi(a,y)=0,\qquad\psi(x,y+b)=\psi(x,y).$$

Para uma solução separável da forma $\psi(x,y)=X(x)Y(y)$, qual é a energia do estado fundamental do sistema?

- [x] $E_0=\dfrac{\hbar^2\pi^2}{2ma^2}$
- [ ] $E_0=\dfrac{2\pi^2\hbar^2}{mb^2}$
- [ ] $E_0=\dfrac{\hbar^2}{2m}\left(\dfrac{\pi^2}{a^2}+\dfrac{4\pi^2}{b^2}\right)$
- [ ] $E_0=\dfrac{\hbar^2\pi^2}{ma^2}$
- [ ] $E_0=0$

# es
Una partícula de masa $m$ se mueve en el plano $(x,y)$, confinada solo por paredes infinitas en $x=0$ y $x=a$, mientras que la dirección $y$ tiene una condición de contorno periódica, es decir, la función de onda cumple

$$\psi(0,y)=\psi(a,y)=0,\qquad\psi(x,y+b)=\psi(x,y).$$

Para una solución separable de la forma $\psi(x,y)=X(x)Y(y)$, ¿cuál es la energía del estado fundamental del sistema?

# pistas
1. La energía es la suma de dos partes, una por cada dirección.
2. En $x$ es el pozo infinito de siempre. ¿Cuál es su menor número cuántico?
3. En $y$, las soluciones son $e^{iky}$ con $kb=2\pi n$. ¿Se permite $n=0$?

# errores
1. Es la energía del primer estado excitado en $y$, y le falta la parte de $x$, que nunca es cero.
2. Usa $n=1$ también en $y$. Con la condición periódica se permite $n=0$: una función constante, con energía cero.
3. Es el doble de lo correcto: cuenta dos veces la energía del pozo, como si también hubiera paredes a distancia $a$ en $y$.
4. Sería así sin paredes. En $x$ la función tiene que ser cero en los bordes sin ser cero en todas partes, y eso cuesta energía.

# solución
Entre las paredes la partícula es libre. Con $\psi=X(x)Y(y)$, la ecuación de Schrödinger se separa en una por cada dirección, y $E=E_x+E_y$.

**Dirección $x$.** Es un pozo infinito de ancho $a$. Las soluciones que valen cero en los dos bordes son $X=\sen(n_x\pi x/a)$, con $n_x=1,2,3,\ldots$:

$$E_x=\frac{\hbar^2\pi^2n_x^2}{2ma^2}$$

El valor $n_x=0$ no sirve, porque da $X=0$ en todas partes. El mínimo es $n_x=1$.

**Dirección $y$.** Las soluciones son $Y=e^{iky}$. La condición $Y(y+b)=Y(y)$ exige $e^{ikb}=1$:

$$k=\frac{2\pi n_y}{b},\quad n_y=0,\pm1,\pm2,\ldots\qquad E_y=\frac{\hbar^2k^2}{2m}=\frac{2\pi^2\hbar^2n_y^2}{mb^2}$$

Aquí $n_y=0$ sí sirve: $Y$ es constante, cumple la condición y no es cero. El mínimo es $E_y=0$.

**Estado fundamental.** Con $n_x=1$ y $n_y=0$:

$$E_0=\frac{\hbar^2\pi^2}{2ma^2}$$

**Comprobación.** El resultado no depende de $b$. En la dirección periódica no hay paredes, así que hacerla más corta o más larga no cambia la energía mínima.
