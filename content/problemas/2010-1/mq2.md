---
title: Matrices de Pauli y el operador exp(iασx)
topics: [momento-angular, formalismo]
---

# pt

As matrizes de Pauli, $\sigma_x$, $\sigma_y$ e $\sigma_z$, são extremamente importantes quando se considera uma partícula de spin 1/2.

(a) Utilize explicitamente a representação matricial dos operadores de Pauli e encontre seus autovalores e autovetores, bem como o comutador $[\sigma_y,\sigma_x]$.

(b) Considere um estado arbitrário para uma partícula de spin 1/2 dado por $|\psi\rangle=a|{-}\rangle+b|{+}\rangle$, com $|a|^2+|b|^2=1$, sendo $\{|{-}\rangle,|{+}\rangle\}$ autovetores de $\sigma_z$. Mostre como este estado é transformado sob a ação de cada um dos operadores $\sigma_x$, $\sigma_y$ e $\sigma_z$, independentemente.

(c) Mostre como o operador $\exp(i\alpha\sigma_x)$ atua sobre o estado $|\psi\rangle$.

(d) Quais imposições devem ser consideradas sobre $\alpha$ para que o operador do item (c) seja hermitiano? e para que seja unitário?

# es

Las matrices de Pauli, $\sigma_x$, $\sigma_y$ y $\sigma_z$, son muy importantes cuando se considera una partícula de espín 1/2.

(a) Usa explícitamente la representación matricial de los operadores de Pauli y halla sus autovalores y autovectores, así como el conmutador $[\sigma_y,\sigma_x]$.

(b) Considera un estado arbitrario de una partícula de espín 1/2 dado por $|\psi\rangle=a|{-}\rangle+b|{+}\rangle$, con $|a|^2+|b|^2=1$, donde $\{|{-}\rangle,|{+}\rangle\}$ son autovectores de $\sigma_z$. Muestra cómo se transforma este estado bajo la acción de cada uno de los operadores $\sigma_x$, $\sigma_y$ y $\sigma_z$, por separado.

(c) Muestra cómo actúa el operador $\exp(i\alpha\sigma_x)$ sobre el estado $|\psi\rangle$.

(d) ¿Qué condiciones debe cumplir $\alpha$ para que el operador de (c) sea hermítico? ¿Y para que sea unitario?

# pistas

(a) Las tres matrices tienen traza 0 y determinante $-1$.

(b) Aplica cada matriz a $|{+}\rangle=\begin{pmatrix}1\\0\end{pmatrix}$ y a $|{-}\rangle=\begin{pmatrix}0\\1\end{pmatrix}$.

(c) $\sigma_x^2=1$. Separa la serie de la exponencial en potencias pares e impares.

(d) Aquí $\alpha$ puede ser complejo. El adjunto es $\exp(-i\alpha^*\sigma_x)$.

# resultados

(a) Los autovalores son $\pm1$ para las tres. Con los signos en el mismo orden, los autovectores son:

- $\sigma_x$: $\dfrac1{\sqrt2}\begin{pmatrix}1\\\pm1\end{pmatrix}$
- $\sigma_y$: $\dfrac1{\sqrt2}\begin{pmatrix}1\\\pm i\end{pmatrix}$
- $\sigma_z$: $\begin{pmatrix}1\\0\end{pmatrix}$ y $\begin{pmatrix}0\\1\end{pmatrix}$

$[\sigma_y,\sigma_x]=-2i\sigma_z$

(b) Cada operador da:

- $\sigma_x|\psi\rangle=b|{-}\rangle+a|{+}\rangle$
- $\sigma_y|\psi\rangle=ib|{-}\rangle-ia|{+}\rangle$
- $\sigma_z|\psi\rangle=-a|{-}\rangle+b|{+}\rangle$

(c) $\begin{aligned}e^{i\alpha\sigma_x}|\psi\rangle={}&(a\cos\alpha+ib\sin\alpha)|{-}\rangle\\&+(b\cos\alpha+ia\sin\alpha)|{+}\rangle\end{aligned}$

(d) Hermítico: $\text{Re}\,\alpha=n\pi$, con $n$ entero

Unitario: $\alpha$ real

# solución

(a) **Matrices.** En la base $\{|{+}\rangle,|{-}\rangle\}$:

$$\sigma_x=\begin{pmatrix}0&1\\1&0\end{pmatrix},\qquad\sigma_y=\begin{pmatrix}0&-i\\i&0\end{pmatrix}$$

