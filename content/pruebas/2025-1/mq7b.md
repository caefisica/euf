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

# solución
$\ket{1}$ y $\ket{2}$ son autoestados de $H$ con energías $+\hbar\omega$ y $-\hbar\omega$. Cada coeficiente gana su fase:

$$\ket{\psi(t)}=\frac{1}{\sqrt2}\left(\ee^{-i\omega t}\ket{1}-\ee^{i\omega t}\ket{2}\right)$$

$A$ intercambia los dos estados, así que

$$\mean{A}=a\left(c_1^*c_2+c_2^*c_1\right)=-\frac a2\left(\ee^{2i\omega t}+\ee^{-2i\omega t}\right)=-a\cos(2\omega t)$$

**Comprobación.** En $t=0$ el estado es autoestado de $A$ con autovalor $-a$, y la fórmula da $-a$. Eso descarta los senos.

**Para recordar.** La frecuencia de oscilación es la diferencia de energías dividida entre $\hbar$: aquí $2\hbar\omega/\hbar=2\omega$.
