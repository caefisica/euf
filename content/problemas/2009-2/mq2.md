---
title: Dos espines que interactúan durante un tiempo
topics: [momento-angular, evolucion]
---

# pt

Duas partículas com spin 1/2 se aproximam e interagem segundo o hamiltoniano

$$H=\frac{4a(t)}\hbar\,\vec S_1\cdot\vec S_2,$$

sendo $a(t)=a_0$, constante, para $0<t<\tau$ e $a(t)=0$ para $t<0$ e $t>\tau$. Em $t=-\infty$ o estado do sistema é $|{+},{-}\rangle$, sendo $|{\pm}\rangle$ autovetores do operador $S_{i,z}$ com autovalores $\pm\hbar/2$.

(a) Escreva a matriz $H$ na base dos autovetores de $S_{1,z}$ e $S_{2,z}$.

(b) Determine os autovalores e autovetores de $H$.

(c) Qual é o estado $|\Psi(t)\rangle$ do sistema para $0<t<\tau$?

(d) Qual é o estado $|\Psi(t)\rangle$ do sistema para $t>\tau$ qualquer?

(e) Qual a probabilidade de uma medida de $S_{1,z}$ fornecer o valor $\hbar/2$ para $t>\tau$?

(f) Após $\Delta t$ segundos dessa medida, qual a probabilidade de uma medida de $S_{2,z}$ dar o valor $-\hbar/2$?

# es

Dos partículas de espín 1/2 se acercan e interactúan según el hamiltoniano

$$H=\frac{4a(t)}\hbar\,\vec S_1\cdot\vec S_2,$$

con $a(t)=a_0$, constante, para $0<t<\tau$ y $a(t)=0$ para $t<0$ y $t>\tau$. En $t=-\infty$ el estado del sistema es $|{+},{-}\rangle$, donde $|{\pm}\rangle$ son autovectores del operador $S_{i,z}$ con autovalores $\pm\hbar/2$.

(a) Escribe la matriz $H$ en la base de los autovectores de $S_{1,z}$ y $S_{2,z}$.

(b) Determina los autovalores y autovectores de $H$.

(c) ¿Cuál es el estado $|\Psi(t)\rangle$ del sistema para $0<t<\tau$?

(d) ¿Cuál es el estado $|\Psi(t)\rangle$ del sistema para cualquier $t>\tau$?

(e) ¿Cuál es la probabilidad de que una medida de $S_{1,z}$ dé el valor $\hbar/2$ para $t>\tau$?

(f) $\Delta t$ segundos después de esa medida, ¿cuál es la probabilidad de que una medida de $S_{2,z}$ dé el valor $-\hbar/2$?

# pistas

(a) $\vec S_1\cdot\vec S_2=S_{1z}S_{2z}+\frac12(S_1^+S_2^-+S_1^-S_2^+)$.

(b) Solo hay que diagonalizar el bloque de $|{+},{-}\rangle$ y $|{-},{+}\rangle$. Prueba la suma y la resta.

(c) Escribe $|{+},{-}\rangle$ con los autovectores de $H$. Cada uno evoluciona con su fase.

(d) Sin hamiltoniano, el estado no cambia.

(e) Es el módulo al cuadrado de la amplitud de $|{+},{-}\rangle$.

(f) ¿En qué estado queda el sistema después de medir $S_{1,z}=\hbar/2$?

# resultados

(a) En el orden $|{+},{+}\rangle$, $|{+},{-}\rangle$, $|{-},{+}\rangle$, $|{-},{-}\rangle$:

$$H=\hbar a(t)\begin{pmatrix}1&0&0&0\\0&-1&2&0\\0&2&-1&0\\0&0&0&1\end{pmatrix}$$

(b) Mientras $a(t)=a_0$:

- $\hbar a_0$, triple: $|{+},{+}\rangle$, $|{-},{-}\rangle$ y $\dfrac{|{+},{-}\rangle+|{-},{+}\rangle}{\sqrt2}$
- $-3\hbar a_0$: $\dfrac{|{+},{-}\rangle-|{-},{+}\rangle}{\sqrt2}$

(c) Salvo una fase global $e^{ia_0t}$:

$$\begin{aligned}|\Psi(t)\rangle={}&\cos(2a_0t)\,|{+},{-}\rangle\\&-i\sin(2a_0t)\,|{-},{+}\rangle\end{aligned}$$

