---
title: Probabilidades que oscilan entre tres niveles
topics: [evolucion, formalismo]
paper: true
---
# pt
Suponha que o hamiltoniano de um sistema físico, com espaço de Hilbert tridimensional, tenha a equação de autovalores dada por

$$\hat H\ket{E_n}=E_n\ket{E_n},$$

com $E_1=-\hbar\omega$, $E_2=0$ e $E_3=\hbar\omega$.

Sabe-se também que um outro observável físico $\hat B$ do sistema tem autovalores $b_+$, $b_-$ e $b_z$, com autovetores dados respectivamente por

$$\ket{b_\pm}=\frac{1}{\sqrt2}\Big(\ket{E_1}\pm\ket{E_3}\Big),\ \text{e}\ \ket{b_z}=\ket{E_2}.$$

Se o vetor de estado inicial do sistema for

$$\ket{\psi(t=0)}=\frac12\Big(\ket{E_1}+\ket{E_3}\Big)+\frac{1}{\sqrt2}\ket{E_2},$$

Verifique qual afirmação abaixo está correta com relação aos possíveis resultados de uma medida do observável $\hat B$ ou ao seu valor médio em função do tempo:

- [x] A probabilidade máxima de obtenção do autovalor $b_-$ é $1/2$, ocorrendo nos instantes $t=(2n+1)\pi/(2\omega)$, onde $n=0,1,2,3,\dots$
- [ ] A probabilidade máxima de obtenção do autovalor $b_+$ é $1/4$, ocorrendo nos instantes $t=n\pi/\omega$, onde $n=0,1,2,3,\dots$
- [ ] A probabilidade máxima de obtenção do autovalor $b_+$ é $1$, ocorrendo nos instantes $t=2\pi n/\omega$, onde $n=0,2,4,\dots$
- [ ] A probabilidade máxima de obtenção do autovalor $b_-$ é $1$, ocorrendo nos instantes $t=n\pi/\omega$, onde $n=0,2,4,\dots$
- [ ] O valor médio do observável $\hat B$ é uma constante de movimento.

# es
Supón que el hamiltoniano de un sistema físico, con espacio de Hilbert tridimensional, cumple la ecuación de autovalores

$$\hat H\ket{E_n}=E_n\ket{E_n},$$

con $E_1=-\hbar\omega$, $E_2=0$ y $E_3=\hbar\omega$.

Se sabe también que otro observable físico $\hat B$ del sistema tiene autovalores $b_+$, $b_-$ y $b_z$, con autovectores dados respectivamente por

$$\ket{b_\pm}=\frac{1}{\sqrt2}\Big(\ket{E_1}\pm\ket{E_3}\Big),\ \text{y}\ \ket{b_z}=\ket{E_2}.$$

Si el vector de estado inicial del sistema es

$$\ket{\psi(t=0)}=\frac12\Big(\ket{E_1}+\ket{E_3}\Big)+\frac{1}{\sqrt2}\ket{E_2},$$

verifica cuál de estas afirmaciones es correcta sobre los posibles resultados de una medida del observable $\hat B$ o sobre su valor medio en función del tiempo:

- [x] La probabilidad máxima de obtener el autovalor $b_-$ es $1/2$, y ocurre en los instantes $t=(2n+1)\pi/(2\omega)$, donde $n=0,1,2,3,\dots$
- [ ] La probabilidad máxima de obtener el autovalor $b_+$ es $1/4$, y ocurre en los instantes $t=n\pi/\omega$, donde $n=0,1,2,3,\dots$
- [ ] La probabilidad máxima de obtener el autovalor $b_+$ es $1$, y ocurre en los instantes $t=2\pi n/\omega$, donde $n=0,2,4,\dots$
- [ ] La probabilidad máxima de obtener el autovalor $b_-$ es $1$, y ocurre en los instantes $t=n\pi/\omega$, donde $n=0,2,4,\dots$
- [ ] El valor medio del observable $\hat B$ es una constante de movimiento.

