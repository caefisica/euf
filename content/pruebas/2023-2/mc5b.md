---
title: "Trabajo a lo largo de una parábola: F = a(5y², 4x²)"
topics: [newton]
paper: true
---
# pt
Uma partícula de massa $m$ se move em duas dimensões sob a ação da força

$$\mathbf F=a\left(5y^2\hat x+4x^2\hat y\right),$$

onde $a$ é uma constante positiva. Determine o trabalho $W$ realizado pela força $\mathbf F$ quando a partícula se movimenta ao longo da parábola $y=x^2/c$, da origem do sistema de coordenadas até a posição $\mathbf r=c\left(\hat x+\hat y\right)$, onde $c$ é uma constante positiva.

- [x] $W=3ac^3$
- [ ] $W=ac^3$
- [ ] $W=2ac^3$
- [ ] $W=4ac^3$
- [ ] $W=5ac^3$

# es
Una partícula de masa $m$ se mueve en dos dimensiones bajo la acción de la fuerza

$$\mathbf F=a\left(5y^2\hat x+4x^2\hat y\right),$$

donde $a$ es una constante positiva. Determina el trabajo $W$ que hace la fuerza $\mathbf F$ cuando la partícula se mueve a lo largo de la parábola $y=x^2/c$, desde el origen de coordenadas hasta la posición $\mathbf r=c\left(\hat x+\hat y\right)$, donde $c$ es una constante positiva.

# pistas
1. El trabajo es $W=\displaystyle\int F_x\,\dd x+\int F_y\,\dd y$ sobre la trayectoria.
2. En cada integral debe quedar una sola variable. Sobre la parábola, $y^2=x^4/c^2$ y $x^2=cy$.
3. Tanto $x$ como $y$ van de $0$ a $c$.

# errores

1. Cuenta solo la integral en $x$. Falta la de $y$, que vale $2ac^3$.
2. Cuenta solo la integral en $y$. Falta la de $x$, que vale $ac^3$.
3. Es el trabajo por otro camino: avanzar primero por el eje $x$ y subir después por la recta $x=c$.
4. Es el trabajo por otro camino: subir primero por el eje $y$ y avanzar después por la recta $y=c$.

# solución
El trabajo es la integral de la fuerza a lo largo del camino. Con $\dd\mathbf r=\dd x\,\hat x+\dd y\,\hat y$ se separa en dos:

$$W=\int\mathbf F\cdot\dd\mathbf r=\int F_x\,\dd x+\int F_y\,\dd y$$

La partícula va de $(0,0)$ a $(c,c)$, así que $x$ y $y$ van de $0$ a $c$. Cada integral debe quedar en su propia variable, y la trayectoria $y=x^2/c$ permite el cambio.

**Integral en $x$.** $F_x=5ay^2$, con $y^2=x^4/c^2$:

$$\int_0^c5a\,\frac{x^4}{c^2}\,\dd x=\frac{5a}{c^2}\cdot\frac{c^5}{5}=ac^3$$

**Integral en $y$.** $F_y=4ax^2$, con $x^2=cy$:

$$\int_0^c4a\,cy\,\dd y=4ac\cdot\frac{c^2}{2}=2ac^3$$

**Suma.**

$$W=ac^3+2ac^3=3ac^3$$

**Comprobación.** Con el parámetro $x=cs$, $y=cs^2$ y $s$ de $0$ a $1$, el integrando es $ac^3(5s^4+8s^3)$, y su integral es $ac^3(1+2)$.

**Error común.** Quedarse con una sola de las dos integrales, o sacar $x^2$ de la integral en $y$ como si fuera constante. Sobre la parábola, $x$ cambia junto con $y$.
