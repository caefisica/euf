---
title: Oscilador con carga 2e en un campo eléctrico débil
topics: [perturbaciones, oscilador]
paper: true
---
# pt
Uma partícula sem spin, de massa $m$ e carga $q=2e$, está sujeita a um potencial harmônico unidimensional, de modo que seu hamiltoniano é

$$H_0=\frac{P^2}{2m}+\frac12m\omega^2X^2,$$

onde $\omega$ denota a frequência angular do oscilador. Aplica-se ao sistema um campo elétrico uniforme de intensidade $E$, que introduz no hamiltoniano a perturbação $H_1=-qEX$, onde $X$ denota o operador posição. Supondo que $E$ seja suficientemente pequeno para que a teoria de perturbações seja aplicável, calcule o módulo da correção na energia do estado fundamental do sistema em ordem mais baixa não nula em $E$.

*Observação:* se necessário, use que os autoestados de energia e respectivos autovalores para o sistema não perturbado são $\ket n$ e $E_n=\hbar\omega\left(n+\frac12\right)$. No formalismo dos operadores de escada, o operador de abaixamento

$$a=\sqrt{\frac{m\omega}{2\hbar}}X+i\sqrt{\frac1{2\hbar m\omega}}P,$$

escrito em termos dos operadores de posição $X$ e momento $P$, e seu hermitiano conjugado $a^\dagger$, que é o operador de levantamento, atuam em $\ket n$ segundo $a\ket n=\sqrt n\ket{n-1}$ e $a^\dagger\ket n=\sqrt{n+1}\ket{n+1}$.

- [x] $\dfrac{2e^2E^2}{m\omega^2}$
- [ ] $2eE\sqrt{\dfrac{\hbar}{m\omega}}$
- [ ] $\dfrac{4e^2E^2}{m\omega^2}$
- [ ] $2eE\sqrt{\dfrac{2\hbar}{m\omega}}$
- [ ] $\dfrac{16e^4E^4}{\hbar m^2\omega^5}$

# es
Una partícula sin espín, de masa $m$ y carga $q=2e$, está sujeta a un potencial armónico unidimensional, de modo que su hamiltoniano es

$$H_0=\frac{P^2}{2m}+\frac12m\omega^2X^2,$$

donde $\omega$ es la frecuencia angular del oscilador. Se aplica al sistema un campo eléctrico uniforme de intensidad $E$, que agrega al hamiltoniano la perturbación $H_1=-qEX$, donde $X$ es el operador posición. Si $E$ es lo bastante pequeño para poder aplicar la teoría de perturbaciones, calcula el módulo de la corrección a la energía del estado fundamental en el orden más bajo en $E$ que no se anula.

*Observación:* si lo necesitas, usa que los autoestados de energía del sistema sin perturbar y sus autovalores son $\ket n$ y $E_n=\hbar\omega\left(n+\frac12\right)$. En el formalismo de los operadores de escalera, el operador de bajada

$$a=\sqrt{\frac{m\omega}{2\hbar}}X+i\sqrt{\frac1{2\hbar m\omega}}P,$$

escrito con los operadores posición $X$ y momento $P$, y su conjugado hermítico $a^\dagger$, que es el operador de subida, actúan sobre $\ket n$ según $a\ket n=\sqrt n\ket{n-1}$ y $a^\dagger\ket n=\sqrt{n+1}\ket{n+1}$.

# pistas
1. ¿Cuánto vale $\langle0|X|0\rangle$? Mira la paridad del estado fundamental.
2. Si el primer orden se anula, pasa al segundo: $\sum_{n\ne0}\dfrac{|\langle n|H_1|0\rangle|^2}{E_0-E_n}$.
3. Escribe $X$ con $a$ y $a^\dagger$. ¿A qué estados lleva a $\ket0$?

# errores
1. Es lineal en $E$, como una corrección de primer orden. Esa se anula, porque $\langle0|X|0\rangle=0$.
2. Pierde el $\frac12$ que viene de $\sqrt{\hbar/(2m\omega)}$ al elevar al cuadrado. Sale el doble de lo correcto.
3. Es lineal en $E$. El valor medio de $X$ en el estado fundamental es cero, así que la primera corrección que queda va como $E^2$.
4. Va como $E^4$. La corrección con $E^2$ ya es distinta de cero, así que el orden más bajo es ese.

# solución
En $a^\dagger$ el término con $P$ cambia de signo. Al sumar $a+a^\dagger$ ese término se cancela y se despeja la posición:

$$X=\sqrt{\frac{\hbar}{2m\omega}}\left(a+a^\dagger\right)$$

Sobre el estado fundamental, $a\ket0=0$ y $a^\dagger\ket0=\ket1$. Queda $X\ket0=\sqrt{\dfrac{\hbar}{2m\omega}}\ket1$.

**Primer orden.** Es el valor medio de la perturbación. $X\ket0$ es proporcional a $\ket1$, que es ortogonal a $\ket0$:

$$\langle0|H_1|0\rangle=-qE\langle0|X|0\rangle=0$$

**Segundo orden.** La corrección suma sobre los demás niveles:

$$\Delta E=\sum_{n\ne0}\frac{|\langle n|H_1|0\rangle|^2}{E_0-E_n}$$

Solo contribuye $n=1$, con $\langle1|H_1|0\rangle=-qE\sqrt{\dfrac{\hbar}{2m\omega}}$ y $E_0-E_1=-\hbar\omega$:

$$\Delta E=-\frac{q^2E^2}{\hbar\omega}\,\frac{\hbar}{2m\omega}$$

$$\Delta E=-\frac{q^2E^2}{2m\omega^2}$$

Con $q=2e$, el módulo es $|\Delta E|=\dfrac{4e^2E^2}{2m\omega^2}=\dfrac{2e^2E^2}{m\omega^2}$.

**Comprobación.** Este problema tiene solución exacta. Al completar el cuadrado,

$$\begin{aligned}\frac12m\omega^2X^2-qEX&=\frac12m\omega^2\left(X-\frac{qE}{m\omega^2}\right)^2\\&\quad-\frac{q^2E^2}{2m\omega^2}\end{aligned}$$

El oscilador solo se desplaza, y todos sus niveles bajan justo $q^2E^2/(2m\omega^2)$.

**Error común.** Perder el factor $\frac12$ que viene de $\sqrt{\hbar/(2m\omega)}$ al elevar al cuadrado. Así sale $\dfrac{4e^2E^2}{m\omega^2}$, el doble de lo correcto.
