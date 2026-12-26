---
title: Dos constantes en un campo magnético dado
topics: [maxwell]
paper: false
---
# pt
O campo magnético em uma certa região do espaço é dado por

$$\begin{aligned}\vec B=B_0\big[&e^{-\alpha x}\cos(ky-\omega t)\,\hat x\\&+e^{-\alpha x}\sen(ky-\omega t)\,\hat y\\&+3e^{-\alpha y}\cos(kx-\omega t)\,\hat z\big].\end{aligned}$$

Qual deve ser a relação entre as constantes $\alpha$ e $k$?

- [x] $\alpha=k$
- [ ] $\alpha=2\pi k$
- [ ] $\alpha=k\ln2$
- [ ] $\alpha=2\pi k\ln2$
- [ ] $\alpha=k/2\pi$

# es
El campo magnético en cierta región del espacio es

$$\begin{aligned}\vec B=B_0\big[&e^{-\alpha x}\cos(ky-\omega t)\,\hat x\\&+e^{-\alpha x}\sen(ky-\omega t)\,\hat y\\&+3e^{-\alpha y}\cos(kx-\omega t)\,\hat z\big].\end{aligned}$$

¿Cuál debe ser la relación entre las constantes $\alpha$ y $k$?

# pistas
1. Hay una ecuación de Maxwell que todo campo magnético cumple, con o sin corrientes.
2. Calcula $\nabla\cdot\vec B$. ¿Depende de $z$ la componente $B_z$?

# solución
Todo campo magnético cumple $\nabla\cdot\vec B=0$. Las tres derivadas son

$$\frac{\partial B_x}{\partial x}=-\alpha B_0\,e^{-\alpha x}\cos(ky-\omega t)$$

$$\frac{\partial B_y}{\partial y}=kB_0\,e^{-\alpha x}\cos(ky-\omega t)$$

$$\frac{\partial B_z}{\partial z}=0$$

La suma tiene que ser cero en todo punto y en todo instante:

$$(k-\alpha)\,B_0\,e^{-\alpha x}\cos(ky-\omega t)=0\quad\Rightarrow\quad \alpha=k$$

**Comprobación.** Tanto $\alpha$ como $k$ son inversos de una longitud, así que la relación es posible. El factor $3$ no influye, porque $B_z$ no depende de $z$.
