---
title: Traza y acción de un producto externo de dos estados
topics: [formalismo]
paper: true
---
# pt
Considere um sistema quântico cujo espaço de Hilbert é bidimensional e que os vetores denotados como $\ket1$ e $\ket2$ constituem uma base ortonormal para esse espaço. Um dado operador $\hat O$ associado a esse sistema é definido como $\hat O=\ket\Psi\bra\Phi$, onde os estados (não-normalizados) $\ket\Psi$ e $\ket\Phi$ são dados por $\ket\Psi=2\ket1+i\ket2$ e $\ket\Phi=\ket1+i\ket2$, sendo $i=\sqrt{-1}$. Analise as três afirmações abaixo sobre esse sistema e escolha a alternativa correta.

I. O operador $\hat O$ é hermitiano.
II. O traço do operador $\hat O$ é $\mathrm{Tr}\,\hat O=2$.
III. A ação do operador $\hat O$ sobre o estado $\ket\chi=\ket1-2i\ket2$ é $\hat O\ket\chi=-\ket\Psi$.

- [x] Apenas a afirmação III está correta.
- [ ] Apenas a afirmação I está correta.
- [ ] Apenas a afirmação II está correta.
- [ ] Apenas as afirmações I e III estão corretas.
- [ ] Apenas as afirmações II e III estão corretas.

# es
Considera un sistema cuántico cuyo espacio de Hilbert es bidimensional. Los vectores $\ket1$ y $\ket2$ forman una base ortonormal de ese espacio. Un operador $\hat O$ de ese sistema se define como $\hat O=\ket\Psi\bra\Phi$, donde los estados (no normalizados) $\ket\Psi$ y $\ket\Phi$ son $\ket\Psi=2\ket1+i\ket2$ y $\ket\Phi=\ket1+i\ket2$, con $i=\sqrt{-1}$. Analiza las tres afirmaciones siguientes sobre ese sistema y elige la alternativa correcta.

I. El operador $\hat O$ es hermítico.
II. La traza del operador $\hat O$ es $\mathrm{Tr}\,\hat O=2$.
III. La acción del operador $\hat O$ sobre el estado $\ket\chi=\ket1-2i\ket2$ es $\hat O\ket\chi=-\ket\Psi$.

- [x] Solo la afirmación III es correcta.
- [ ] Solo la afirmación I es correcta.
- [ ] Solo la afirmación II es correcta.
- [ ] Solo las afirmaciones I y III son correctas.
- [ ] Solo las afirmaciones II y III son correctas.

# pistas
1. Escribe $\bra\Phi$ a partir de $\ket\Phi$. ¿Qué les pasa a los coeficientes complejos?
2. Escribe la matriz de $\hat O$ en la base $\{\ket1,\ket2\}$. En ella se leen la traza y la hermiticidad.
3. Para la acción sobre $\ket\chi$, calcula antes el número $\langle\Phi|\chi\rangle$.

# errores

1. La I es falsa: fuera de la diagonal están $-2i$ e $i$, y uno debería ser el conjugado del otro. Además, falta la III.
2. La II es falsa: la traza es $2+1=3$. Además, falta la III.
3. La I es falsa. Fuera de la diagonal están $-2i$ e $i$, y para que $\hat O$ fuera hermítico uno debería ser el conjugado del otro.
4. La II es falsa. La traza es $2+1=3$: al 2 de la primera fila se le suma $i\cdot(-i)=1$.

# solución
Al pasar de ket a bra se conjugan los coeficientes:

$$\bra\Phi=\bra1-i\bra2$$

El elemento $O_{jk}$ es la componente $j$ de $\ket\Psi$ por la componente $k$ de $\bra\Phi$:

$$O_{11}=2\cdot1,\qquad O_{12}=2\cdot(-i)$$

$$O_{21}=i\cdot1,\qquad O_{22}=i\cdot(-i)=1$$

En forma de matriz,

$$\hat O=\begin{pmatrix}2&-2i\\i&1\end{pmatrix}$$

**I es falsa.** Un operador hermítico cumple $O_{12}=O_{21}^*$. Aquí $O_{12}=-2i$ y $O_{21}^*=-i$.

**II es falsa.** La suma de la diagonal es $2+1=3$, no $2$.

**III es verdadera.** Primero el producto escalar:

$$\langle\Phi|\chi\rangle=1\cdot1+(-i)(-2i)=1-2=-1$$

y por eso $\hat O\ket\chi=\ket\Psi\langle\Phi|\chi\rangle=-\ket\Psi$.

Solo III es correcta.

**Comprobación.** La traza también es $\langle\Phi|\Psi\rangle=1\cdot2+(-i)\cdot i=3$. Y la matriz por el vector $(1,-2i)$ da $(-2,\,-i)$, que es $-\ket\Psi$.

**Error común.** Olvidar conjugar los coeficientes de $\ket\Phi$. La traza saldría 1 y el producto $\langle\Phi|\chi\rangle$ saldría 3.
