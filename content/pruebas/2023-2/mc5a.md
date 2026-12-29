---
title: "Trabajo a lo largo de una parábola: F = a(4xy, 3y²)"
topics: [newton]
paper: true
---
# pt
Uma partícula de massa $m$ se move em duas dimensões sob a ação da força

$$\mathbf F=a\left(4xy\hat x+3y^2\hat y\right),$$

onde $a$ é uma constante positiva. Determine o trabalho $W$ realizado pela força $\mathbf F$ quando a partícula se movimenta ao longo da parábola $y=x^2/c$, da origem do sistema de coordenadas até a posição $\mathbf r=c\left(\hat x+\hat y\right)$, onde $c$ é uma constante positiva.

- [x] $W=2ac^3$
- [ ] $W=ac^3$
- [ ] $W=3ac^3$
- [ ] $W=4ac^3$
- [ ] $W=5ac^3$

# es
Una partícula de masa $m$ se mueve en dos dimensiones bajo la acción de la fuerza

$$\mathbf F=a\left(4xy\hat x+3y^2\hat y\right),$$

donde $a$ es una constante positiva. Determina el trabajo $W$ que hace la fuerza $\mathbf F$ cuando la partícula se mueve a lo largo de la parábola $y=x^2/c$, desde el origen de coordenadas hasta la posición $\mathbf r=c\left(\hat x+\hat y\right)$, donde $c$ es una constante positiva.

# pistas
1. El trabajo es $W=\displaystyle\int F_x\,\dd x+\int F_y\,\dd y$ sobre la trayectoria.
2. En la primera integral reemplaza $y$ por $x^2/c$. La segunda solo tiene $y$.
3. Tanto $x$ como $y$ van de $0$ a $c$.

# errores

1. Cuenta solo una de las dos integrales. La de $x$ y la de $y$ valen $ac^3$ cada una.
2. Es el trabajo por otro camino: subir primero por el eje $y$ y avanzar después por la recta $y=c$.
3. Olvida el $\frac13$ al integrar $3y^2$, y esa parte sale $3ac^3$ en vez de $ac^3$.
4. Olvida el $\frac14$ al integrar $4x^3/c$, y esa parte sale $4ac^3$ en vez de $ac^3$.

# solución
El trabajo es la integral de la fuerza a lo largo del camino. Con $\dd\mathbf r=\dd x\,\hat x+\dd y\,\hat y$ se separa en dos:

$$W=\int\mathbf F\cdot\dd\mathbf r=\int F_x\,\dd x+\int F_y\,\dd y$$

La partícula va de $(0,0)$ a $(c,c)$, así que $x$ y $y$ van de $0$ a $c$.

**Integral en $x$.** $F_x=4axy$ depende también de $y$. Sobre la trayectoria $y=x^2/c$:

$$\int_0^c4a\,x\,\frac{x^2}{c}\,\dd x=\frac{4a}{c}\int_0^cx^3\,\dd x$$

$$=\frac{4a}{c}\cdot\frac{c^4}{4}=ac^3$$

**Integral en $y$.** $F_y=3ay^2$ solo depende de $y$, y no hace falta reemplazar nada:

$$\int_0^c3a\,y^2\,\dd y=3a\cdot\frac{c^3}{3}=ac^3$$

**Suma.**

$$W=ac^3+ac^3=2ac^3$$

**Comprobación.** La fuerza es $a$ por una longitud al cuadrado, y el trabajo es $a$ por una longitud al cubo.

**Error común.** Ir por la recta $y=x$. Esta fuerza no es conservativa, porque $\partial F_y/\partial x=0$ y $\partial F_x/\partial y=4ax$. Por la recta el trabajo sería $\frac73ac^3$, así que la trayectoria importa.
