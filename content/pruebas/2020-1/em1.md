---
title: Campo de un cilindro aislante cargado
topics: [electrostatica]
paper: true
---
# pt
Um isolante cilíndrico infinitamente longo, de raio $R$, possui uma carga distribuída uniformemente através de seu volume. Sendo $\rho$ a densidade volumétrica da carga, os campos elétricos nas regiões $r<R$ e $r>R$ são, respectivamente:

- [x] $\vec E=\dfrac{\rho r}{2\epsilon_0}\hat r$ e $\vec E=\dfrac{\rho R^2}{2\epsilon_0r}\hat r$.
- [ ] $\vec E=\dfrac{\rho r}{\epsilon_0}\hat r$ e $\vec E=\dfrac{\rho R^2}{\epsilon_0r}\hat r$.
- [ ] $\vec E=\dfrac{\rho r}{\epsilon_0}\hat r$ e $\vec E=\dfrac{\rho R^3}{\epsilon_0r^2}\hat r$.
- [ ] $\vec E=\dfrac{\rho r}{2\epsilon_0}\hat r$ e $\vec E=\dfrac{2\rho R^2}{\epsilon_0r}\hat r$.
- [ ] $\vec E=\dfrac{\rho r^2}{\epsilon_0R}\hat r$ e $\vec E=\dfrac{\rho R^3}{\epsilon_0r^2}\hat r$.

# es
Un aislante cilíndrico infinitamente largo, de radio $R$, tiene una carga distribuida uniformemente en su volumen. Si $\rho$ es la densidad volumétrica de carga, los campos eléctricos en las regiones $r<R$ y $r>R$ son, respectivamente:

- [x] $\vec E=\dfrac{\rho r}{2\epsilon_0}\hat r$ y $\vec E=\dfrac{\rho R^2}{2\epsilon_0r}\hat r$.
- [ ] $\vec E=\dfrac{\rho r}{\epsilon_0}\hat r$ y $\vec E=\dfrac{\rho R^2}{\epsilon_0r}\hat r$.
- [ ] $\vec E=\dfrac{\rho r}{\epsilon_0}\hat r$ y $\vec E=\dfrac{\rho R^3}{\epsilon_0r^2}\hat r$.
- [ ] $\vec E=\dfrac{\rho r}{2\epsilon_0}\hat r$ y $\vec E=\dfrac{2\rho R^2}{\epsilon_0r}\hat r$.
- [ ] $\vec E=\dfrac{\rho r^2}{\epsilon_0R}\hat r$ y $\vec E=\dfrac{\rho R^3}{\epsilon_0r^2}\hat r$.

# pistas
1. Por simetría, el campo es radial y solo depende de $r$. Usa la ley de Gauss con un cilindro coaxial de radio $r$ y largo $\ell$.
2. El flujo solo pasa por la cara lateral, de área $2\pi r\ell$.
3. La carga encerrada depende de la región: crece con $r$ mientras $r<R$, y se queda fija cuando $r>R$.

# errores

1. Los dos campos son el doble. En la ley de Gauss la carga es $\rho\pi r^2\ell$ y el área $2\pi r\ell$, y queda un $\frac12$.
2. Afuera usa $\frac1{r^2}$, que es la caída del campo de una esfera. El de un cilindro cae como $\frac1r$. Además, adentro falta el $\frac12$.
3. El campo de adentro es correcto, pero el de afuera es cuatro veces mayor. En $r=R$ los dos deben coincidir.
4. Adentro crece como $r^2$, y con densidad uniforme debe crecer como $r$. Afuera usa $\frac1{r^2}$, la caída del campo de una esfera.

# solución
**Paso 1: la simetría.** El cilindro es infinito y su carga es uniforme. Por eso el campo es radial y solo depende de la distancia $r$ al eje: $\vec E=E(r)\,\hat r$.

**Paso 2: la ley de Gauss.** Tomamos un cilindro gaussiano coaxial, de radio $r$ y largo $\ell$. En las dos tapas el campo es paralelo a la superficie y no hay flujo. En la cara lateral, de área $2\pi r\ell$, el campo es perpendicular y tiene la misma magnitud en todos los puntos. La ley de Gauss queda

$$E\,(2\pi r\ell)=\frac{Q_\text{enc}}{\epsilon_0}$$

**Paso 3: dentro, $r<R$.** La carga encerrada es la densidad por el volumen del cilindro gaussiano, $\rho\,\pi r^2\ell$:

$$E\,(2\pi r\ell)=\frac{\rho\,\pi r^2\ell}{\epsilon_0}$$

Dividimos entre $2\pi r\ell$:

$$\vec E=\frac{\rho r}{2\epsilon_0}\hat r$$

**Paso 4: fuera, $r>R$.** Ahora solo hay carga hasta $r=R$. La carga encerrada es $\rho\,\pi R^2\ell$ y ya no crece con $r$:

$$E\,(2\pi r\ell)=\frac{\rho\,\pi R^2\ell}{\epsilon_0}\quad\Rightarrow\quad\vec E=\frac{\rho R^2}{2\epsilon_0r}\hat r$$

**Comprobación.** En $r=R$ las dos expresiones dan $\rho R/(2\epsilon_0)$. El campo es continuo, como debe ser cuando no hay carga superficial. Afuera cae como $1/r$, igual que el de un hilo con carga por unidad de longitud $\lambda=\rho\pi R^2$.

**Error común.** Usar $1/r^2$ fuera del cilindro. Esa es la caída del campo de una esfera, cuya área crece como $r^2$. El área lateral de un cilindro crece como $r$.
