---
title: Hermiticidad, traza y acción de un operador formado con dos estados
topics: [formalismo]
paper: true
---
# pt
Considere um sistema quântico cujo espaço de Hilbert é bidimensional e que os vetores denotados como $\ket1$ e $\ket2$ constituem uma base ortonormal para esse espaço. Um dado operador $\hat O$ associado a esse sistema é definido como $\hat O=\ket\Psi\bra\Phi$, onde os estados (não-normalizados) $\ket\Psi$ e $\ket\Phi$ são dados por $\ket\Psi=\ket1+i\ket2$ e $\ket\Phi=2\ket1-i\ket2$, sendo $i=\sqrt{-1}$. Analise as três afirmações abaixo sobre esse sistema e escolha a alternativa correta.

I. O operador $\hat O$ é hermitiano.
II. O traço do operador $\hat O$ é $\mathrm{Tr}\,\hat O=1$.
III. A ação do operador $\hat O$ sobre o estado $\ket\chi=\ket1-2i\ket2$ é $\hat O\ket\chi=4\ket\Psi$.

- [x] Apenas as afirmações II e III estão corretas.
- [ ] Apenas a afirmação II está correta.
- [ ] Apenas a afirmação III está correta.
- [ ] Apenas as afirmações I e II estão corretas.
- [ ] As afirmações I, II e III estão corretas.

# es
Considera un sistema cuántico cuyo espacio de Hilbert es bidimensional. Los vectores $\ket1$ y $\ket2$ forman una base ortonormal de ese espacio. Un operador $\hat O$ de ese sistema se define como $\hat O=\ket\Psi\bra\Phi$, donde los estados (no normalizados) $\ket\Psi$ y $\ket\Phi$ son $\ket\Psi=\ket1+i\ket2$ y $\ket\Phi=2\ket1-i\ket2$, con $i=\sqrt{-1}$. Analiza las tres afirmaciones siguientes sobre ese sistema y elige la alternativa correcta.

I. El operador $\hat O$ es hermítico.
II. La traza del operador $\hat O$ es $\mathrm{Tr}\,\hat O=1$.
III. La acción del operador $\hat O$ sobre el estado $\ket\chi=\ket1-2i\ket2$ es $\hat O\ket\chi=4\ket\Psi$.

- [x] Solo las afirmaciones II y III son correctas.
- [ ] Solo la afirmación II es correcta.
- [ ] Solo la afirmación III es correcta.
- [ ] Solo las afirmaciones I y II son correctas.
- [ ] Las afirmaciones I, II y III son correctas.

# pistas
1. Escribe $\bra\Phi$ a partir de $\ket\Phi$. ¿Qué les pasa a los coeficientes complejos?
2. Escribe la matriz de $\hat O$ en la base $\{\ket1,\ket2\}$. En ella se leen la traza y la hermiticidad.
3. Para la acción sobre $\ket\chi$, calcula antes el número $\langle\Phi|\chi\rangle$.

# errores

1. Falta la III. $\langle\Phi|\chi\rangle=2+i(-2i)=4$, así que $\hat O\ket\chi=4\ket\Psi$. Sin conjugar $\ket\Phi$ saldría 0.
2. Falta la II. La traza es $2-1=1$. Sin conjugar los coeficientes de $\ket\Phi$ saldría 3.
3. La I es falsa: fuera de la diagonal están $i$ y $2i$, y uno debería ser el conjugado del otro. Además, falta la III.
4. La I es falsa. Fuera de la diagonal están $i$ y $2i$, y para que $\hat O$ fuera hermítico uno debería ser el conjugado del otro.

# solución
Al pasar de ket a bra se conjugan los coeficientes:

$$\bra\Phi=2\bra1+i\bra2$$

El elemento $O_{jk}$ es la componente $j$ de $\ket\Psi$ por la componente $k$ de $\bra\Phi$:

$$O_{11}=1\cdot2,\qquad O_{12}=1\cdot i$$

$$O_{21}=i\cdot2,\qquad O_{22}=i\cdot i=-1$$

En forma de matriz,

$$\hat O=\begin{pmatrix}2&i\\2i&-1\end{pmatrix}$$

**I es falsa.** Un operador hermítico cumple $O_{12}=O_{21}^*$. Aquí $O_{12}=i$ y $O_{21}^*=-2i$.

**II es verdadera.** La suma de la diagonal es $2-1=1$.

**III es verdadera.** Primero el producto escalar:

$$\langle\Phi|\chi\rangle=2\cdot1+i\cdot(-2i)=2+2=4$$

y por eso $\hat O\ket\chi=\ket\Psi\langle\Phi|\chi\rangle=4\ket\Psi$.

Solo II y III son correctas.

**Comprobación.** La traza también es $\langle\Phi|\Psi\rangle=2\cdot1+i\cdot i=1$. Y la matriz por el vector $(1,-2i)$ da $(4,\,4i)$, que es $4\ket\Psi$.

**Error común.** Olvidar conjugar los coeficientes de $\ket\Phi$. La traza saldría 3 y el producto $\langle\Phi|\chi\rangle$ saldría 0.
