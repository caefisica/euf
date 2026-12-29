---
title: Sistema de tres estados con dos observables
topics: [formalismo, evolucion]
paper: true
---
# pt
Considere um sistema físico cujo espaço de estados, tridimensional, tem como uma base ortonormal os kets $\ket{u_1}$, $\ket{u_2}$, $\ket{u_3}$. Nessa base, o operador Hamiltoniano $\hat H$ do sistema e dois observáveis $\hat A$ e $\hat B$ têm as representações matriciais

$$\hat H=\hbar\omega_0\begin{pmatrix}1&0&0\\0&2&0\\0&0&2\end{pmatrix},$$

$$\hat A=a\begin{pmatrix}1&0&0\\0&0&1\\0&1&0\end{pmatrix},$$

$$\hat B=b\begin{pmatrix}0&1&0\\1&0&0\\0&0&1\end{pmatrix},$$

sendo $\omega_0$, $a$ e $b$ constantes reais. Suponha que, no instante $t=0$, o sistema físico está no estado

$$\ket{\psi(0)}=\frac{1}{\sqrt2}\ket{u_1}+\frac12\ket{u_2}+\frac12\ket{u_3}.$$

Assinale a alternativa correta.

- [x] Os possíveis resultados de uma medição da energia no instante $t=0$ são $\hbar\omega_0$ e $2\hbar\omega_0$, ambos com probabilidade $1/2$.
- [ ] Os possíveis resultados de uma medição da quantidade física associada ao observável $\hat A$ no instante $t=0$ são $a$ e $-a$, ambos com probabilidade $1/2$.
- [ ] Os possíveis resultados de uma medição da quantidade física associada ao observável $\hat B$ no instante $t=0$ são $b$, com probabilidade $1/4$, e $-b$, com probabilidade $3/4$.
- [ ] Se nenhuma medição for feita, o estado do sistema em um tempo $t>0$ será $\ket{\psi(t)}=\frac{1}{\sqrt2}e^{-i\omega_0t}\ket{u_1}$ $+\,\frac12e^{-i2\omega_0t}\ket{u_2}+\frac12e^{-i\omega_0t}\ket{u_3}$.
- [ ] Se nenhuma medição for feita, o valor médio da energia do sistema em um tempo $t>0$ pode ser diferente do valor médio em $t=0$.

# es
Considera un sistema físico cuyo espacio de estados, de tres dimensiones, tiene como base ortonormal los kets $\ket{u_1}$, $\ket{u_2}$, $\ket{u_3}$. En esa base, el operador hamiltoniano $\hat H$ del sistema y dos observables $\hat A$ y $\hat B$ tienen las representaciones matriciales

$$\hat H=\hbar\omega_0\begin{pmatrix}1&0&0\\0&2&0\\0&0&2\end{pmatrix},$$

$$\hat A=a\begin{pmatrix}1&0&0\\0&0&1\\0&1&0\end{pmatrix},$$

$$\hat B=b\begin{pmatrix}0&1&0\\1&0&0\\0&0&1\end{pmatrix},$$

donde $\omega_0$, $a$ y $b$ son constantes reales. Supón que, en el instante $t=0$, el sistema físico está en el estado

$$\ket{\psi(0)}=\frac{1}{\sqrt2}\ket{u_1}+\frac12\ket{u_2}+\frac12\ket{u_3}.$$

Marca la alternativa correcta.

- [x] Los posibles resultados de una medición de la energía en el instante $t=0$ son $\hbar\omega_0$ y $2\hbar\omega_0$, ambos con probabilidad $1/2$.
- [ ] Los posibles resultados de una medición de la cantidad física asociada al observable $\hat A$ en el instante $t=0$ son $a$ y $-a$, ambos con probabilidad $1/2$.
- [ ] Los posibles resultados de una medición de la cantidad física asociada al observable $\hat B$ en el instante $t=0$ son $b$, con probabilidad $1/4$, y $-b$, con probabilidad $3/4$.
- [ ] Si no se hace ninguna medición, el estado del sistema en un tiempo $t>0$ será $\ket{\psi(t)}=\frac{1}{\sqrt2}e^{-i\omega_0t}\ket{u_1}$ $+\,\frac12e^{-i2\omega_0t}\ket{u_2}+\frac12e^{-i\omega_0t}\ket{u_3}$.
- [ ] Si no se hace ninguna medición, el valor medio de la energía del sistema en un tiempo $t>0$ puede ser diferente del valor medio en $t=0$.

# pistas
1. $H$ es diagonal: los autovalores de la energía se leen directo, y uno de ellos se repite.
2. La probabilidad de un autovalor repetido suma los cuadrados de todos los coeficientes que le corresponden.
3. Para $A$ y $B$ busca los autovectores. Prueba si $\ket{\psi(0)}$ ya es autovector de alguna de las dos.

# errores

1. $\hat A$ intercambia $\ket{u_2}$ y $\ket{u_3}$, que tienen la misma amplitud. El estado no cambia, así que sale $a$ con certeza.
2. El autoestado de $-b$ es $\frac1{\sqrt2}(\ket{u_1}-\ket{u_2})$. Las amplitudes $\frac1{\sqrt2}$ y $\frac12$ casi se cancelan, y su probabilidad es solo $0{,}02$.
3. La fase de $\ket{u_3}$ está mal. Su energía es $2\hbar\omega_0$, así que le toca $e^{-i2\omega_0t}$.
4. $\hat H$ no depende del tiempo. Las probabilidades de cada energía no cambian, y su valor medio tampoco.

# solución
Los resultados posibles de una medición son los autovalores del observable. La probabilidad de cada uno es la suma de los módulos al cuadrado de los coeficientes de sus autoestados.

**Energía.** $\hat H$ es diagonal, así que los $\ket{u_i}$ son sus autoestados. $\ket{u_1}$ tiene energía $\hbar\omega_0$. $\ket{u_2}$ y $\ket{u_3}$ tienen $2\hbar\omega_0$:

$$P(\hbar\omega_0)=\left(\frac{1}{\sqrt2}\right)^2=\frac12$$

$$P(2\hbar\omega_0)=\frac14+\frac14=\frac12$$

**Las otras afirmaciones son falsas.**

- **Observable $\hat A$.** La matriz intercambia $\ket{u_2}$ y $\ket{u_3}$, que tienen el mismo coeficiente. Entonces $\hat A\ket{\psi(0)}=a\ket{\psi(0)}$, y sale $a$ con probabilidad 1.
- **Observable $\hat B$.** La matriz intercambia $\ket{u_1}$ y $\ket{u_2}$, así que cambia el signo de $\frac{1}{\sqrt2}(\ket{u_1}-\ket{u_2})$: es el autovector de $-b$. Su probabilidad es $\frac12\left(\frac{1}{\sqrt2}-\frac12\right)^2\approx0{,}02$, y la de $b$ es $0{,}98$.
- **Estado en $t$.** $\ket{u_3}$ tiene energía $2\hbar\omega_0$, así que su fase es $e^{-i2\omega_0t}$, no $e^{-i\omega_0t}$.
- **Valor medio de la energía.** $\hat H$ no depende del tiempo, y $\mean{H}$ se conserva.

**Comprobación.** Las probabilidades suman 1 y dan $\mean{H}=\frac12\hbar\omega_0+\frac12\cdot2\hbar\omega_0=\frac32\hbar\omega_0$. Es lo mismo que da $\bra{\psi}\hat H\ket{\psi}=\left(\frac12\cdot1+\frac14\cdot2+\frac14\cdot2\right)\hbar\omega_0$.
