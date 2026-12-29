---
title: Medir el espín en z y luego en x
topics: [formalismo, momento-angular]
paper: false
---
# pt
Suponha que átomos de momento angular orbital total nulo e spin total $1/2$ sejam preparados em um mesmo estado de spin, dado por $\ket\psi=\cos\theta\ket{\mathord{+}}+\sen\theta\ket{\mathord{-}}$, onde $\ket{\mathord{+}}$ e $\ket{\mathord{-}}$ são autoestados do observável $\hat S_z$, associado à projeção do spin na direção $z$, com autovalores $+\hbar/2$ e $-\hbar/2$, respectivamente. A probabilidade de obtermos $\hbar/2$ em uma medição da componente do spin de um desses átomos na direção $x$ logo após termos medido a componente na direção $z$ é

- [x] $1/2$
- [ ] $\cos^2\theta$
- [ ] $\sen^2\theta$
- [ ] $1/2+\sen\theta\cos\theta$
- [ ] $0$

# es
Supón que se preparan átomos con momento angular orbital total nulo y espín total $1/2$ en un mismo estado de espín, dado por $\ket\psi=\cos\theta\ket{\mathord{+}}+\sen\theta\ket{\mathord{-}}$, donde $\ket{\mathord{+}}$ y $\ket{\mathord{-}}$ son autoestados del observable $\hat S_z$, asociado a la proyección del espín en la dirección $z$, con autovalores $+\hbar/2$ y $-\hbar/2$, respectivamente. La probabilidad de obtener $\hbar/2$ al medir la componente del espín de uno de esos átomos en la dirección $x$, justo después de haber medido la componente en la dirección $z$, es

# pistas
1. Hay dos mediciones seguidas. La primera cambia el estado.
2. Después de medir en $z$, el átomo está en $\ket{\mathord{+}}$ o en $\ket{\mathord{-}}$, ya no en la superposición.
3. El autoestado de $\hat S_x$ con valor $+\hbar/2$ es la suma normalizada de $\ket{\mathord{+}}$ y $\ket{\mathord{-}}$.

# errores

1. Es la probabilidad de obtener $+\hbar/2$ en la medición en $z$, no en la de $x$.
2. Es la probabilidad de obtener $-\hbar/2$ en la medición en $z$, no en la de $x$.
3. Olvida la medición en $z$. Es lo que daría medir $x$ directamente sobre $\ket\psi$.
4. Sería cero solo si el átomo ya tuviera $-\hbar/2$ en $x$. Después de medir $z$, los dos resultados en $x$ son igual de probables.

# solución
**Después de medir en $z$.** El átomo queda en $\ket{\mathord{+}}$, con probabilidad $\cos^2\theta$, o en $\ket{\mathord{-}}$, con probabilidad $\sen^2\theta$.

**Medición en $x$.** El autoestado con valor $+\hbar/2$ es

$$\ket{\mathord{+}}_x=\frac{1}{\sqrt2}\left(\ket{\mathord{+}}+\ket{\mathord{-}}\right)$$

Se confirma con la matriz de $\hat S_x$:

$$\frac\hbar2\begin{pmatrix}0&1\\1&0\end{pmatrix}\begin{pmatrix}1\\1\end{pmatrix}=\frac\hbar2\begin{pmatrix}1\\1\end{pmatrix}$$

La probabilidad es el cuadrado del producto escalar con el estado que dejó la primera medición. Ese producto es $1/\sqrt2$ desde cualquiera de los dos estados, y su cuadrado, $\frac12$. En total,

$$P=\cos^2\theta\cdot\frac12+\sen^2\theta\cdot\frac12=\frac12$$

**Comprobación.** Con $\theta=0$ el estado inicial ya es $\ket{\mathord{+}}$ y la medición en $z$ no lo cambia. La probabilidad en $x$ es $\frac12$, igual que en la fórmula.

**Error común.** Olvidar la medición en $z$. Si se midiera $x$ directamente sobre $\ket\psi$, saldría

$$\frac12(\cos\theta+\sen\theta)^2=\frac12+\sen\theta\cos\theta$$
