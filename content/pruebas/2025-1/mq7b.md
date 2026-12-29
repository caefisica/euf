---
title: Valor esperado en un sistema de dos niveles
topics: [evolucion]
paper: true
---
# pt
Considere um sistema quântico cujo espaço de Hilbert é bidimensional. Sejam $\ket{1}$ e $\ket{2}$ dois estados que formam uma base ortonormal nesse espaço, na qual o hamiltoniano é escrito na forma

$$H=\hbar\omega\left(\ket{1}\bra{1}-\ket{2}\bra{2}\right).$$

Seja $A$ um observável do sistema, que nessa base assume a forma

$$A=a\left(\ket{1}\bra{2}+\ket{2}\bra{1}\right),$$

em que $a$ é uma constante real, com dimensões físicas apropriadas. Se no instante $t=0$ o sistema se encontra no estado

$$\ket{\psi(0)}=\frac{1}{\sqrt2}\ket{1}-\frac{1}{\sqrt2}\ket{2},$$

qual será o valor esperado $\mean{A}(t)$?

- [x] $-a\cos(2\omega t)$
- [ ] $a\cos(2\omega t)$
- [ ] $a\sen(2\omega t)$
- [ ] $-a\sen(2\omega t)$
- [ ] $-a\cos^2(\omega t)$

# es
Considera un sistema cuántico cuyo espacio de Hilbert es bidimensional. Sean $\ket{1}$ y $\ket{2}$ dos estados que forman una base ortonormal de ese espacio, en la que el hamiltoniano se escribe como

$$H=\hbar\omega\left(\ket{1}\bra{1}-\ket{2}\bra{2}\right).$$

Sea $A$ un observable del sistema, que en esa base toma la forma

$$A=a\left(\ket{1}\bra{2}+\ket{2}\bra{1}\right),$$

donde $a$ es una constante real con las dimensiones físicas apropiadas. Si en el instante $t=0$ el sistema se encuentra en el estado

$$\ket{\psi(0)}=\frac{1}{\sqrt2}\ket{1}-\frac{1}{\sqrt2}\ket{2},$$

¿cuál será el valor esperado $\mean{A}(t)$?

# pistas
1. Los estados $\ket{1}$ y $\ket{2}$ son autoestados de $H$. ¿Con qué energías?
2. Cada uno gana su fase, $\ee^{-iE_nt/\hbar}$.
3. $\mean{A}=a\left(c_1^*c_2+c_2^*c_1\right)$, donde $c_1$ y $c_2$ son los coeficientes en el instante $t$.

# errores

1. En $t=0$ da $a$. El estado inicial es el autoestado de $A$ con autovalor $-a$, así que debe dar $-a$. El signo más corresponde a $\ket1+\ket2$.
2. En $t=0$ da cero, pero el estado inicial es el autoestado de $A$ con autovalor $-a$.
3. En $t=0$ da cero, pero el estado inicial es el autoestado de $A$ con autovalor $-a$.
4. Es la probabilidad de seguir en el estado inicial, multiplicada por $-a$. Nunca es positiva, y en $\omega t=\pi/2$ el sistema está en $\ket1+\ket2$, donde $\mean A=a$.

# solución
$\ket{1}$ y $\ket{2}$ son autoestados de $H$ con energías $+\hbar\omega$ y $-\hbar\omega$. Cada coeficiente se multiplica por su fase $\ee^{-iEt/\hbar}$:

$$\ket{\psi(t)}=\frac{1}{\sqrt2}\left(\ee^{-i\omega t}\ket{1}-\ee^{i\omega t}\ket{2}\right)$$

Llamamos $c_1$ y $c_2$ a los dos coeficientes. $A$ intercambia los estados: $A\ket{1}=a\ket{2}$ y $A\ket{2}=a\ket{1}$. Entonces

$$\mean{A}=a\left(c_1^*c_2+c_2^*c_1\right)$$

El primer producto es

$$c_1^*c_2=-\frac12\,\ee^{i\omega t}\,\ee^{i\omega t}=-\frac12\,\ee^{2i\omega t}$$

y el segundo es su conjugado. La suma de los dos da un coseno:

$$\mean{A}=-\frac a2\left(\ee^{2i\omega t}+\ee^{-2i\omega t}\right)=-a\cos(2\omega t)$$

**Comprobación.** En $t=0$ el estado es autoestado de $A$ con autovalor $-a$, y la fórmula da $-a$. Eso descarta los senos.

**Para recordar.** La frecuencia de oscilación es la diferencia de energías dividida entre $\hbar$: aquí $2\hbar\omega/\hbar=2\omega$.
