---
title: Sistema de tres estados con una perturbación
topics: [formalismo, evolucion]
---

# pt

Considere um sistema quântico cujo espaço de Hilbert é gerado por uma **base ortonormal** de 3 estados, $|1\rangle$, $|2\rangle$ e $|3\rangle$. O hamiltoniano do sistema pode ser representado nessa base através da matriz quadrada

$$H_0=\begin{pmatrix}E_0&0&0\\0&E&0\\0&0&E\end{pmatrix}.$$

(a) Quando o sistema é preparado através de um certo protocolo experimental $P_1$, medidas da sua energia retornam o valor $E_0$ com probabilidade 1. Qual é o estado preparado por $P_1$?

(b) Quando prepara-se o sistema através de outro protocolo experimental $P_2$, as medidas de energia retornam $E$ também com probabilidade 1. Quais são todos os estados possíveis preparados pelo protocolo $P_2$?

(c) No instante $t=0$, é ligada uma perturbação externa de tal forma que o hamiltoniano do sistema se torna, na mesma base acima,

$$H=H_0+\begin{pmatrix}0&0&0\\0&0&W\\0&W&0\end{pmatrix}.$$

Quais são os auto-valores e auto-vetores da energia na presença da perturbação externa?

(d) Antes de $t=0$, o sistema havia sido preparado no estado $|2\rangle$. Qual é o estado do sistema após a ligação da perturbação externa, ou seja, para $t>0$?

# es

Considera un sistema cuántico cuyo espacio de Hilbert está generado por una **base ortonormal** de 3 estados, $|1\rangle$, $|2\rangle$ y $|3\rangle$. En esta base, el hamiltoniano del sistema se representa con la matriz cuadrada

$$H_0=\begin{pmatrix}E_0&0&0\\0&E&0\\0&0&E\end{pmatrix}.$$

(a) Cuando el sistema se prepara con cierto protocolo experimental $P_1$, las medidas de su energía dan el valor $E_0$ con probabilidad 1. ¿Cuál es el estado que prepara $P_1$?

(b) Cuando el sistema se prepara con otro protocolo experimental $P_2$, las medidas de energía dan $E$, también con probabilidad 1. ¿Cuáles son todos los estados posibles que prepara $P_2$?

(c) En el instante $t=0$ se enciende una perturbación externa, de modo que el hamiltoniano del sistema pasa a ser, en la misma base,

$$H=H_0+\begin{pmatrix}0&0&0\\0&0&W\\0&W&0\end{pmatrix}.$$

¿Cuáles son los autovalores y autovectores de la energía en presencia de la perturbación externa?

(d) Antes de $t=0$, el sistema se había preparado en el estado $|2\rangle$. ¿Cuál es el estado del sistema después de encender la perturbación externa, es decir, para $t>0$?

# pistas

(a) Si la medida da siempre el mismo valor, el estado es autovector de $H_0$ con ese autovalor.

(b) El autovalor $E$ está degenerado: cualquier combinación de sus autovectores también es autovector.

(c) $|1\rangle$ no se mezcla con los otros. Diagonaliza el bloque $2\times2$ de $|2\rangle$ y $|3\rangle$.

(d) Escribe $|2\rangle$ en la base de autovectores de $H$ y multiplica cada uno por $e^{-iE_nt/\hbar}$.

# resultados

(a) $|1\rangle$, salvo una fase global

(b) $\alpha|2\rangle+\beta|3\rangle$, con $|\alpha|^2+|\beta|^2=1$

(c) $E_0$ con $|1\rangle$

$E+W$ con $\dfrac{|2\rangle+|3\rangle}{\sqrt2}$

$E-W$ con $\dfrac{|2\rangle-|3\rangle}{\sqrt2}$

(d) $e^{-iEt/\hbar}\left[\cos\dfrac{Wt}\hbar\,|2\rangle-i\sin\dfrac{Wt}\hbar\,|3\rangle\right]$

# solución

(a) $H_0$ es diagonal, así que sus autovectores son los estados de la base. El valor $E_0$ (distinto de $E$) solo corresponde a $|1\rangle$. Para obtenerlo con probabilidad 1, el estado debe ser

$$|\psi_1\rangle=|1\rangle$$

salvo una fase global $e^{i\varphi}$, que no cambia ninguna medida.

(b) El autovalor $E$ corresponde a $|2\rangle$ y a $|3\rangle$. Para no obtener nunca $E_0$, el estado no puede tener componente en $|1\rangle$:

$$|\psi_2\rangle=\alpha|2\rangle+\beta|3\rangle$$

con $|\alpha|^2+|\beta|^2=1$. Todos estos estados cumplen $H_0|\psi_2\rangle=E|\psi_2\rangle$.

(c) **Matriz completa.**

$$H=\begin{pmatrix}E_0&0&0\\0&E&W\\0&W&E\end{pmatrix}$$

**Estado $|1\rangle$.** No está acoplado a los otros: sigue siendo autovector, con autovalor $E_0$.

**Bloque de $|2\rangle$ y $|3\rangle$.**

$$\begin{vmatrix}E-\epsilon&W\\W&E-\epsilon\end{vmatrix}=(E-\epsilon)^2-W^2=0$$

$$\epsilon_\pm=E\pm W$$

**Autovectores.** Con componentes $(a,b)$, la primera fila da $(E-\epsilon_\pm)a+Wb=0$, o sea $b=\pm a$. Normalizados:

$$|\pm\rangle=\frac{|2\rangle\pm|3\rangle}{\sqrt2}$$

(d) **Estado inicial.** Sumamos los dos autovectores:

$$|2\rangle=\frac{|+\rangle+|-\rangle}{\sqrt2}$$

**Evolución.** Cada autovector gana su fase:

$$|\psi(t)\rangle=\frac{e^{-iEt/\hbar}}{\sqrt2}\left[e^{-iWt/\hbar}|+\rangle+e^{iWt/\hbar}|-\rangle\right]$$

**De vuelta a la base original.** El coeficiente de $|2\rangle$ es $\tfrac12(e^{-iWt/\hbar}+e^{iWt/\hbar})$ y el de $|3\rangle$ es $\tfrac12(e^{-iWt/\hbar}-e^{iWt/\hbar})$:

$$|\psi(t)\rangle=e^{-iEt/\hbar}\left[\cos\frac{Wt}\hbar|2\rangle-i\sin\frac{Wt}\hbar|3\rangle\right]$$

El sistema oscila entre $|2\rangle$ y $|3\rangle$: la probabilidad de encontrarlo en $|3\rangle$ es $\sin^2(Wt/\hbar)$.
