---
title: Sistema de dos niveles con σₓ (pasar al otro estado)
topics: [evolucion, formalismo]
paper: true
---
# pt
Considere um sistema de dois níveis com estados de base $\ket{u_1}$ e $\ket{u_2}$ e caracterizado pelo hamiltoniano $H=\frac{\hbar\Omega}{2}\sigma_x$, onde $\Omega$ é uma constante real com dimensão de inverso de tempo e $\sigma_x=\begin{pmatrix}0&1\\1&0\end{pmatrix}$, na base $\{\ket{u_1},\ket{u_2}\}$. Sendo $U(t)=e^{-iHt/\hbar}$ o operador de evolução temporal do sistema, determine a probabilidade $|\langle u_2|U(t)|u_1\rangle|^2$ de o sistema, inicialmente preparado em $\ket{u_1}$, transicionar para o estado $\ket{u_2}$ após um tempo $t$.

- [x] $\sen^2(\Omega t/2)$
- [ ] $\cos^2(\Omega t/2)$
- [ ] $0$
- [ ] $1$
- [ ] $1/2$

# es
Considera un sistema de dos niveles con estados de base $\ket{u_1}$ y $\ket{u_2}$ y hamiltoniano $H=\frac{\hbar\Omega}{2}\sigma_x$, donde $\Omega$ es una constante real con dimensión de inverso de tiempo y $\sigma_x=\begin{pmatrix}0&1\\1&0\end{pmatrix}$ en la base $\{\ket{u_1},\ket{u_2}\}$. Si $U(t)=e^{-iHt/\hbar}$ es el operador de evolución temporal del sistema, halla la probabilidad $|\langle u_2|U(t)|u_1\rangle|^2$ de que el sistema, preparado al inicio en $\ket{u_1}$, pase al estado $\ket{u_2}$ después de un tiempo $t$.

# pistas
1. $\ket{u_1}$ no es autoestado de $H$: el estado cambia con el tiempo.
2. Calcula $\sigma_x^2$ y úsalo para sumar la serie de $e^{-i\Omega t\sigma_x/2}$.
3. Las potencias pares de $\sigma_x$ dan la identidad y las impares dan $\sigma_x$. ¿Qué hace $\sigma_x$ con $\ket{u_1}$?

# errores
1. Es la probabilidad de seguir en $\ket{u_1}$. En $t=0$ daría 1, y el sistema todavía no ha pasado a $\ket{u_2}$.
2. Trata $\ket{u_1}$ como estacionario. No es autoestado de $H$: $\sigma_x$ lo lleva a $\ket{u_2}$.
3. Solo pasa en ciertos instantes, como $\Omega t=\pi$. En $t=0$ la probabilidad es cero.
4. Es el promedio en el tiempo, no la probabilidad en un instante $t$.

# solución
Al reemplazar $H$ en $U(t)$, $\hbar$ se cancela:

$$U(t)=e^{-i\theta\sigma_x},\qquad\theta=\frac{\Omega t}2$$

Como $\sigma_x^2=1$, en la serie de la exponencial las potencias pares dan $1$ y las impares, $\sigma_x$. Las pares suman el coseno y las impares, el seno:

$$U(t)=\cos\frac{\Omega t}2-i\,\sigma_x\sen\frac{\Omega t}2$$

La matriz $\sigma_x$ intercambia los estados, $\sigma_x\ket{u_1}=\ket{u_2}$. Entonces

$$U(t)\ket{u_1}=\cos\frac{\Omega t}2\ket{u_1}-i\sen\frac{\Omega t}2\ket{u_2}$$

La probabilidad pedida es el módulo al cuadrado del coeficiente de $\ket{u_2}$:

$$|\langle u_2|U(t)|u_1\rangle|^2=\sen^2(\Omega t/2)$$

**Comprobación.** En $t=0$ da 0, como debe ser. En $t=\pi/\Omega$ da 1: el sistema pasó por completo a $\ket{u_2}$. Las dos probabilidades, $\cos^2(\Omega t/2)$ y $\sen^2(\Omega t/2)$, suman 1.

**Error común.** Responder 0, como si $\ket{u_1}$ fuera estacionario. Eso solo pasa con los autoestados de $H$, que aquí son $(\ket{u_1}\pm\ket{u_2})/\sqrt2$.
