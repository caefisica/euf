---
title: Medir un observable de dos niveles
topics: [formalismo]
paper: false
---
# pt
Considere um sistema quântico cujo espaço de estados é bidimensional. Seja $\{\ket1,\ket2\}$ uma base ortonormal nesse espaço, nessa ordem. Um observável $\hat O$ é representado nessa base pela matriz

$$O=s\begin{pmatrix}0&2\\2&0\end{pmatrix},$$

onde $s$ é uma constante. Se, em um certo instante, o sistema se encontra no estado $\ket\psi=\sqrt{\frac12}(\ket1-\ket2)$, os possíveis resultados de uma medida desse observável são

- [x] $-2s$ com probabilidade 1.
- [ ] $-2s$ com probabilidade 1/2 e $2s$ com probabilidade 1/2.
- [ ] $-2s$ com probabilidade 2/3 e $2s$ com probabilidade 1/3.
- [ ] $2s$ com probabilidade 1.
- [ ] $-2s$ com probabilidade 3/4 e $2s$ com probabilidade 1/4.

# es
Considera un sistema cuántico cuyo espacio de estados es bidimensional. Sea $\{\ket1,\ket2\}$ una base ortonormal de ese espacio, en ese orden. Un observable $\hat O$ se representa en esa base con la matriz

$$O=s\begin{pmatrix}0&2\\2&0\end{pmatrix},$$

donde $s$ es una constante. Si en cierto instante el sistema se encuentra en el estado $\ket\psi=\sqrt{\frac12}(\ket1-\ket2)$, los posibles resultados de una medida de ese observable son

- [x] $-2s$ con probabilidad 1.
- [ ] $-2s$ con probabilidad 1/2 y $2s$ con probabilidad 1/2.
- [ ] $-2s$ con probabilidad 2/3 y $2s$ con probabilidad 1/3.
- [ ] $2s$ con probabilidad 1.
- [ ] $-2s$ con probabilidad 3/4 y $2s$ con probabilidad 1/4.

# pistas
1. Los resultados posibles de una medida son los autovalores del observable.
2. Aplica la matriz al vector de $\ket\psi$. ¿Qué relación tiene el resultado con el vector inicial?
3. Si el estado es un autoestado del observable, la medida tiene un solo resultado posible.

# errores

1. Da las probabilidades de $\ket1$ y $\ket2$, que no son autoestados de $\hat O$. El estado $\ket\psi$ sí lo es, y por eso el resultado es seguro.
2. Reparte la probabilidad entre dos resultados. Como $\hat O\ket\psi=-2s\ket\psi$, la probabilidad de $2s$ es cero.
3. Es el autovalor de $\sqrt{\frac12}(\ket1+\ket2)$. Con el signo menos, el autovalor es $-2s$.
4. Reparte la probabilidad entre dos resultados. El autoestado de $2s$ es ortogonal a $\ket\psi$, así que $2s$ nunca sale.

# solución
Aplica el observable al estado:

$$O\ket\psi=\frac{s}{\sqrt2}\begin{pmatrix}0&2\\2&0\end{pmatrix}\begin{pmatrix}1\\-1\end{pmatrix}=\frac{2s}{\sqrt2}\begin{pmatrix}-1\\1\end{pmatrix}$$

El resultado es el mismo vector multiplicado por $-2s$:

$$O\ket\psi=-2s\ket\psi$$

El estado es un autoestado de $\hat O$. La medida da $-2s$ con probabilidad 1.

**Comprobación.** Los autovalores salen de $\lambda^2-4s^2=0$, es decir, $\lambda=\pm2s$. El valor medio es $\bra\psi\hat O\ket\psi=-2s$, uno de los dos extremos, y eso solo ocurre si la medida da siempre ese valor.

**Error común.** Repartir la probabilidad en mitades porque $\ket1$ y $\ket2$ tienen el mismo peso. Esas son las probabilidades de $\ket1$ y $\ket2$, que no son autoestados de $\hat O$.
