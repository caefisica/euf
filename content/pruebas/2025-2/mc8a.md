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

# errores

1. Tiene un signo cambiado. De $p_y=m\dot y+b(t)x$ se despeja $m\dot y=p_y-b(t)x$, con signo menos.
2. Pone el término en $p_x$. En el lagrangiano, $b(t)$ multiplica a $x\,\dot y$, así que cambia $p_y$, y $p_x=m\dot x$ queda igual.
3. Pone el término en $p_x$ y con $y$. En el lagrangiano, $b(t)$ multiplica a $x\,\dot y$: el que cambia es $p_y$, y lo hace con $x$.
4. Es el hamiltoniano de una partícula libre. Usa $p_y=m\dot y$ y olvida que $x\,\dot y\,b(t)$ también depende de $\dot y$.

# solución
El hamiltoniano se define como

$$\mathcal H=p_x\dot x+p_y\dot y-\mathcal L$$

y se escribe en función de las coordenadas y los momentos. Por eso hay que hallar los momentos, despejar las velocidades y reemplazarlas.

**Momentos canónicos.** Se deriva $\mathcal L$ respecto de cada velocidad. El término $x\,\dot y\,b(t)$ solo contiene $\dot y$:

$$p_x=\frac{\partial\mathcal L}{\partial\dot x}=m\dot x$$

$$p_y=\frac{\partial\mathcal L}{\partial\dot y}=m\dot y+x\,b(t)$$

**Velocidades.** Se despejan:

$$\dot x=\frac{p_x}{m},\qquad\dot y=\frac{p_y-b(t)x}{m}$$

**Hamiltoniano.** Los dos primeros términos de la definición son

$$p_x\dot x+p_y\dot y=m\dot x^2+m\dot y^2+x\,\dot y\,b(t)$$

Al restar $\mathcal L$, el término $x\,\dot y\,b(t)$ se cancela:

$$\mathcal H=m\dot x^2+m\dot y^2-\frac m2\left(\dot x^2+\dot y^2\right)=\frac m2\left(\dot x^2+\dot y^2\right)$$

Se reemplazan las velocidades. En cada término, $\frac m2\cdot\frac1{m^2}=\frac1{2m}$:

$$\mathcal H=\frac{p_x^2}{2m}+\frac{\left[p_y-b(t)x\right]^2}{2m}$$

**Comprobación.** La ecuación de Hamilton $\dot y=\dfrac{\partial\mathcal H}{\partial p_y}=\dfrac{p_y-b(t)x}{m}$ devuelve la definición de $p_y$. Con el signo contrario no lo haría.

**Para recordar.** Es la misma forma que $(\mathbf p-q\mathbf A)^2/2m$, una carga en un campo magnético, con $qA_y=b(t)x$.
