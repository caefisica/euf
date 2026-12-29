---
title: Ecuaciones de movimiento con un término x ẏ b(t)
topics: [lagrange]
paper: true
---
# pt
Considere uma partícula de massa $m$ em um sistema bidimensional, sob ação de forças tais que a sua Lagrangiana é dada por

$$\mathcal L(x,y,\dot x,\dot y,t)=\frac m2\left(\dot x^2+\dot y^2\right)+x\,\dot y\,b(t),$$

onde $b(t)$ é uma função conhecida do tempo. Determine as equações de movimento correspondentes a esse sistema como funções de $x$, de $y$ e de suas respectivas derivadas.

- [x] (I) $m\ddot x-\dot yb(t)=0$; (II) $m\ddot y+\dot xb(t)+x\dfrac{d}{dt}b(t)=0$
- [ ] (I) $m\ddot x-\dot yb(t)=0$; (II) $m\ddot y+\dot xb(t)=0$
- [ ] (I) $m\ddot x+\dot yb(t)=0$; (II) $m\ddot y-\dot xb(t)-x\dfrac{d}{dt}b(t)=0$
- [ ] (I) $m\ddot x+\dot yb(t)=0$; (II) $m\ddot y-\dot xb(t)=0$
- [ ] (I) $m\ddot x-\dot yb(t)=0$; (II) $m\ddot y+x\dfrac{d}{dt}b(t)=0$

# es
Considera una partícula de masa $m$ en un sistema bidimensional, sometida a fuerzas tales que su lagrangiano es

$$\mathcal L(x,y,\dot x,\dot y,t)=\frac m2\left(\dot x^2+\dot y^2\right)+x\,\dot y\,b(t),$$

donde $b(t)$ es una función conocida del tiempo. Determina las ecuaciones de movimiento de este sistema en función de $x$, de $y$ y de sus respectivas derivadas.

# pistas
1. Aplica $\dfrac{\dd}{\dd t}\dfrac{\partial\mathcal L}{\partial\dot q}=\dfrac{\partial\mathcal L}{\partial q}$ una vez para $x$ y otra para $y$.
2. En la ecuación de $x$, el término $x\dot yb(t)$ aparece en $\partial\mathcal L/\partial x$. En la de $y$ aparece en $\partial\mathcal L/\partial\dot y$.
3. La derivada respecto del tiempo es total: en el producto $x\,b(t)$ cambian los dos factores.

# errores

1. Al derivar $x\,b(t)$ respecto del tiempo, trata $b$ como constante. Falta el término $x\,\dd b/\dd t$.
2. Tiene cambiados los signos de todos los términos con $b$. De $\frac{\dd}{\dd t}(m\dot x)=\frac{\partial\mathcal L}{\partial x}=\dot y\,b$ sale $m\ddot x-\dot y\,b=0$.
3. Tiene cambiados los signos de los términos con $b$ y además falta $x\,\dd b/\dd t$, porque $b$ depende del tiempo.
4. Al derivar $x\,b(t)$ respecto del tiempo, trata $x$ como constante. Falta el término $\dot x\,b(t)$.

# solución
Las ecuaciones de movimiento son las de Euler-Lagrange, una por cada coordenada $q$:

$$\frac{\dd}{\dd t}\frac{\partial\mathcal L}{\partial\dot q}-\frac{\partial\mathcal L}{\partial q}=0$$

**Para $x$.** La velocidad $\dot x$ solo está en la energía cinética, y $x$ solo en el último término:

$$\frac{\partial\mathcal L}{\partial\dot x}=m\dot x,\qquad\frac{\partial\mathcal L}{\partial x}=\dot y\,b(t)$$

La derivada en el tiempo de $m\dot x$ es $m\ddot x$:

$$m\ddot x-\dot y\,b(t)=0$$

**Para $y$.** La velocidad $\dot y$ está en los dos términos, y el lagrangiano no depende de $y$:

$$\frac{\partial\mathcal L}{\partial\dot y}=m\dot y+x\,b(t),\qquad\frac{\partial\mathcal L}{\partial y}=0$$

$$\frac{\dd}{\dd t}\left[m\dot y+x\,b(t)\right]=0$$

Tanto $x$ como $b$ cambian en el tiempo, así que se usa la regla del producto:

$$m\ddot y+\dot x\,b(t)+x\,\frac{\dd b}{\dd t}=0$$

**Comprobación.** Si $b$ es constante, quedan $m\ddot x=b\dot y$ y $m\ddot y=-b\dot x$. La fuerza es perpendicular a la velocidad, como la de un campo magnético uniforme, y la rapidez no cambia.

**Error común.** Derivar $x\,b(t)$ como si solo cambiara uno de los factores. Falta entonces $x\,\dd b/\dd t$ o $\dot x\,b$.
