---
title: Varianza de la posición con fases al azar
topics: [probabilidad]
paper: true
---
# pt
O deslocamento de um oscilador harmônico simples clássico é descrito por $x(t)=A\cos(\omega t+\phi)$. Considere então uma coleção desses osciladores, com mesma amplitude $A$ e frequência $\omega$, mas com fases $\phi$ distribuídas uniformemente no intervalo $[0,2\pi)$. Para um instante de tempo $t$ arbitrário, a variância da posição dos osciladores, $\langle x^2\rangle-\langle x\rangle^2$, é:

- [x] $A^2/2$.
- [ ] $A^2/4$.
- [ ] $A^2$.
- [ ] $4A^2$.
- [ ] $0$.

# es
El desplazamiento de un oscilador armónico simple clásico es $x(t)=A\cos(\omega t+\phi)$. Considera una colección de estos osciladores, con la misma amplitud $A$ y frecuencia $\omega$, pero con fases $\phi$ distribuidas uniformemente en el intervalo $[0,2\pi)$. En un instante $t$ cualquiera, la varianza de la posición de los osciladores, $\langle x^2\rangle-\langle x\rangle^2$, es:

# pistas
1. Aquí el promedio es sobre la fase $\phi$, con $t$ fijo.
2. En una vuelta completa, ¿cuánto vale el promedio de $\cos\theta$? ¿Y el de $\cos^2\theta$?
3. Usa que $\sen^2\theta$ y $\cos^2\theta$ tienen el mismo promedio y suman 1.

# errores

1. Le sobra un factor $\frac12$. El promedio de $\cos^2$ en una vuelta completa es $\frac12$, no $\frac14$.
2. Es el valor máximo de $x^2$, no su promedio. Solo se alcanza en los extremos.
3. Es el cuadrado de la distancia entre los extremos, $(2A)^2$. La varianza no puede pasar de $A^2$, porque ningún oscilador se aleja más de $A$ del promedio.
4. Lo que vale cero es el promedio de la posición. Los osciladores están repartidos entre $-A$ y $A$, y eso da una varianza positiva.

# solución
El promedio es sobre los osciladores de la colección, en un instante fijo. Lo único que cambia de uno a otro es la fase $\phi$.

**Densidad de probabilidad.** La fase es uniforme en un intervalo de largo $2\pi$, y la probabilidad total es 1. Entonces la densidad es $1/(2\pi)$, y el promedio de cualquier función de $\phi$ es

$$\mean{g}=\frac1{2\pi}\int_0^{2\pi}g(\phi)\dd\phi$$

**Cambio de variable.** Con $t$ fijo se usa $\theta=\omega t+\phi$, y $\dd\theta=\dd\phi$. Cuando $\phi$ va de 0 a $2\pi$, $\theta$ recorre también una vuelta completa. El coseno tiene período $2\pi$, así que la integral no depende de dónde empieza la vuelta, y $t$ no influye.

**Promedio de la posición.**

$$\mean{x}=\frac{A}{2\pi}\int_0^{2\pi}\cos\theta\dd\theta=\frac A{2\pi}\Big[\sen\theta\Big]_0^{2\pi}=0$$

**Promedio del cuadrado.** Se usa $\cos^2\theta=\frac12(1+\cos2\theta)$:

$$\mean{x^2}=\frac{A^2}{2\pi}\int_0^{2\pi}\frac{1+\cos2\theta}2\dd\theta$$

El término con $\cos2\theta$ recorre dos períodos completos y se anula. El término constante da $\frac12\cdot2\pi=\pi$:

$$\mean{x^2}=\frac{A^2}{2\pi}\cdot\pi=\frac{A^2}{2}$$

**Varianza.**

$$\mean{x^2}-\mean{x}^2=\frac{A^2}{2}-0=\frac{A^2}{2}$$

**Comprobación.** La energía de cada oscilador es $\tfrac12m\omega^2A^2$. En promedio la mitad es potencial: $\tfrac12m\omega^2\mean{x^2}=\tfrac14m\omega^2A^2$, que da $\mean{x^2}=A^2/2$.

**Error común.** El promedio de la posición es cero, pero la varianza no: los osciladores están repartidos entre $-A$ y $A$.
