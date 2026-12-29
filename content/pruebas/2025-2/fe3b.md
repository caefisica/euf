---
title: Desviación estándar con fases al azar
topics: [probabilidad]
paper: true
---
# pt
O deslocamento de um oscilador harmônico simples clássico é descrito por $x(t)=A\cos(\omega t+\phi)$. Considere então um ensemble destes osciladores com mesma amplitude $A$ e frequência $\omega$, mas com fases $\phi$ distribuídas uniformemente no intervalo $[0,2\pi)$. Para um instante de tempo $t$ arbitrário, o desvio padrão da posição dos osciladores, $\sqrt{\langle x^2\rangle-\langle x\rangle^2}$, é:

- [x] $A/\sqrt2$.
- [ ] $A/2$.
- [ ] $A$.
- [ ] $2A$.
- [ ] $0$.

# es
El desplazamiento de un oscilador armónico simple clásico es $x(t)=A\cos(\omega t+\phi)$. Considera un conjunto de estos osciladores, con la misma amplitud $A$ y frecuencia $\omega$, pero con fases $\phi$ distribuidas uniformemente en el intervalo $[0,2\pi)$. En un instante $t$ cualquiera, la desviación estándar de la posición de los osciladores, $\sqrt{\langle x^2\rangle-\langle x\rangle^2}$, es:

# pistas
1. Aquí el promedio es sobre la fase $\phi$, con $t$ fijo.
2. En una vuelta completa, ¿cuánto vale el promedio de $\cos\theta$? ¿Y el de $\cos^2\theta$?
3. No olvides la raíz cuadrada al final.

# errores

1. Saca la raíz de $A^2$ y olvida la del 2. La raíz de $\frac{A^2}{2}$ es $\frac{A}{\sqrt2}$.
2. Es la distancia máxima al centro. La desviación estándar promedia todas las posiciones y es menor.
3. Es la distancia entre los dos extremos. La desviación estándar no puede pasar de $A$, porque ningún oscilador se aleja más que eso del promedio.
4. Lo que vale cero es el promedio de la posición. Los osciladores están repartidos entre $-A$ y $A$, y eso da una desviación positiva.

# solución
El promedio es sobre los osciladores del conjunto, en un instante fijo. Lo único que cambia de uno a otro es la fase $\phi$.

**Densidad de probabilidad.** La fase es uniforme en un intervalo de largo $2\pi$, y la probabilidad total es 1. Entonces la densidad es $1/(2\pi)$, y el promedio de cualquier función de $\phi$ es

$$\mean{g}=\frac1{2\pi}\int_0^{2\pi}g(\phi)\dd\phi$$

**Cambio de variable.** Con $t$ fijo se usa $\theta=\omega t+\phi$, y $\dd\theta=\dd\phi$. Cuando $\phi$ va de 0 a $2\pi$, $\theta$ recorre también una vuelta completa. El coseno tiene período $2\pi$, así que la integral no depende de dónde empieza la vuelta, y $t$ no influye.

**Promedio de la posición.**

$$\mean{x}=\frac{A}{2\pi}\int_0^{2\pi}\cos\theta\dd\theta=\frac A{2\pi}\Big[\sen\theta\Big]_0^{2\pi}=0$$

**Promedio del cuadrado.** Se usa $\cos^2\theta=\frac12(1+\cos2\theta)$:

$$\mean{x^2}=\frac{A^2}{2\pi}\int_0^{2\pi}\frac{1+\cos2\theta}2\dd\theta$$

El término con $\cos2\theta$ recorre dos períodos completos y se anula. El término constante da $\frac12\cdot2\pi=\pi$:

$$\mean{x^2}=\frac{A^2}{2\pi}\cdot\pi=\frac{A^2}{2}$$

**Desviación estándar.** Como $\mean x=0$, solo queda el promedio del cuadrado:

$$\sqrt{\mean{x^2}-\mean{x}^2}=\sqrt{\frac{A^2}{2}}=\frac{A}{\sqrt2}$$

**Comprobación.** Es el mismo factor que relaciona el valor eficaz y el máximo de una corriente alterna. Además $0{,}71A$ es menor que $A$, la distancia máxima al centro.

**Error común.** $A/2$ sale de sacar la raíz de $A^2$ y olvidar la del $2$.
