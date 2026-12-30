---
title: Densidad de carga de un potencial apantallado
topics: [electrostatica]
paper: true
---
# en
A point charge $q$, immersed in an insulating medium, produces an electric potential given by

$$V(r)=\frac{q}{4\pi\epsilon_0}\frac{e^{-r/\lambda}}{r},$$

where $\lambda$ is a positive constant. What is the charge density $\rho$ for $r\neq0$?

- [x] $\rho(r)=-\dfrac{q}{4\pi\lambda^2r}\,e^{-r/\lambda}$
- [ ] $\rho(r)=-\dfrac{q}{4\pi\lambda^3}\,e^{-r/\lambda}$
- [ ] $\rho(r)=\dfrac{q}{4\pi\lambda r^2}\,e^{-r/\lambda}$
- [ ] $\rho(r)=-\dfrac{q}{2\pi\lambda r^2}\,e^{-r/\lambda}$
- [ ] $\rho(r)=\dfrac{q}{2\pi\lambda^2r}\,e^{-r/\lambda}$

# es
Una carga puntual $q$, inmersa en un medio aislante, produce un potencial eléctrico dado por

$$V(r)=\frac{q}{4\pi\epsilon_0}\frac{e^{-r/\lambda}}{r},$$

donde $\lambda$ es una constante positiva. ¿Cuál es la densidad de carga $\rho$ para $r\neq0$?

# pistas
1. La ecuación de Poisson, $\nabla^2V=-\rho/\epsilon_0$, da la densidad a partir del potencial.
2. Para una función que solo depende de $r$, $\nabla^2V=\dfrac1r\dfrac{\dd^2}{\dd r^2}(rV)$.

# errores
1. Le falta la dependencia $1/r$. Al derivar dos veces $rV$ queda la exponencial sola, pero el laplaciano todavía divide por $r$.
2. Tiene el signo contrario y deriva una sola vez la exponencial. La carga que apantalla a $q$ tiene signo opuesto.
3. Aparece $1/(\lambda r^2)$ si se deriva una sola vez la exponencial. En el laplaciano, esos términos se cancelan.
4. Tiene el signo contrario y un factor 2 de más. Con carga del mismo signo que $q$, el potencial caería más lento, no más rápido, que el de Coulomb.

# solución
Conocemos el potencial y buscamos la carga que lo produce: es la ecuación de Poisson.

$$\rho=-\epsilon_0\nabla^2V$$

**Laplaciano.** El potencial solo depende de $r$, y en ese caso

$$\nabla^2V=\frac1r\frac{\dd^2}{\dd r^2}(rV)$$

El producto $rV$ es una exponencial simple:

$$rV=\frac{q}{4\pi\epsilon_0}\,e^{-r/\lambda}$$

Cada derivada da un factor $-1/\lambda$, así que la segunda da $1/\lambda^2$:

$$\nabla^2V=\frac{q}{4\pi\epsilon_0}\,\frac{e^{-r/\lambda}}{\lambda^2r}$$

**Densidad.**

$$\rho(r)=-\frac{q}{4\pi\lambda^2r}\,e^{-r/\lambda}$$

**Comprobación.** Sumamos toda la carga del medio:

$$\int_0^\infty\rho\,4\pi r^2\dd r=-\frac{q}{\lambda^2}\int_0^\infty r\,e^{-r/\lambda}\dd r=-\frac{q}{\lambda^2}\,\lambda^2=-q$$

El medio aporta $-q$ y cancela la carga puntual. Por eso el potencial cae exponencialmente a distancias mayores que $\lambda$.
