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

# solución
La densidad de probabilidad de la fase es $1/(2\pi)$. En un instante fijo, $\theta=\omega t+\phi$ recorre una vuelta completa, así que $t$ no influye.

**Promedio de la posición:**

$$\mean{x}=\frac{A}{2\pi}\int_0^{2\pi}\cos\theta\,\dd\theta=0$$

**Promedio del cuadrado:**

$$\mean{x^2}=\frac{A^2}{2\pi}\int_0^{2\pi}\cos^2\theta\,\dd\theta=\frac{A^2}{2}$$

La varianza es

$$\mean{x^2}-\mean{x}^2=\frac{A^2}{2}$$

**Comprobación.** La energía de cada oscilador es $\tfrac12m\omega^2A^2$. En promedio la mitad es potencial: $\tfrac12m\omega^2\mean{x^2}=\tfrac14m\omega^2A^2$, que da $\mean{x^2}=A^2/2$.

**Error común.** El promedio de la posición es cero, pero la varianza no: los osciladores están repartidos entre $-A$ y $A$.
