---
title: Campo de un disco cargado reducido a un cuarto
topics: [electrostatica]
paper: true
---
# pt
Um disco circular de plástico com raio $R$ possui uma carga positiva uniformemente distribuída. Sendo $\sigma$ sua densidade de carga uniforme, a que distância ao longo do seu eixo central (perpendicular ao plano do disco e que passa pelo seu centro) o módulo do campo elétrico $\mathbf E$ é igual a um quarto do seu valor imediatamente acima do centro da superfície do disco?

- [x] $\dfrac{3R}{\sqrt7}$
- [ ] $\dfrac{2R}{\sqrt5}$
- [ ] $\dfrac{4R}{\sqrt3}$
- [ ] $\dfrac{2R}{\sqrt3}$
- [ ] $\dfrac{5R}{\sqrt2}$

# es
Un disco circular de plástico de radio $R$ tiene una carga positiva distribuida de manera uniforme. Si $\sigma$ es su densidad de carga uniforme, ¿a qué distancia sobre su eje central (perpendicular al plano del disco y que pasa por su centro) el módulo del campo eléctrico $\mathbf E$ es igual a un cuarto de su valor justo encima del centro de la superficie del disco?

# pistas
1. Divide el disco en anillos. En el eje, solo sobrevive la componente del campo paralela al eje.
2. Un anillo de radio $s$ y carga $\dd q=\sigma\,2\pi s\,\dd s$ aporta $\dd E=\dfrac{1}{4\pi\epsilon_0}\dfrac{z\,\dd q}{(z^2+s^2)^{3/2}}$. Integra de $0$ a $R$.
3. Compara $E(z)$ con su límite cuando $z\to0$. La densidad $\sigma$ se cancela.

# errores

1. Es la distancia a la que el campo cae a un tercio, no a un cuarto.
2. Está demasiado lejos. A esa distancia el campo es solo el 8% del valor en el centro.
3. Se acerca, pero no es exacta: a esa distancia el campo es el 24,4% del valor en el centro, no el 25%.
4. Está demasiado lejos. A esa distancia el campo es solo el 4% del valor en el centro.

# solución
Primero se halla el campo $E(z)$ en el eje del disco. Después se compara con su valor junto al centro.

**Campo de un anillo.** Se divide el disco en anillos de radio $s$ y ancho $\dd s$. El área de un anillo es $2\pi s\,\dd s$ y su carga es $\dd q=\sigma\,2\pi s\,\dd s$. Todos sus puntos están a la misma distancia $\sqrt{z^2+s^2}$ del punto del eje.

Por simetría, las componentes perpendiculares al eje se cancelan. Solo queda la componente a lo largo del eje, que se obtiene al multiplicar por el coseno $z/\sqrt{z^2+s^2}$:

$$\dd E=\frac{1}{4\pi\epsilon_0}\,\frac{\dd q}{z^2+s^2}\cdot\frac{z}{\sqrt{z^2+s^2}}$$

Con el valor de $\dd q$,

$$\dd E=\frac{\sigma z}{2\epsilon_0}\,\frac{s\,\dd s}{(z^2+s^2)^{3/2}}$$

**Campo del disco.** Se suman los anillos desde $s=0$ hasta $s=R$. La primitiva de $s/(z^2+s^2)^{3/2}$ es $-1/\sqrt{z^2+s^2}$:

$$\int_0^R\frac{s\,\dd s}{(z^2+s^2)^{3/2}}=\frac1z-\frac{1}{\sqrt{z^2+R^2}}$$

Al multiplicar por $\sigma z/2\epsilon_0$,

$$E(z)=\frac{\sigma}{2\epsilon_0}\left(1-\frac{z}{\sqrt{z^2+R^2}}\right)$$

**Junto al centro.** Cuando $z\to0$ la fracción se anula y $E(0)=\sigma/2\epsilon_0$.

**La condición.** Se pide $E(z)=\frac14E(0)$. El factor $\sigma/2\epsilon_0$ se cancela:

$$1-\frac{z}{\sqrt{z^2+R^2}}=\frac14\quad\Rightarrow\quad\frac{z}{\sqrt{z^2+R^2}}=\frac34$$

Los dos lados son positivos, así que se puede elevar al cuadrado y multiplicar en cruz:

$$16z^2=9(z^2+R^2)$$

$$16z^2-9z^2=9R^2\quad\Rightarrow\quad 7z^2=9R^2$$

La raíz positiva es

$$z=\frac{3R}{\sqrt7}$$

**Comprobación.** Con $z^2=\frac97R^2$ se tiene $\sqrt{z^2+R^2}=4R/\sqrt7$, y el cociente es $3/4$. En el límite $z\to0$ el campo es el de un plano infinito, $\sigma/2\epsilon_0$, como debe ser muy cerca del disco.
