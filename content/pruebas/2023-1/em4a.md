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

# errores

1. Agrega un $2\pi$, como si $k$ fuera $1/\lambda$. El número de onda ya lo incluye, y la derivada del seno solo saca $k$.
2. El $\ln2$ sirve para hallar dónde el campo cae a la mitad. Aquí la condición es que la divergencia sea cero.
3. Junta un $2\pi$ y un $\ln2$, y ninguno sale de derivar. Las derivadas solo sacan los factores $\alpha$ y $k$.
4. Divide entre $2\pi$, y eso da $1/\lambda$. Con ese valor la divergencia no se anula.

# solución
No existen cargas magnéticas, así que todo campo magnético cumple la ley de Gauss del magnetismo:

$$\nabla\cdot\vec B=\frac{\partial B_x}{\partial x}+\frac{\partial B_y}{\partial y}+\frac{\partial B_z}{\partial z}=0$$

**Las derivadas.** En $B_x$, la variable $x$ solo está en la exponencial. En $B_y$, la variable $y$ solo está en el seno. $B_z$ depende de $x$, $y$ y $t$, pero no de $z$:

$$\frac{\partial B_x}{\partial x}=-\alpha B_0\,e^{-\alpha x}\cos(ky-\omega t)$$

$$\frac{\partial B_y}{\partial y}=kB_0\,e^{-\alpha x}\cos(ky-\omega t)$$

$$\frac{\partial B_z}{\partial z}=0$$

**La suma.** Los dos primeros términos comparten el factor $B_0e^{-\alpha x}\cos(ky-\omega t)$:

$$(k-\alpha)\,B_0\,e^{-\alpha x}\cos(ky-\omega t)=0$$

Tiene que cumplirse en todo punto y en todo instante. La exponencial nunca es cero y el coseno no es cero siempre, así que el paréntesis debe anularse:

$$k-\alpha=0\quad\Rightarrow\quad \alpha=k$$

**Comprobación.** Tanto $\alpha$ como $k$ son inversos de una longitud, así que la relación es posible. El factor $3$ no influye, porque $B_z$ no depende de $z$.
