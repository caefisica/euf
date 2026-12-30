---
title: Esfera con densidad de carga que decrece hacia el borde
topics: [electrostatica]
paper: true
---
# pt
Uma esfera não-condutora de raio $a$ possui uma carga total positiva $Q$. A densidade volumétrica de carga no interior da esfera é dada por

$$\rho(r)=\rho_0\left(1-\frac ra\right),$$

onde $\rho_0$ é uma constante e $r$ é a distância ao centro da esfera. O campo elétrico $\vec E(r)$ no **interior** da esfera $(0<r<a)$ e o potencial elétrico $V(r)$ no **centro** da esfera $(r=0)$ são, respectivamente:

- [x] $\vec E(r)=\dfrac{\rho_0}{\epsilon_0}\left(\dfrac r3-\dfrac{r^2}{4a}\right)\hat r$ e $V(0)=\dfrac{\rho_0}{\epsilon_0}\dfrac{a^2}{6}$.
- [ ] $\vec E(r)=-\dfrac{\rho_0}{\epsilon_0}\dfrac{r^2}{4a}\hat r$ e $V(0)=\dfrac{\rho_0}{\epsilon_0}\dfrac{a^2}{6}$.
- [ ] $\vec E(r)=\dfrac{\rho_0}{\epsilon_0}\dfrac{r^3}{2a^2}\hat r$ e $V(0)=-\dfrac{\rho_0}{\epsilon_0}\dfrac{a^3}{3R}$.
- [ ] $\vec E(r)=\dfrac{\rho_0}{\epsilon_0}\dfrac{r^3}{2a^2}\hat r$ e $V(0)=\dfrac{\rho_0}{\epsilon_0}\dfrac{a^3}{3R}$.
- [ ] $\vec E(r)=\dfrac{\rho_0}{\epsilon_0}\left(\dfrac r3-\dfrac{r^2}{4a}\right)\hat r$ e $V(0)=-\dfrac{\rho_0}{\epsilon_0}\dfrac{a^2}{6}$.

# es
Una esfera no conductora de radio $a$ tiene una carga total positiva $Q$. La densidad volumétrica de carga en el interior de la esfera es

$$\rho(r)=\rho_0\left(1-\frac ra\right),$$

donde $\rho_0$ es una constante y $r$ es la distancia al centro de la esfera. El campo eléctrico $\vec E(r)$ en el **interior** de la esfera $(0<r<a)$ y el potencial eléctrico $V(r)$ en el **centro** de la esfera $(r=0)$ son, respectivamente:

- [x] $\vec E(r)=\dfrac{\rho_0}{\epsilon_0}\left(\dfrac r3-\dfrac{r^2}{4a}\right)\hat r$ y $V(0)=\dfrac{\rho_0}{\epsilon_0}\dfrac{a^2}{6}$.
- [ ] $\vec E(r)=-\dfrac{\rho_0}{\epsilon_0}\dfrac{r^2}{4a}\hat r$ y $V(0)=\dfrac{\rho_0}{\epsilon_0}\dfrac{a^2}{6}$.
- [ ] $\vec E(r)=\dfrac{\rho_0}{\epsilon_0}\dfrac{r^3}{2a^2}\hat r$ y $V(0)=-\dfrac{\rho_0}{\epsilon_0}\dfrac{a^3}{3R}$.
- [ ] $\vec E(r)=\dfrac{\rho_0}{\epsilon_0}\dfrac{r^3}{2a^2}\hat r$ y $V(0)=\dfrac{\rho_0}{\epsilon_0}\dfrac{a^3}{3R}$.
- [ ] $\vec E(r)=\dfrac{\rho_0}{\epsilon_0}\left(\dfrac r3-\dfrac{r^2}{4a}\right)\hat r$ y $V(0)=-\dfrac{\rho_0}{\epsilon_0}\dfrac{a^2}{6}$.