$$\sigma_z=\begin{pmatrix}1&0\\0&-1\end{pmatrix}$$

**Autovalores.** Las tres tienen traza 0 y determinante $-1$, así que en todas:

$$\lambda^2-1=0\;\Rightarrow\;\lambda=\pm1$$

**Autovectores.** Para $v=\begin{pmatrix}u\\w\end{pmatrix}$, la primera fila de $\sigma v=\pm v$ da:

- $\sigma_x$: $w=\pm u$
- $\sigma_y$: $-iw=\pm u$, es decir $w=\pm iu$

Normalizados:

$$\sigma_x:\ \frac1{\sqrt2}\begin{pmatrix}1\\\pm1\end{pmatrix},\qquad\sigma_y:\ \frac1{\sqrt2}\begin{pmatrix}1\\\pm i\end{pmatrix}$$

$\sigma_z$ ya es diagonal: sus autovectores son $|{+}\rangle$ y $|{-}\rangle$.

**Conmutador.**

$$\sigma_y\sigma_x=\begin{pmatrix}-i&0\\0&i\end{pmatrix}=-i\sigma_z$$

$$\sigma_x\sigma_y=\begin{pmatrix}i&0\\0&-i\end{pmatrix}=i\sigma_z$$

$$[\sigma_y,\sigma_x]=-2i\sigma_z$$

(b) **Acción sobre la base.** De las columnas de cada matriz:

- $\sigma_x|{+}\rangle=|{-}\rangle$ y $\sigma_x|{-}\rangle=|{+}\rangle$
- $\sigma_y|{+}\rangle=i|{-}\rangle$ y $\sigma_y|{-}\rangle=-i|{+}\rangle$
- $\sigma_z|{+}\rangle=|{+}\rangle$ y $\sigma_z|{-}\rangle=-|{-}\rangle$

**Sobre el estado.**

$$\sigma_x|\psi\rangle=b|{-}\rangle+a|{+}\rangle$$

$$\sigma_y|\psi\rangle=ib|{-}\rangle-ia|{+}\rangle$$

$$\sigma_z|\psi\rangle=-a|{-}\rangle+b|{+}\rangle$$

$\sigma_x$ intercambia las componentes, $\sigma_z$ cambia el signo de una y $\sigma_y$ hace las dos cosas, salvo una fase.

(c) **Serie de la exponencial.** Como $\sigma_x^2=1$, las potencias pares dan 1 y las impares $\sigma_x$:

$$e^{i\alpha\sigma_x}=\sum_n\frac{(i\alpha)^n}{n!}\sigma_x^n=\cos\alpha+i\sigma_x\sin\alpha$$

**Sobre el estado.** Con $\sigma_x|\psi\rangle$ de (b):

$$\begin{aligned}e^{i\alpha\sigma_x}|\psi\rangle={}&(a\cos\alpha+ib\sin\alpha)|{-}\rangle\\&+(b\cos\alpha+ia\sin\alpha)|{+}\rangle\end{aligned}$$

(d) **Adjunto.** $\sigma_x$ es hermítica. Con $U=e^{i\alpha\sigma_x}$ y $\alpha$ complejo:

$$U^\dagger=e^{-i\alpha^*\sigma_x}$$

**Hermítico.** $U=U^\dagger$ equivale a:

$$e^{i(\alpha+\alpha^*)\sigma_x}=1$$

Con $\alpha+\alpha^*=2\,\text{Re}\,\alpha$ y el resultado de (c), hace falta $\cos(2\,\text{Re}\,\alpha)=1$:

$$\text{Re}\,\alpha=n\pi,\qquad n=0,\pm1,\pm2,\ldots$$

La parte imaginaria es libre. Por ejemplo, con $\alpha=i\beta$ el operador es $e^{-\beta\sigma_x}$, que es hermítico. Si $\alpha$ es real, solo queda $\alpha=n\pi$ y el operador es $\pm1$.

**Unitario.** $U^\dagger U=1$ equivale a:

$$e^{i(\alpha-\alpha^*)\sigma_x}=e^{-2\,\text{Im}\,\alpha\,\sigma_x}=1$$

Sus autovalores son $e^{\mp2\,\text{Im}\,\alpha}$, y valen 1 solo si $\text{Im}\,\alpha=0$: $\alpha$ debe ser real.