(d) El de $t=\tau$, constante:

$$\begin{aligned}|\Psi\rangle={}&\cos(2a_0\tau)\,|{+},{-}\rangle\\&-i\sin(2a_0\tau)\,|{-},{+}\rangle\end{aligned}$$

(e) $\cos^2(2a_0\tau)$

(f) $1$, para cualquier $\Delta t$

# solución

(a) **Producto escalar con operadores escalera.**

$$\vec S_1\cdot\vec S_2=S_{1z}S_{2z}+\frac12\big(S_1^+S_2^-+S_1^-S_2^+\big)$$

**Acción sobre la base.** $S^\pm$ sube o baja un espín con factor $\hbar$:

- $\vec S_1\cdot\vec S_2\,|{+},{+}\rangle=\frac{\hbar^2}4|{+},{+}\rangle$, y lo mismo para $|{-},{-}\rangle$
- $\vec S_1\cdot\vec S_2\,|{+},{-}\rangle=-\frac{\hbar^2}4|{+},{-}\rangle\allowbreak+\frac{\hbar^2}2|{-},{+}\rangle$
- $\vec S_1\cdot\vec S_2\,|{-},{+}\rangle=-\frac{\hbar^2}4|{-},{+}\rangle\allowbreak+\frac{\hbar^2}2|{+},{-}\rangle$

**Matriz.** Se multiplica por $4a(t)/\hbar$, en el orden $|{+},{+}\rangle$, $|{+},{-}\rangle$, $|{-},{+}\rangle$, $|{-},{-}\rangle$:

$$H=\hbar a(t)\begin{pmatrix}1&0&0&0\\0&-1&2&0\\0&2&-1&0\\0&0&0&1\end{pmatrix}$$

(b) **Estados ya diagonales.** $|{+},{+}\rangle$ y $|{-},{-}\rangle$ tienen energía $\hbar a_0$.

**Bloque central.**

$$(-1-\lambda)^2-4=0\;\Rightarrow\;\lambda=1\ \text{ y }\ \lambda=-3$$

$$|T\rangle=\frac{|{+},{-}\rangle+|{-},{+}\rangle}{\sqrt2},\qquad E_T=\hbar a_0$$

$$|S\rangle=\frac{|{+},{-}\rangle-|{-},{+}\rangle}{\sqrt2},\qquad E_S=-3\hbar a_0$$

Son el triplete y el singlete. Fuera de $0<t<\tau$, $H=0$ y todas las energías son cero.

(c) **Estado inicial.** Para $t<0$ no hay hamiltoniano, así que en $t=0$ el estado sigue siendo:

$$|{+},{-}\rangle=\frac{|T\rangle+|S\rangle}{\sqrt2}$$

**Evolución.** Cada autoestado gana la fase $e^{-iEt/\hbar}$:

$$|\Psi(t)\rangle=\frac{e^{-ia_0t}|T\rangle+e^{3ia_0t}|S\rangle}{\sqrt2}$$

**En la base original.** Se saca el factor $e^{ia_0t}$, que deja las fases $e^{\mp2ia_0t}$:

$$\begin{aligned}|\Psi(t)\rangle=e^{ia_0t}\big[&\cos(2a_0t)\,|{+},{-}\rangle\\&-i\sin(2a_0t)\,|{-},{+}\rangle\big]\end{aligned}$$

(d) **Después de la interacción.** $H=0$ y el estado queda como estaba en $t=\tau$:

$$\begin{aligned}|\Psi(t)\rangle=e^{ia_0\tau}\big[&\cos(2a_0\tau)\,|{+},{-}\rangle\\&-i\sin(2a_0\tau)\,|{-},{+}\rangle\big]\end{aligned}$$

(e) **Probabilidad.** Solo $|{+},{-}\rangle$ tiene $S_{1,z}=\hbar/2$:

$$P=\cos^2(2a_0\tau)$$

(f) **Después de la medida.** El estado colapsa a $|{+},{-}\rangle$, donde $S_{2,z}=-\hbar/2$. Como $H=0$, no cambia durante $\Delta t$:

$$P=1$$

$S_{1z}+S_{2z}$ se conserva y vale cero: conocer un espín fija el otro.