# pistas
1. Cada autoestado de energía gana su propia fase: $\ket{E_n}\to e^{-iE_nt/\hbar}\ket{E_n}$.
2. La probabilidad de medir $b_\pm$ es $|\langle b_\pm|\psi(t)\rangle|^2$.
3. La suma y la resta de $e^{i\omega t}$ y $e^{-i\omega t}$ dan un coseno y un seno.

# errores

1. Los instantes son correctos, pero la probabilidad máxima es $\frac12$: $P_+=\frac12\cos^2\omega t$.
2. Olvida la parte con $\ket{E_2}$, que siempre se lleva $\frac12$ de la probabilidad. $P_+$ nunca pasa de $\frac12$.
3. En esos instantes $P_-=\frac12\sen^2\omega t$ vale cero. Además, nunca pasa de $\frac12$, porque $\ket{E_2}$ se lleva la otra mitad.
4. $\ket{b_+}$ y $\ket{b_-}$ mezclan estados de energía distinta, así que $\hat B$ no conmuta con $\hat H$. Su valor medio oscila.

# solución
**Paso 1: el estado en el instante $t$.** Cada autoestado de energía gana una fase: $\ket{E_n}\to e^{-iE_nt/\hbar}\ket{E_n}$. Con $E_1=-\hbar\omega$, $E_2=0$ y $E_3=\hbar\omega$, las fases son $e^{i\omega t}$, $1$ y $e^{-i\omega t}$:

$$\ket{\psi(t)}=\frac12\Big(e^{i\omega t}\ket{E_1}+e^{-i\omega t}\ket{E_3}\Big)+\frac{1}{\sqrt2}\ket{E_2}$$

**Paso 2: las amplitudes.** La probabilidad de medir $b$ es $|\langle b|\psi(t)\rangle|^2$. Usamos que $\{\ket{E_n}\}$ es ortonormal. Para $b_\pm$:

$$\langle b_\pm|\psi(t)\rangle=\frac{1}{\sqrt2}\cdot\frac12\left(e^{i\omega t}\pm e^{-i\omega t}\right)$$

Las fórmulas de Euler son $e^{i\omega t}+e^{-i\omega t}=2\cos\omega t$ y $e^{i\omega t}-e^{-i\omega t}=2i\sen\omega t$. Entonces

$$\langle b_+|\psi(t)\rangle=\frac{\cos\omega t}{\sqrt2},\qquad\langle b_-|\psi(t)\rangle=\frac{i\sen\omega t}{\sqrt2}$$

Para $b_z$ la amplitud es $\dfrac{1}{\sqrt2}$.

**Paso 3: las probabilidades.** Elevamos los módulos al cuadrado:

$$P_+=\frac12\cos^2\omega t,\quad P_-=\frac12\sen^2\omega t,\quad P_z=\frac12$$

**Paso 4: el máximo de $P_-$.** El seno al cuadrado vale como mucho $1$, así que $P_-$ llega hasta $1/2$. Eso ocurre cuando $\omega t$ es un múltiplo impar de $\pi/2$:

$$\omega t=(2n+1)\frac\pi2\quad\Rightarrow\quad t=\frac{(2n+1)\pi}{2\omega}$$

Es la afirmación correcta.

**Paso 5: las otras afirmaciones.** El máximo de $P_+$ también es $1/2$, en $t=n\pi/\omega$. No es $1/4$ ni $1$. Ninguna de las dos llega a $1$, porque la mitad de la probabilidad siempre está en $b_z$. El valor medio es

$$\langle\hat B\rangle=\frac{b_+}{2}\cos^2\omega t+\frac{b_-}{2}\sen^2\omega t+\frac{b_z}{2}$$

y cambia con el tiempo, porque $b_+\neq b_-$. No es una constante de movimiento.

**Comprobación.** La suma es $P_++P_-+P_z=\frac12+\frac12=1$ en todo instante. En $t=0$ queda $P_-=0$, y el estado inicial, en efecto, no contiene $\ket{b_-}$: es $\frac{1}{\sqrt2}\ket{b_+}+\frac{1}{\sqrt2}\ket{b_z}$.

**Error común.** Olvidar el término con $\ket{E_2}$ al proyectar o al normalizar. Sin él, $P_-$ llegaría a $1$.
