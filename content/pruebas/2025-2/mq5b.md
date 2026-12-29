---
title: Espín en un campo inclinado, con raíz de dos en x
topics: [momento-angular]
paper: false
---
# pt
Considere uma partícula de spin 1/2 cujo espaço de Hilbert bidimensional pode ter como base os estados $\ket{\mathord{+}}$ e $\ket{\mathord{-}}$, autovetores de $S_z$ com autovalores $+\hbar/2$ e $-\hbar/2$, respectivamente. Na presença de um campo magnético $\vec B$, o hamiltoniano dessa partícula é dado por

$$H=-\gamma\vec S\cdot\vec B,$$

em que $\gamma$ é uma constante (a razão giromagnética). Para um campo $\vec B=(\sqrt2B_0,0,B_0)$, em que $B_0$ é uma constante relacionada à intensidade do campo, e definindo $\omega_0=\gamma B_0/2$, os autovalores de $H$ são

- [x] $\pm\sqrt3\hbar\omega_0$.
- [ ] $\pm\sqrt5\hbar\omega_0$.
- [ ] $\pm\hbar\omega_0$.
- [ ] $0,\hbar\omega_0$.
- [ ] $\pm2\hbar\omega_0$.

# es
Una partícula de espín 1/2 tiene un espacio de Hilbert de dos dimensiones. Una base son los estados $\ket{\mathord{+}}$ y $\ket{\mathord{-}}$, autovectores de $S_z$ con autovalores $+\hbar/2$ y $-\hbar/2$, respectivamente. En presencia de un campo magnético $\vec B$, el hamiltoniano de la partícula es

$$H=-\gamma\vec S\cdot\vec B,$$

donde $\gamma$ es una constante (la razón giromagnética). Para un campo $\vec B=(\sqrt2B_0,0,B_0)$, donde $B_0$ es una constante relacionada con la intensidad del campo, y definiendo $\omega_0=\gamma B_0/2$, los autovalores de $H$ son

# pistas
1. Escribe $\vec S\cdot\vec B$ con las matrices de Pauli. ¿Qué componentes del campo intervienen?
2. Una matriz $2\times2$ de traza cero tiene autovalores $\pm E$, con $-E^2$ igual al determinante.
3. También puedes elegir el eje $z$ a lo largo de $\vec B$: solo importa $|\vec B|$.

# errores

1. Es el resultado con $B_x=2B_0$. Aquí $B_x=\sqrt2B_0$, y su cuadrado es $2B_0^2$, no $4B_0^2$.
2. Usa solo la componente $z$ del campo. La componente $x$ también cambia la energía.
3. Los dos autovalores deben sumar cero, porque $S_x$ y $S_z$ tienen traza nula. Aquí suman $\hbar\omega_0$.
4. Exigiría que los cuadrados de las componentes del campo sumaran $4B_0^2$. Suman $(2+1)B_0^2$.

# solución
**Hamiltoniano.** El campo tiene componentes en $x$ y en $z$:

$$H=-\gamma\left(\sqrt2B_0S_x+B_0S_z\right)$$

Con $S_x=\tfrac\hbar2\sigma_x$ y $S_z=\tfrac\hbar2\sigma_z$, el factor común es $\gamma B_0\hbar/2=\hbar\omega_0$:

$$H=-\hbar\omega_0\left(\sqrt2\sigma_x+\sigma_z\right)=-\hbar\omega_0\begin{pmatrix}1&\sqrt2\\\sqrt2&-1\end{pmatrix}$$

**Autovalores.** Su suma es la traza, que vale cero, así que son $\pm E$. Su producto, $-E^2$, es el determinante:

$$-E^2=(\hbar\omega_0)^2\,(-1-2)$$

$$E=\pm\sqrt{3}\ \hbar\omega_0$$

**Comprobación.** El espín medido a lo largo del campo vale $\pm\hbar/2$, así que $E=\mp\gamma\hbar|\vec B|/2$. Con $|\vec B|=\sqrt{2+1}\ B_0$ sale lo mismo.

**Error común.** $\pm\hbar\omega_0$ sale de usar solo la componente $z$ del campo. La componente $x$ también cambia la energía.
