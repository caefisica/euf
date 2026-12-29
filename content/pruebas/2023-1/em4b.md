---
title: Un campo magnético con amplitudes 1, 2 y 3
topics: [maxwell]
paper: false
---
# pt
O campo magnético em uma certa região do espaço é dado por

$$\begin{aligned}\vec B=B_0\big[&e^{-\alpha x}\cos(ky-\omega t)\,\hat x\\&+2e^{-\alpha x}\sen(ky-\omega t)\,\hat y\\&+3e^{-\alpha y}\cos(kx-\omega t)\,\hat z\big].\end{aligned}$$

Qual deve ser a relação entre as constantes $\alpha$ e $k$?

- [x] $\alpha=2k$
- [ ] $\alpha=2\pi k$
- [ ] $\alpha=k\ln2$
- [ ] $\alpha=2\pi k\ln2$
- [ ] $\alpha=k/2\pi$

# es
El campo magnético en cierta región del espacio es

$$\begin{aligned}\vec B=B_0\big[&e^{-\alpha x}\cos(ky-\omega t)\,\hat x\\&+2e^{-\alpha x}\sen(ky-\omega t)\,\hat y\\&+3e^{-\alpha y}\cos(kx-\omega t)\,\hat z\big].\end{aligned}$$

¿Cuál debe ser la relación entre las constantes $\alpha$ y $k$?

# pistas
1. Busca una condición que valga para cualquier campo magnético: no hay cargas magnéticas.
2. Escribe la divergencia. Cada componente se deriva solo respecto a su propia coordenada.
3. La suma de los términos debe anularse para todo $x$, $y$ y $t$.

# errores

1. El 2 está bien, pero sobra el $\pi$. La derivada del seno solo saca $k$, que ya incluye el $2\pi$ de $2\pi/\lambda$.
2. El $\ln2$ sirve para hallar dónde el campo cae a la mitad. Aquí la condición es que la divergencia sea cero.
3. Junta un $2\pi$ y un $\ln2$, y ninguno sale de derivar. Las derivadas solo sacan los factores $\alpha$ y $k$.
4. Divide entre $2\pi$, y eso da $1/\lambda$. Con ese valor la divergencia no se anula.

# solución
No existen cargas magnéticas, así que todo campo magnético cumple la ley de Gauss del magnetismo:

$$\nabla\cdot\vec B=\frac{\partial B_x}{\partial x}+\frac{\partial B_y}{\partial y}+\frac{\partial B_z}{\partial z}=0$$

**Las derivadas.** $B_z$ depende de $x$, $y$ y $t$, pero no de $z$, así que no aporta. En $B_x$, la variable $x$ solo está en la exponencial. En $B_y$, la variable $y$ solo está en el seno:

$$\frac{\partial B_x}{\partial x}=-\alpha B_0\,e^{-\alpha x}\cos(ky-\omega t)$$

$$\frac{\partial B_y}{\partial y}=2kB_0\,e^{-\alpha x}\cos(ky-\omega t)$$

**La suma.** Los dos términos comparten el factor $B_0e^{-\alpha x}\cos(ky-\omega t)$:

$$(-\alpha+2k)\,B_0\,e^{-\alpha x}\cos(ky-\omega t)=0$$

Tiene que cumplirse en todo punto y en todo instante. La exponencial nunca es cero y el coseno no es cero siempre, así que el paréntesis debe anularse:

$$-\alpha+2k=0\quad\Rightarrow\quad \alpha=2k$$

**Comprobación.** El factor $2$ viene de la amplitud de $B_y$. Si esa amplitud fuera $1$, igual a la de $B_x$, saldría $\alpha=k$.

**Error común.** Buscar $\pi$ o $\ln2$ en la relación. Las derivadas de una exponencial y de un seno solo sacan los factores $\alpha$ y $k$.
