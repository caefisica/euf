---
title: Probabilidad que oscila entre los niveles 1 y 3
topics: [evolucion]
paper: true
---
# pt
Seja um sistema quântico cujo espaço de Hilbert é tridimensional, sendo o problema de autovalores do seu hamiltoniano $H$ dado por

$$H\ket{\phi_n}=n\,\hbar\omega\ket{\phi_n},\quad n=1,2,3,$$

onde $\omega$ é uma constante real e positiva. No instante inicial, $t=0$, o estado do sistema é dado por

$$\ket{\psi(t=0)}=\frac12\ket{\phi_1}+\frac{1}{\sqrt2}\ket{\phi_2}+\frac12\ket{\phi_3}.$$

Escolha a alternativa que apresenta corretamente a probabilidade $P(t)$ de encontrar o sistema no estado $\ket{\beta}$ em um instante genérico $t$, onde

$$\ket{\beta}=\frac{1}{\sqrt2}\left(\ket{\phi_1}-\ket{\phi_3}\right).$$

- [x] $P(t)=\frac14[1-\cos(2\omega t)]$
- [ ] $P(t)=\frac14[1+\cos(2\omega t)]$
- [ ] $P(t)=\frac14[1-\sen(2\omega t)]$
- [ ] $P(t)=\frac12[1+\sen(2\omega t)]$
- [ ] $P(t)=\frac12[1+\cos(2\omega t)]$

# es
Considera un sistema cuántico cuyo espacio de Hilbert es tridimensional. El problema de autovalores de su hamiltoniano $H$ es

$$H\ket{\phi_n}=n\,\hbar\omega\ket{\phi_n},\quad n=1,2,3,$$

donde $\omega$ es una constante real y positiva. En el instante inicial, $t=0$, el estado del sistema es

$$\ket{\psi(t=0)}=\frac12\ket{\phi_1}+\frac{1}{\sqrt2}\ket{\phi_2}+\frac12\ket{\phi_3}.$$

Elige la alternativa que da correctamente la probabilidad $P(t)$ de encontrar el sistema en el estado $\ket{\beta}$ en un instante cualquiera $t$, donde

$$\ket{\beta}=\frac{1}{\sqrt2}\left(\ket{\phi_1}-\ket{\phi_3}\right).$$

# pistas
1. Cada autoestado de energía evoluciona con su propia fase, $e^{-iE_nt/\hbar}$.
2. Calcula el producto interno de $\ket{\beta}$ con $\ket{\psi(t)}$. ¿Qué componente no aporta nada?
3. En el módulo al cuadrado solo queda la diferencia de fase entre las dos componentes.

# errores

1. Corresponde al estado con la suma, $(\ket{\phi_1}+\ket{\phi_3})/\sqrt2$. Con la resta, los dos términos se cancelan en $t=0$ y la probabilidad empieza en cero.
2. En $t=0$ da $\frac14$. Los coeficientes de $\ket{\phi_1}$ y $\ket{\phi_3}$ son iguales, así que la resta da cero en ese instante.
3. En $t=0$ da $\frac12$, y debe dar cero. Además llega a 1, cuando $\ket{\phi_1}$ y $\ket{\phi_3}$ solo reúnen la mitad de la probabilidad.
4. En $t=0$ da 1, y debe dar cero. $\ket{\phi_1}$ y $\ket{\phi_3}$ solo reúnen la mitad de la probabilidad, así que nunca pasa de $\frac12$.

# solución
La probabilidad es $P(t)=|\bra{\beta}\psi(t)\rangle|^2$. Primero se halla el estado en el instante $t$ y después se proyecta sobre $\ket{\beta}$.

**Evolución del estado.** El estado inicial ya está escrito en autoestados de energía. Cada uno solo gana la fase $e^{-iE_nt/\hbar}$, y con $E_n=n\hbar\omega$ esa fase es $e^{-in\omega t}$:

$$\begin{aligned}\ket{\psi(t)}={}&\frac12e^{-i\omega t}\ket{\phi_1}+\frac{1}{\sqrt2}e^{-2i\omega t}\ket{\phi_2}\\&+\frac12e^{-3i\omega t}\ket{\phi_3}\end{aligned}$$

**Proyección.** Los $\ket{\phi_n}$ son ortonormales. $\ket{\beta}$ no tiene componente en $\ket{\phi_2}$, así que ese término no aporta. Los otros dos llevan los coeficientes $1/\sqrt2$ y $-1/\sqrt2$:

$$\bra{\beta}\psi(t)\rangle=\frac{1}{\sqrt2}\cdot\frac12e^{-i\omega t}-\frac{1}{\sqrt2}\cdot\frac12e^{-3i\omega t}$$

$$\bra{\beta}\psi(t)\rangle=\frac{1}{2\sqrt2}\left(e^{-i\omega t}-e^{-3i\omega t}\right)$$

**Módulo al cuadrado.** Se saca $e^{-i\omega t}$ como factor, que tiene módulo 1. Queda $1-e^{-i\theta}$, con $\theta=2\omega t$. Su módulo al cuadrado es el producto por su conjugado:

$$(1-e^{-i\theta})(1-e^{i\theta})=2-(e^{i\theta}+e^{-i\theta})=2-2\cos\theta$$

El factor de adelante, al cuadrado, es $1/8$:

$$P(t)=\frac18\left[2-2\cos(2\omega t)\right]=\frac14\left[1-\cos(2\omega t)\right]$$

**Comprobación.** En $t=0$, las componentes 1 y 3 de $\ket\psi$ son iguales, y $\ket{\beta}$ es su resta: $P(0)=0$. El máximo es $1/2$, que es el peso total de esas dos componentes en $\ket\psi$.

**Error común.** El signo $+$ en lugar de $-$ corresponde al estado con la suma, $(\ket{\phi_1}+\ket{\phi_3})/\sqrt2$.
