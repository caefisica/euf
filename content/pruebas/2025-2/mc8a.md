---
title: Hamiltoniano con un término x ẏ b(t)
topics: [lagrange]
paper: true
---
# pt
Considere uma partícula de massa $m$ em um sistema bidimensional, sob ação de forças tais que a sua lagrangiana é dada por

$$\mathcal L(x,y,\dot x,\dot y,t)=\frac m2\left(\dot x^2+\dot y^2\right)+x\,\dot y\,b(t),$$

onde $b(t)$ é uma função conhecida do tempo. Determine a hamiltoniana $\mathcal H(x,y,p_x,p_y,t)$ correspondente a esse sistema.

- [x] $\mathcal H=\dfrac{1}{2m}p_x^2+\dfrac{1}{2m}\left[p_y-b(t)x\right]^2$
- [ ] $\mathcal H=\dfrac{1}{2m}p_x^2+\dfrac{1}{2m}\left[p_y+b(t)x\right]^2$
- [ ] $\mathcal H=\dfrac{1}{2m}\left[p_x+b(t)y\right]^2+\dfrac{1}{2m}p_y^2$
- [ ] $\mathcal H=\dfrac{1}{2m}\left[p_x-b(t)y\right]^2+\dfrac{1}{2m}p_y^2$
- [ ] $\mathcal H=\dfrac{1}{2m}p_x^2+\dfrac{1}{2m}p_y^2$

# es
Considera una partícula de masa $m$ en un sistema bidimensional, sometida a fuerzas tales que su lagrangiano es

$$\mathcal L(x,y,\dot x,\dot y,t)=\frac m2\left(\dot x^2+\dot y^2\right)+x\,\dot y\,b(t),$$

donde $b(t)$ es una función conocida del tiempo. Determina el hamiltoniano $\mathcal H(x,y,p_x,p_y,t)$ de este sistema.

# pistas
1. Halla los dos momentos canónicos, $p_x=\dfrac{\partial\mathcal L}{\partial\dot x}$ y $p_y=\dfrac{\partial\mathcal L}{\partial\dot y}$. ¿En cuál entra el término con $b(t)$?
2. Despeja $\dot x$ y $\dot y$ en función de los momentos.
3. Forma $\mathcal H=p_x\dot x+p_y\dot y-\mathcal L$ y deja todo en función de $x$, $p_x$ y $p_y$. El término lineal en $\dot y$ se cancela.

# solución
Los momentos canónicos son

$$p_x=m\dot x,\qquad p_y=m\dot y+x\,b(t)$$

de donde

$$\dot x=\frac{p_x}{m},\qquad\dot y=\frac{p_y-b(t)x}{m}$$

En $\mathcal H=p_x\dot x+p_y\dot y-\mathcal L$, el término $x\dot yb(t)$ aparece una vez en $p_y\dot y$ y otra en $\mathcal L$, y se cancela:

$$\mathcal H=m\dot x^2+m\dot y^2-\frac m2\left(\dot x^2+\dot y^2\right)=\frac m2\left(\dot x^2+\dot y^2\right)$$

En función de los momentos:

$$\mathcal H=\frac{p_x^2}{2m}+\frac{\left[p_y-b(t)x\right]^2}{2m}$$

**Comprobación.** La ecuación de Hamilton $\dot y=\dfrac{\partial\mathcal H}{\partial p_y}=\dfrac{p_y-b(t)x}{m}$ devuelve la definición de $p_y$. Con el signo contrario no lo haría.

**Para recordar.** Es la misma forma que $(\mathbf p-q\mathbf A)^2/2m$, una carga en un campo magnético, con $qA_y=b(t)x$.
