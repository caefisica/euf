---
title: Observables que no conmutan en un sistema de tres niveles
topics: [formalismo]
paper: true
---
# en
Let the Hamiltonian $\hat H$ and two observables $\hat A$ and $\hat B$ of a three level system have the following matrix representations for a chosen orthonormal basis

$$\hat H=\hbar\omega\begin{pmatrix}1&0&0\\0&-1&0\\0&0&-2\end{pmatrix},$$

$$\hat A=\alpha\begin{pmatrix}0&1&0\\1&0&0\\0&0&-1\end{pmatrix},\quad\hat B=\hbar\omega\begin{pmatrix}0&0&0\\0&0&1\\0&1&0\end{pmatrix},$$

where $\omega$ and $\alpha$ are real non-null physical constants.

Read the three given statements and select the correct option below.

I. It is not possible to find a basis spanned by eigenvectors common to all the observables $\hat H$, $\hat A$ and $\hat B$.

II. Since $[\hat H,\hat A]\neq0$, the order of measurements of the observables $\hat H$ and $\hat A$ will influence the outcomes when performed in **any arbitrary** state.

III. The expectation value $\langle\hat B\rangle$ is always zero for any eigenstate of $\hat H$.

- [x] Only statements I and III are correct.
- [ ] Only statement I is correct.
- [ ] Only statement II is correct.
- [ ] Only statement III is correct.
- [ ] Only statements I and II are correct.

# es
El hamiltoniano $\hat H$ y dos observables $\hat A$ y $\hat B$ de un sistema de tres niveles tienen estas matrices en cierta base ortonormal:

$$\hat H=\hbar\omega\begin{pmatrix}1&0&0\\0&-1&0\\0&0&-2\end{pmatrix},$$

$$\hat A=\alpha\begin{pmatrix}0&1&0\\1&0&0\\0&0&-1\end{pmatrix},\quad\hat B=\hbar\omega\begin{pmatrix}0&0&0\\0&0&1\\0&1&0\end{pmatrix},$$

donde $\omega$ y $\alpha$ son constantes físicas reales distintas de cero.

Lee las tres afirmaciones y elige la opción correcta.

I. No es posible hallar una base de autovectores comunes a los tres observables $\hat H$, $\hat A$ y $\hat B$.

II. Como $[\hat H,\hat A]\neq0$, el orden en que se miden $\hat H$ y $\hat A$ influye en los resultados para **cualquier** estado.

III. El valor esperado $\langle\hat B\rangle$ es siempre cero para cualquier autoestado de $\hat H$.

- [x] Solo las afirmaciones I y III son correctas.
- [ ] Solo la afirmación I es correcta.
- [ ] Solo la afirmación II es correcta.
- [ ] Solo la afirmación III es correcta.
- [ ] Solo las afirmaciones I y II son correctas.

# pistas
1. Una base común existe solo si los operadores conmutan entre sí.
2. Para la II, busca un estado que sea autovector de $\hat H$ y de $\hat A$ a la vez.
3. $\hat H$ no tiene autovalores repetidos. ¿Cuáles son sus autoestados?

# errores
1. La I es correcta, pero la III también: los elementos de la diagonal de $\hat B$ son todos cero.
2. El tercer vector de la base es autovector de $\hat H$ y de $\hat A$. Para ese estado, el orden no importa.
3. La III es correcta, pero la I también: $\hat H$ y $\hat A$ no conmutan, así que no hay base común.
4. La I es correcta, pero la II no: falla para el tercer vector de la base.

# solución
Llamamos $|1\rangle$, $|2\rangle$ y $|3\rangle$ a los vectores de la base. $\hat H$ es diagonal y sus tres autovalores son distintos, así que sus autoestados son esos tres vectores.

**Afirmación I.** Una base común a los tres exige que todos conmuten. Pero

$$\hat H\hat A|1\rangle=-\hbar\omega\alpha|2\rangle,\quad\hat A\hat H|1\rangle=+\hbar\omega\alpha|2\rangle$$

$\hat H$ y $\hat A$ no conmutan. La afirmación es **correcta**.

**Afirmación II.** Que el conmutador no sea cero no impide que haya algún autovector común. El vector $|3\rangle$ lo es:

$$\hat H|3\rangle=-2\hbar\omega|3\rangle,\quad\hat A|3\rangle=-\alpha|3\rangle$$

En ese estado, las medidas dan $-2\hbar\omega$ y $-\alpha$ en cualquier orden. La afirmación dice "cualquier estado", así que es **falsa**.

**Afirmación III.** Para los autoestados de $\hat H$, $\langle\hat B\rangle$ es un elemento de la diagonal de $\hat B$:

$$\langle1|\hat B|1\rangle=\langle2|\hat B|2\rangle=\langle3|\hat B|3\rangle=0$$

La afirmación es **correcta**.

**Comprobación.** $\hat A$ mezcla solo $|1\rangle$ con $|2\rangle$, y $\hat B$ mezcla solo $|2\rangle$ con $|3\rangle$. Por eso $|3\rangle$ es común a $\hat H$ y $\hat A$, y $|1\rangle$ es común a $\hat H$ y $\hat B$, pero ninguno lo es a los tres.
