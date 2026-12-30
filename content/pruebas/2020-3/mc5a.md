---
title: Momento angular de una trayectoria en tres dimensiones
topics: [newton]
paper: true
---
# en
A particle of mass $m$ moves in three dimensions and its trajectory is given by

$$\mathbf r(t)=at^2\,\hat x+bt^4\,\hat y+c\,\hat z,$$

where $a$, $b$ and $c$ are positive constants. The particle's angular momentum $\mathbf L(t)$ as a function of time is given by:

- [x] $\mathbf L(t)=m\left(-4bct^3\hat x+2act\,\hat y+2abt^5\hat z\right)$
- [ ] $\mathbf L(t)=m\left(+4bct^3\hat x+2act\,\hat y+2abt^5\hat z\right)$
- [ ] $\mathbf L(t)=m\left(-4bct^3\hat x+2act\,\hat y-2abt^5\hat z\right)$
- [ ] $\mathbf L(t)=m\left(+4bct^3\hat x-2act\,\hat y+2abt^5\hat z\right)$
- [ ] None of the other alternatives are correct.

# es
Una partícula de masa $m$ se mueve en tres dimensiones y su trayectoria es

$$\mathbf r(t)=at^2\,\hat x+bt^4\,\hat y+c\,\hat z,$$

donde $a$, $b$ y $c$ son constantes positivas. El momento angular $\mathbf L(t)$ de la partícula en función del tiempo es:

- [x] $\mathbf L(t)=m\left(-4bct^3\hat x+2act\,\hat y+2abt^5\hat z\right)$
- [ ] $\mathbf L(t)=m\left(+4bct^3\hat x+2act\,\hat y+2abt^5\hat z\right)$
- [ ] $\mathbf L(t)=m\left(-4bct^3\hat x+2act\,\hat y-2abt^5\hat z\right)$
- [ ] $\mathbf L(t)=m\left(+4bct^3\hat x-2act\,\hat y+2abt^5\hat z\right)$
- [ ] Ninguna de las otras alternativas es correcta.

# pistas
1. $\mathbf L=m\,\mathbf r\times\mathbf v$. Deriva primero la posición.
2. La componente $z$ de la velocidad es cero, así que varios términos desaparecen.
3. $L_x=m(yv_z-zv_y)$, y las otras componentes salen con el cambio cíclico $x\to y\to z\to x$.

# errores
1. Tiene cambiado el signo de $L_x$. Como $v_z=0$, $L_x=-mzv_y$, que es negativo.
2. Tiene cambiado el signo de $L_z$: $xv_y-yv_x=4abt^5-2abt^5$ es positivo.
3. Tiene cambiados los signos de $L_x$ y $L_y$. Las componentes en $x$ e $y$ salen así con $\mathbf v\times\mathbf r$.
4. Sí hay una opción correcta. Revisa los signos del producto vectorial, componente por componente.

# solución
Derivamos la posición y calculamos el producto vectorial $\mathbf L=m\,\mathbf r\times\mathbf v$ por componentes.

**Velocidad.**

$$\mathbf v=2at\,\hat x+4bt^3\,\hat y$$

**Componentes.** Con $x=at^2$, $y=bt^4$, $z=c$ y $v_z=0$:

$$L_x=m(yv_z-zv_y)=-4mbct^3$$

$$L_y=m(zv_x-xv_z)=2mact$$

$$L_z=m(xv_y-yv_x)=m(4abt^5-2abt^5)=2mabt^5$$

**Resultado.**

$$\mathbf L(t)=m\left(-4bct^3\hat x+2act\,\hat y+2abt^5\hat z\right)$$

**Comprobación.** $\mathbf L$ tiene que ser perpendicular a $\mathbf r$. El producto $\mathbf L\cdot\mathbf r/m$ es $-4abct^5+2abct^5+2abct^5=0$.
