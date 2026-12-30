---
title: Un sistema de tres estados con perturbación
topics: [formalismo, perturbaciones]
---

# pt

Um sistema físico hipotético pode ter seus estados quânticos descritos em uma base ortonormal $\{|1\rangle,|2\rangle,|3\rangle\}$. O Hamiltoniano do sistema isolado é dado por:

$$\hat H_0=E_1|1\rangle\langle1|+E_2|2\rangle\langle2|\allowbreak+E_1|3\rangle\langle3|,$$

sendo $E_1$ e $E_2$ grandezas reais com dimensões de energia. Na presença de uma perturbação externa, o Hamiltoniano torna-se

$$\hat H=\hat H_0+W|1\rangle\langle3|+W|3\rangle\langle1|,$$

sendo que $W$ também é uma grandeza real com dimensão de energia.

(a) Escreva $\hat H$ em forma matricial na base $\{|1\rangle,|2\rangle,|3\rangle\}$.

(b) Encontre os autovalores $(\varepsilon_1,\varepsilon_2,\varepsilon_3)$ e os correspondentes autovetores $(|\psi_1\rangle,|\psi_2\rangle,|\psi_3\rangle)$ de $\hat H$.

(c) Escreva o Hamiltoniano não perturbado $\hat H_0$ na base $\{|\psi_1\rangle,|\psi_2\rangle,|\psi_3\rangle\}$.

(d) Como se pode observar, há degenerescência nos autovalores de energia na ausência da perturbação externa. Para quais valores não nulos de $W$ também existe degenerescência na presença da perturbação externa?

# es

Los estados cuánticos de un sistema físico hipotético se pueden describir en una base ortonormal $\{|1\rangle,|2\rangle,|3\rangle\}$. El hamiltoniano del sistema aislado es

$$\hat H_0=E_1|1\rangle\langle1|+E_2|2\rangle\langle2|\allowbreak+E_1|3\rangle\langle3|,$$

donde $E_1$ y $E_2$ son cantidades reales con dimensiones de energía. En presencia de una perturbación externa, el hamiltoniano pasa a ser

$$\hat H=\hat H_0+W|1\rangle\langle3|+W|3\rangle\langle1|,$$

donde $W$ también es una cantidad real con dimensión de energía.

(a) Escribe $\hat H$ en forma matricial en la base $\{|1\rangle,|2\rangle,|3\rangle\}$.

(b) Halla los autovalores $(\varepsilon_1,\varepsilon_2,\varepsilon_3)$ y los autovectores correspondientes $(|\psi_1\rangle,|\psi_2\rangle,|\psi_3\rangle)$ de $\hat H$.

(c) Escribe el hamiltoniano sin perturbar $\hat H_0$ en la base $\{|\psi_1\rangle,|\psi_2\rangle,|\psi_3\rangle\}$.

(d) Sin la perturbación externa hay degeneración en los autovalores de la energía. ¿Para qué valores no nulos de $W$ también hay degeneración con la perturbación externa?

# pistas

(a) El elemento de la fila $i$ y la columna $j$ es $\langle i|\hat H|j\rangle$.

(b) $|2\rangle$ no se mezcla con los otros dos. Queda una matriz de $2\times2$ entre $|1\rangle$ y $|3\rangle$.

(c) ¿Cómo actúa $\hat H_0$ sobre una combinación de $|1\rangle$ y $|3\rangle$?

(d) Iguala los autovalores de dos en dos.

# resultados

(a) $\hat H=\begin{pmatrix}E_1&0&W\\0&E_2&0\\W&0&E_1\end{pmatrix}$

(b) El orden y los signos de los autovectores son libres.

- $\varepsilon_1=E_1+W$, con $|\psi_1\rangle=\dfrac{|1\rangle+|3\rangle}{\sqrt2}$
- $\varepsilon_2=E_2$, con $|\psi_2\rangle=|2\rangle$
- $\varepsilon_3=E_1-W$, con $|\psi_3\rangle=\dfrac{|1\rangle-|3\rangle}{\sqrt2}$

(c) $\hat H_0=\begin{pmatrix}E_1&0&0\\0&E_2&0\\0&0&E_1\end{pmatrix}$, igual que en la base original.

(d) $W=\pm(E_2-E_1)$, con $E_1\ne E_2$.

# solución

(a) $\hat H_0$ aporta la diagonal. La perturbación aporta $\langle1|\hat H|3\rangle=\langle3|\hat H|1\rangle=W$:

$$\hat H=\begin{pmatrix}E_1&0&W\\0&E_2&0\\W&0&E_1\end{pmatrix}$$

(b) **Estado 2.** La segunda fila y la segunda columna solo tienen el elemento diagonal, así que $|2\rangle$ es autovector con autovalor $E_2$.

**Estados 1 y 3.** Queda el bloque

$$\begin{pmatrix}E_1&W\\W&E_1\end{pmatrix}$$

$$(E_1-\varepsilon)^2-W^2=0\;\Rightarrow\;\varepsilon=E_1\pm W$$

Para $\varepsilon=E_1+W$, la primera fila da $-Wc_1+Wc_3=0$, o sea $c_1=c_3$. Para $\varepsilon=E_1-W$ da $c_1=-c_3$. Normalizamos:

$$\varepsilon_1=E_1+W,\quad|\psi_1\rangle=\frac{|1\rangle+|3\rangle}{\sqrt2}$$

$$\varepsilon_2=E_2,\quad|\psi_2\rangle=|2\rangle$$

$$\varepsilon_3=E_1-W,\quad|\psi_3\rangle=\frac{|1\rangle-|3\rangle}{\sqrt2}$$

(c) $|1\rangle$ y $|3\rangle$ tienen la misma energía $E_1$ en $\hat H_0$, así que cualquier combinación de los dos también es autovector:

$$\hat H_0|\psi_1\rangle=\frac{E_1|1\rangle+E_1|3\rangle}{\sqrt2}=E_1|\psi_1\rangle$$

$$\hat H_0|\psi_3\rangle=\frac{E_1|1\rangle-E_1|3\rangle}{\sqrt2}=E_1|\psi_3\rangle$$

Además, $\hat H_0|\psi_2\rangle=E_2|\psi_2\rangle$. En la nueva base sigue siendo diagonal:

$$\hat H_0=\begin{pmatrix}E_1&0&0\\0&E_2&0\\0&0&E_1\end{pmatrix}$$

(d) Comparamos los autovalores:

- $\varepsilon_1=\varepsilon_3$ exige $W=0$, que está excluido.
- $\varepsilon_1=\varepsilon_2$ exige $W=E_2-E_1$.
- $\varepsilon_3=\varepsilon_2$ exige $W=E_1-E_2$.

$$W=\pm(E_2-E_1)$$

Si $E_1=E_2$, los dos valores son nulos y la perturbación siempre rompe la degeneración.
