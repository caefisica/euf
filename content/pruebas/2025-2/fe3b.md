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

# solución
La densidad de probabilidad de la fase es $1/(2\pi)$. En un instante fijo, $\theta=\omega t+\phi$ recorre una vuelta completa, así que $t$ no influye.

**Promedio de la posición:**

$$\mean{x}=\frac{A}{2\pi}\int_0^{2\pi}\cos\theta\,\dd\theta=0$$

**Promedio del cuadrado:**

$$\mean{x^2}=\frac{A^2}{2\pi}\int_0^{2\pi}\cos^2\theta\,\dd\theta=\frac{A^2}{2}$$

La desviación estándar es

$$\sqrt{\mean{x^2}-\mean{x}^2}=\sqrt{\frac{A^2}{2}}=\frac{A}{\sqrt2}$$

**Comprobación.** Es el mismo factor que relaciona el valor eficaz y el máximo de una corriente alterna. Además $0{,}71A$ es menor que $A$, la distancia máxima al centro.

**Error común.** $A/2$ sale de sacar la raíz de $A^2$ y olvidar la del $2$.
