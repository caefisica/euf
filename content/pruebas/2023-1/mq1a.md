---
title: Medir el espín en z y luego en y
topics: [formalismo, momento-angular]
paper: false
---
# pt
Suponha que átomos de momento angular orbital total nulo e spin total $1/2$ sejam preparados em um mesmo estado de spin, dado por $\ket\psi=\cos\theta\ket{\mathord{+}}+\sen\theta\ket{\mathord{-}}$, onde $\ket{\mathord{+}}$ e $\ket{\mathord{-}}$ são autoestados do observável $\hat S_z$, associado à projeção do spin na direção $z$, com autovalores $+\hbar/2$ e $-\hbar/2$, respectivamente. A probabilidade de obtermos $\hbar/2$ em uma medição da componente do spin de um desses átomos na direção $y$ logo após termos medido a componente na direção $z$ é

- [x] $1/2$
- [ ] $\cos^2\theta$
- [ ] $\sen^2\theta$
- [ ] $1/2+\sen\theta\cos\theta$
- [ ] $0$

# es
Supón que se preparan átomos con momento angular orbital total nulo y espín total $1/2$ en un mismo estado de espín, dado por $\ket\psi=\cos\theta\ket{\mathord{+}}+\sen\theta\ket{\mathord{-}}$, donde $\ket{\mathord{+}}$ y $\ket{\mathord{-}}$ son autoestados del observable $\hat S_z$, asociado a la proyección del espín en la dirección $z$, con autovalores $+\hbar/2$ y $-\hbar/2$, respectivamente. La probabilidad de obtener $\hbar/2$ al medir la componente del espín de uno de esos átomos en la dirección $y$, justo después de haber medido la componente en la dirección $z$, es

# pistas
1. ¿En qué estado queda el átomo después de la medición en $z$? Ya no es $\ket\psi$.
2. Escribe el autoestado de $\hat S_y$ con valor $+\hbar/2$ en la base de $\hat S_z$.
3. Calcula la probabilidad desde $\ket{\mathord{+}}$ y desde $\ket{\mathord{-}}$, y combínalas con el peso de cada resultado.

# errores

1. Es la probabilidad de obtener $+\hbar/2$ en la medición en $z$, no en la de $y$.
2. Es la probabilidad de obtener $-\hbar/2$ en la medición en $z$, no en la de $y$.
3. Es lo que daría medir $x$ directamente sobre $\ket\psi$. Aquí se mide $y$, y antes se midió $z$.
4. Sería cero solo si el átomo ya tuviera $-\hbar/2$ en $y$. Después de medir $z$, los dos resultados en $y$ son igual de probables.

# solución
**Después de medir en $z$.** El átomo queda en $\ket{\mathord{+}}$, con probabilidad $\cos^2\theta$, o en $\ket{\mathord{-}}$, con probabilidad $\sen^2\theta$.

**Medición en $y$.** El autoestado con valor $+\hbar/2$ es

$$\ket{\mathord{+}}_y=\frac{1}{\sqrt2}\left(\ket{\mathord{+}}+i\ket{\mathord{-}}\right)$$

Se confirma con la matriz de $\hat S_y$:

$$\frac\hbar2\begin{pmatrix}0&-i\\i&0\end{pmatrix}\begin{pmatrix}1\\i\end{pmatrix}=\frac\hbar2\begin{pmatrix}1\\i\end{pmatrix}$$

La probabilidad es el módulo al cuadrado del producto escalar con el estado que dejó la primera medición. Los productos son $1/\sqrt2$ desde $\ket{\mathord{+}}$ y $-i/\sqrt2$ desde $\ket{\mathord{-}}$. En los dos casos el módulo al cuadrado es $\frac12$. En total,

$$P=\cos^2\theta\cdot\frac12+\sen^2\theta\cdot\frac12=\frac12$$

**Comprobación.** El valor $-\hbar/2$ tiene por simetría la misma probabilidad, y las dos suman 1. El resultado no depende de $\theta$: la medición en $z$ borró la relación entre los dos coeficientes.

**Error común.** $\cos^2\theta$ es la probabilidad de obtener $+\hbar/2$ en la medición en $z$, no en la de $y$.
