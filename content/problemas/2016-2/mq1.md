---
title: Oscilador isotrópico en tres dimensiones
topics: [oscilador, formalismo]
---

# pt

Considere a dinâmica quântica não relativística de uma partícula de massa $m$ num potencial harmônico tridimensional isotrópico de frequência angular $\omega$ dado por

$$V(x,y,z)=\frac{m\omega^2}2(x^2+y^2+z^2).$$

(a) Escreva os auto-estados $|n_1,n_2,n_3\rangle$ da Hamiltoniana total $\hat H$ em termos dos auto-estados de osciladores harmônicos unidimensionais $|n_i\rangle$ $(i=1,2,3)$ e também as auto-energias de $\hat H$.

(b) Uma das auto-energias do sistema é $\frac72\hbar\omega$. Qual é a sua degenerescência?

(c) O observável $\hat H$ é medido quando o sistema se encontra no seguinte estado (considere os auto-estados $|n_1,n_2,n_3\rangle$ normalizados): $|\psi\rangle=\frac1{\sqrt2}|0,0,1\rangle\allowbreak+\frac12|0,1,0\rangle\allowbreak+\frac12|0,1,1\rangle$. Que resultados podem ser obtidos e com que probabilidades?

(d) Suponha que a medida do item (c) resultou no valor $\frac52\hbar\omega$. Considere $t=0$ o instante imediatamente posterior a essa medida. Determine o estado do sistema $|\psi(t)\rangle$ para $t>0$.

# es

Considera la dinámica cuántica no relativista de una partícula de masa $m$ en un potencial armónico tridimensional isotrópico de frecuencia angular $\omega$ dado por

$$V(x,y,z)=\frac{m\omega^2}2(x^2+y^2+z^2).$$

(a) Escribe los autoestados $|n_1,n_2,n_3\rangle$ del hamiltoniano total $\hat H$ en términos de los autoestados de osciladores armónicos unidimensionales $|n_i\rangle$ $(i=1,2,3)$ y también las autoenergías de $\hat H$.

(b) Una de las autoenergías del sistema es $\frac72\hbar\omega$. ¿Cuál es su degeneración?

(c) Se mide el observable $\hat H$ cuando el sistema está en el siguiente estado (considera normalizados los autoestados $|n_1,n_2,n_3\rangle$): $|\psi\rangle=\frac1{\sqrt2}|0,0,1\rangle\allowbreak+\frac12|0,1,0\rangle\allowbreak+\frac12|0,1,1\rangle$. ¿Qué resultados se pueden obtener y con qué probabilidades?

(d) Supón que la medida de (c) dio el valor $\frac52\hbar\omega$. Considera $t=0$ el instante inmediatamente posterior a esa medida. Determina el estado del sistema $|\psi(t)\rangle$ para $t>0$.

# pistas

(a) El hamiltoniano se separa en una suma: un oscilador para cada eje.

(b) ¿De cuántas maneras pueden sumar $2$ tres números enteros que no son negativos?

(c) Halla la energía de cada término. Dos de ellos tienen la misma.

(d) La medida solo deja los términos con esa energía. Falta normalizar y añadir la evolución.

# resultados

(a) $|n_1,n_2,n_3\rangle=|n_1\rangle\otimes|n_2\rangle\otimes|n_3\rangle$, con $n_i=0,1,2,\ldots$

$$E=\left(n_1+n_2+n_3+\frac32\right)\hbar\omega$$

(b) $6$

(c) $\frac52\hbar\omega$ con probabilidad $\frac34$ y $\frac72\hbar\omega$ con probabilidad $\frac14$

(d) $|\psi(t)\rangle=e^{-5i\omega t/2}\left[\sqrt{\dfrac23}|0,0,1\rangle\right.\allowbreak\left.+\dfrac1{\sqrt3}|0,1,0\rangle\right]$

La fase es común a los dos términos, así que también vale sin ella.

# solución

(a) El hamiltoniano es una suma de tres osciladores, uno para cada eje:

$$\hat H=\hat H_x+\hat H_y+\hat H_z$$

$$\hat H_x=\frac{\hat p_x^2}{2m}+\frac{m\omega^2}2\hat x^2$$

y lo mismo para $y$ y $z$. Los tres conmutan entre sí, porque cada uno actúa en su propia coordenada. Por eso los autoestados de $\hat H$ son productos de los autoestados de cada uno:

$$|n_1,n_2,n_3\rangle=|n_1\rangle\otimes|n_2\rangle\otimes|n_3\rangle$$

con $n_i=0,1,2,\ldots$ Cada oscilador aporta $(n_i+\frac12)\hbar\omega$, y las energías se suman:

$$E=\left(n_1+n_2+n_3+\frac32\right)\hbar\omega$$

(b) Igualamos la energía de (a) a $\frac72\hbar\omega$:

$$n_1+n_2+n_3=\frac72-\frac32=2$$

Contamos los tríos de enteros que suman $2$:

- **Un eje con $2$ y los demás con $0$:** $(2,0,0)$, $(0,2,0)$ y $(0,0,2)$.
- **Dos ejes con $1$ y el otro con $0$:** $(1,1,0)$, $(1,0,1)$ y $(0,1,1)$.

Son 6 estados, así que la degeneración es $6$.

(c) La energía de cada término sale de (a):

- $|0,0,1\rangle$ y $|0,1,0\rangle$: la suma es $1$ y la energía es $\frac52\hbar\omega$.
- $|0,1,1\rangle$: la suma es $2$ y la energía es $\frac72\hbar\omega$.

La probabilidad de una energía es la suma de los $|c|^2$ de todos los estados que la tienen:

$$P\left(\frac52\hbar\omega\right)=\left|\frac1{\sqrt2}\right|^2+\left|\frac12\right|^2=\frac12+\frac14=\frac34$$

$$P\left(\frac72\hbar\omega\right)=\left|\frac12\right|^2=\frac14$$

**Comprobación.** Las dos suman $1$, como debe ser con un estado normalizado.

(d) **Después de la medida.** El estado se proyecta sobre los estados de energía $\frac52\hbar\omega$. Quedan los dos primeros términos, con una constante de normalización $\alpha$:

$$|\psi(0)\rangle=\alpha\left[\frac1{\sqrt2}|0,0,1\rangle+\frac12|0,1,0\rangle\right]$$

$$|\alpha|^2\left(\frac12+\frac14\right)=1\Rightarrow\alpha=\frac2{\sqrt3}$$

$$|\psi(0)\rangle=\sqrt{\frac23}|0,0,1\rangle+\frac1{\sqrt3}|0,1,0\rangle$$

**Evolución.** Los dos términos tienen la misma energía, así que ganan la misma fase $e^{-iEt/\hbar}$ con $E=\frac52\hbar\omega$:

$$|\psi(t)\rangle=e^{-5i\omega t/2}\left[\sqrt{\frac23}|0,0,1\rangle\right.\allowbreak\left.+\frac1{\sqrt3}|0,1,0\rangle\right]$$

Es una fase global: el estado es estacionario y ninguna medida cambia con el tiempo.
