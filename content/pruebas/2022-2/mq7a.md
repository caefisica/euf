---
title: Evolución de una superposición de dos autoestados de la energía
topics: [evolucion, formalismo]
paper: true
---
# pt
Considere um sistema quântico cujo espaço de Hilbert é tridimensional, sendo que os vetores denotados como $\ket{\alpha_1}$, $\ket{\alpha_2}$ e $\ket{\alpha_3}$ constituem uma base ortonormal para esse espaço. O problema de autovalores do hamiltoniano $H$ desse sistema assume a forma

$$H\ket{\phi_n}=2n\hbar\omega\ket{\phi_n},\quad n=1,2,3,$$

onde $\omega$ é uma constante real e positiva e

$$\begin{aligned}\ket{\phi_1}&=\frac12\ket{\alpha_1}+\frac{\sqrt3}{2}\ket{\alpha_3},\\\ket{\phi_2}&=\frac{\sqrt3}{2}\ket{\alpha_1}-\frac12\ket{\alpha_3}\quad\text{e}\\\ket{\phi_3}&=\ket{\alpha_2}.\end{aligned}$$

No instante inicial $t=0$, o vetor de estado do sistema é $\ket{\psi(0)}=\ket{\alpha_1}$. Determine o vetor de estado do sistema no instante $t_1=\pi/(2\omega)$.

- [x] $\ket{\psi(t_1)}=-\frac12\ket{\phi_1}+\frac{\sqrt3}{2}\ket{\phi_2}$
- [ ] $\ket{\psi(t_1)}=+\frac12\ket{\phi_1}+\frac{\sqrt3}{2}\ket{\phi_2}$
- [ ] $\ket{\psi(t_1)}=+\frac{\sqrt3}{2}\ket{\phi_1}+\frac12\ket{\phi_2}$
- [ ] $\ket{\psi(t_1)}=-\frac{\sqrt3}{2}\ket{\phi_1}+\frac12\ket{\phi_2}$
- [ ] $\ket{\psi(t_1)}=\ket{\phi_1}$

# es
Considera un sistema cuántico cuyo espacio de Hilbert es tridimensional. Los vectores $\ket{\alpha_1}$, $\ket{\alpha_2}$ y $\ket{\alpha_3}$ forman una base ortonormal de ese espacio. El problema de autovalores del hamiltoniano $H$ de ese sistema tiene la forma

$$H\ket{\phi_n}=2n\hbar\omega\ket{\phi_n},\quad n=1,2,3,$$

donde $\omega$ es una constante real y positiva y

$$\begin{aligned}\ket{\phi_1}&=\frac12\ket{\alpha_1}+\frac{\sqrt3}{2}\ket{\alpha_3},\\\ket{\phi_2}&=\frac{\sqrt3}{2}\ket{\alpha_1}-\frac12\ket{\alpha_3}\quad\text{y}\\\ket{\phi_3}&=\ket{\alpha_2}.\end{aligned}$$

En el instante inicial $t=0$, el vector de estado del sistema es $\ket{\psi(0)}=\ket{\alpha_1}$. Determina el vector de estado del sistema en el instante $t_1=\pi/(2\omega)$.

# pistas
1. El estado inicial no es un autoestado de $H$. Escríbelo como combinación de los $\ket{\phi_n}$.
2. El coeficiente de cada autoestado es $\langle\phi_n|\psi(0)\rangle$.
3. Multiplica cada término por $\ee^{-iE_nt_1/\hbar}$ con su propia energía.

# errores

1. Es el estado en $t=0$. En $t_1$ la fase de $\ket{\phi_1}$ es $\ee^{-i\pi}=-1$ y la de $\ket{\phi_2}$ es $\ee^{-i2\pi}=1$.
2. Intercambia las amplitudes y olvida las fases. $\ket{\alpha_1}$ tiene amplitud $\frac12$ en $\ket{\phi_1}$ y $\frac{\sqrt3}2$ en $\ket{\phi_2}$.
3. El cambio de signo es correcto, pero intercambia las amplitudes: $\frac12$ va con $\ket{\phi_1}$ y $\frac{\sqrt3}2$ con $\ket{\phi_2}$.
4. El estado inicial mezcla $\ket{\phi_1}$ y $\ket{\phi_2}$. Sin una medida, las probabilidades de cada energía no cambian.

# solución
La evolución es simple en los autoestados de $H$, así que escribimos en ellos el estado inicial. Los coeficientes son los productos escalares $\langle\phi_n|\alpha_1\rangle$, es decir, lo que cada $\ket{\phi_n}$ tiene de $\ket{\alpha_1}$:

$$\langle\phi_1|\alpha_1\rangle=\frac12,\qquad\langle\phi_2|\alpha_1\rangle=\frac{\sqrt3}{2}$$

El tercero es $\langle\phi_3|\alpha_1\rangle=0$. Entonces

$$\ket{\alpha_1}=\frac12\ket{\phi_1}+\frac{\sqrt3}{2}\ket{\phi_2}$$

Cada autoestado gana su fase $\ee^{-iE_nt/\hbar}=\ee^{-i2n\omega t}$. En $t_1=\pi/(2\omega)$ vale $\ee^{-in\pi}$:

- para $n=1$, $\ee^{-i\pi}=-1$;
- para $n=2$, $\ee^{-i2\pi}=+1$.

Solo cambia de signo el término de $\ket{\phi_1}$:

$$\ket{\psi(t_1)}=-\frac12\ket{\phi_1}+\frac{\sqrt3}{2}\ket{\phi_2}$$

**Comprobación.** Las probabilidades de las dos energías siguen siendo $\tfrac14$ y $\tfrac34$, y suman 1. Al volver a la base original,

$$\ket{\psi(t_1)}=\frac12\ket{\alpha_1}-\frac{\sqrt3}{2}\ket{\alpha_3}$$

que también tiene norma 1. El sistema ya no está en $\ket{\alpha_1}$.

**Error común.** Dejar el estado sin cambio de signo, como en $t=0$. El signo relativo entre los dos términos sí importa: cambia el estado físico.
