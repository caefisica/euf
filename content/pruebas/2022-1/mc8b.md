---
title: Trabajo de un resorte no lineal estirado 0,1 m
topics: [newton]
paper: true
---
# pt
Quando uma mola é estendida além do seu limite, a lei de Hooke é modificada e neste caso a força restauradora satisfaz $F(x)=-kx+\beta x^3$, onde $k=10\un{N/m}$, enquanto a constante $\beta=100\un{N/m^3}$. O trabalho realizado por esta força quando a mola é alongada por $0{,}1\un{m}$ é:

- [x] $-0{,}0475\un{J}$
- [ ] $-0{,}0175\un{J}$
- [ ] $-0{,}0111\un{J}$
- [ ] $-0{,}0114\un{J}$
- [ ] $-0{,}0976\un{J}$

# es
Cuando un resorte se estira más allá de su límite, la ley de Hooke se modifica, y en este caso la fuerza restauradora cumple $F(x)=-kx+\beta x^3$, donde $k=10\un{N/m}$ y la constante $\beta=100\un{N/m^3}$. El trabajo que realiza esta fuerza cuando el resorte se alarga $0{,}1\un{m}$ es:

# pistas
1. La fuerza cambia con $x$, así que el trabajo es una integral y no un producto.
2. Integra $F(x)$ desde $x=0$ hasta el alargamiento $x_0$. Cada término se integra por separado.

# errores

1. El término cúbico tendría que aportar $0{,}0325\un J$, y $\beta x^4/4$ es solo $0{,}0025\un J$.
2. El término cúbico tendría que quitar casi toda la parte de Hooke, $0{,}0500\un J$. En realidad quita la veinteava parte.
3. El término cúbico tendría que aportar $0{,}0386\un J$, y $\beta x^4/4$ es solo $0{,}0025\un J$.
4. Es casi el doble de los $0{,}0500\un J$ de Hooke. El término $\beta x^3$ debilita la fuerza y reduce el trabajo, no lo aumenta.

# solución
La fuerza cambia con $x$, así que el trabajo no es fuerza por distancia. Hay que sumar los trabajos $F(x)\,\dd x$ de cada tramo pequeño, desde $x=0$, donde el resorte no está deformado, hasta el alargamiento $x_0$:

$$W=\int_0^{x_0}F(x)\,\dd x=\int_0^{x_0}(-kx+\beta x^3)\,\dd x$$

**La integral.** La primitiva de $x$ es $x^2/2$ y la de $x^3$ es $x^4/4$. En $x=0$ las dos son cero:

$$W=\left[-\frac{kx^2}{2}+\frac{\beta x^4}{4}\right]_0^{x_0}=-\frac{kx_0^2}{2}+\frac{\beta x_0^4}{4}$$

**Los números.** Con $x_0=0{,}1\un m$ se tiene $x_0^2=0{,}01\un{m^2}$ y $x_0^4=(0{,}01)^2=0{,}0001\un{m^4}$. El término de Hooke es

$$-\frac{kx_0^2}{2}=-\frac{10\cdot0{,}01}{2}=-0{,}0500\un J$$

y el término cúbico es

$$\frac{\beta x_0^4}{4}=\frac{100\cdot0{,}0001}{4}=0{,}0025\un J$$

La suma da

$$W=-0{,}0500+0{,}0025=-0{,}0475\un J$$

**Comprobación.** El término cúbico debilita la fuerza, así que el módulo debe ser menor que el de Hooke, $0{,}0500\un J$. El signo es negativo porque la fuerza se opone al alargamiento en todo el recorrido: solo cambiaría de sentido en $x=\sqrt{k/\beta}=\sqrt{0{,}1}\approx0{,}32\un m$.

**Error común.** Dar $-0{,}05\un J$ es quedarse solo con la parte de Hooke. El término cúbico es pequeño, pero las alternativas tienen tres cifras y se nota.