# pistas
1. Aplica la ley de Gauss a una esfera de radio $r<a$. La carga encerrada se halla integrando $\rho(r')\,4\pi r'^2$.
2. El potencial en el centro es $V(0)=\displaystyle\int_0^\infty E\,\dd r$, con $V=0$ en el infinito.
3. Parte esa integral en $r=a$. Fuera de la esfera el campo es el de una carga puntual.

# errores

1. Al campo le falta el término $\frac r3$, que viene de la parte constante de $\rho$. Sin él, el campo apunta hacia el centro, y la carga es positiva.
2. Cerca del centro la densidad es casi $\rho_0$, y el campo debe crecer como $\frac{\rho_0r}{3\epsilon_0}$, no como $r^3$. Además, con carga positiva el potencial no puede ser negativo.
3. Cerca del centro la densidad es casi $\rho_0$, y el campo debe crecer como $\frac{\rho_0r}{3\epsilon_0}$, no como $r^3$. El potencial tampoco es correcto.
4. El campo es correcto, pero el signo del potencial no. Con carga positiva y $V=0$ en el infinito, el potencial es positivo.

# solución
**Paso 1: la carga encerrada.** Tomamos una esfera gaussiana de radio $r<a$. La densidad depende de la distancia, así que sumamos capas de radio $r'$, espesor $\dd r'$ y volumen $4\pi r'^2\,\dd r'$:

$$q(r)=\int_0^r\rho_0\left(1-\frac{r'}{a}\right)4\pi r'^2\,\dd r'$$

$$q(r)=4\pi\rho_0\int_0^r\left(r'^2-\frac{r'^3}{a}\right)\dd r'=4\pi\rho_0\left(\frac{r^3}{3}-\frac{r^4}{4a}\right)$$

**Paso 2: el campo dentro.** Por la simetría esférica el campo es radial y su flujo es $E\,(4\pi r^2)$. La ley de Gauss da

$$E\,(4\pi r^2)=\frac{4\pi\rho_0}{\epsilon_0}\left(\frac{r^3}{3}-\frac{r^4}{4a}\right)$$

Dividimos entre $4\pi r^2$:

$$\vec E(r)=\frac{\rho_0}{\epsilon_0}\left(\frac r3-\frac{r^2}{4a}\right)\hat r$$

**Paso 3: el campo fuera.** Hace falta para el potencial. La carga total es

$$Q=q(a)=4\pi\rho_0\left(\frac{a^3}{3}-\frac{a^3}{4}\right)=\frac{\pi\rho_0a^3}{3}$$

y para $r>a$ el campo es el de una carga puntual:

$$E(r)=\frac{Q}{4\pi\epsilon_0r^2}=\frac{\rho_0a^3}{12\epsilon_0r^2}$$

**Paso 4: el potencial en el centro.** Con $V=0$ en el infinito, $V(0)=\displaystyle\int_0^\infty E\,\dd r$. Partimos la integral en $r=a$. El tramo de dentro es

$$\int_0^aE\,\dd r=\frac{\rho_0}{\epsilon_0}\left[\frac{r^2}{6}-\frac{r^3}{12a}\right]_0^a=\frac{\rho_0}{\epsilon_0}\left(\frac{a^2}{6}-\frac{a^2}{12}\right)=\frac{\rho_0a^2}{12\epsilon_0}$$

El tramo de fuera es

$$\int_a^\infty\frac{\rho_0a^3}{12\epsilon_0r^2}\,\dd r=\frac{\rho_0a^3}{12\epsilon_0}\cdot\frac1a=\frac{\rho_0a^2}{12\epsilon_0}$$

Los sumamos:

$$V(0)=\frac{\rho_0a^2}{12\epsilon_0}+\frac{\rho_0a^2}{12\epsilon_0}=\frac{\rho_0}{\epsilon_0}\frac{a^2}{6}$$

**Comprobación.** Otra forma es sumar el potencial que cada capa produce en el centro, $\dfrac{\dd q}{4\pi\epsilon_0r}$, con $\dd q=\rho\,4\pi r^2\,\dd r$:

$$V(0)=\frac{1}{\epsilon_0}\int_0^a\rho\,r\,\dd r=\frac{\rho_0}{\epsilon_0}\left(\frac{a^2}{2}-\frac{a^2}{3}\right)=\frac{\rho_0}{\epsilon_0}\frac{a^2}{6}$$

Da lo mismo. Además la carga es positiva, así que $V(0)$ tiene que ser positivo.

**Error común.** Integrar solo hasta $r=a$ y olvidar el tramo de fuera. Así sale la mitad del potencial.

**Un detalle del enunciado.** Dos opciones traen una $R$ que el enunciado no define. El radio de la esfera es $a$. Eso no cambia la respuesta.
