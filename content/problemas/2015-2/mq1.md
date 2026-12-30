---
title: Par de espines
topics: [momento-angular, formalismo]
---

# pt

Seja um sistema composto por um par $\mathbf A$ e $\mathbf B$ de spins $1/2$ descrito pelo estado

$$\begin{aligned}|\psi\rangle={}&\alpha|\mathbf A_+\rangle\otimes|\mathbf B_-\rangle+\beta|\mathbf A_-\rangle\otimes|\mathbf B_+\rangle\\&+\gamma|\mathbf A_-\rangle\otimes|\mathbf B_-\rangle+\delta|\mathbf A_+\rangle\otimes|\mathbf B_+\rangle\end{aligned}$$

(com $\alpha,\beta,\gamma,\delta\in\mathbb C$) pertencente ao espaço de Hilbert $\mathcal H_{\mathbf A}\otimes\mathcal H_{\mathbf B}$, onde o estado $|\mathbf A_\pm\rangle$ satisfaz $\langle\mathbf A_\pm|\mathbf A_\pm\rangle=1$, $\langle\mathbf A_\pm|\mathbf A_\mp\rangle=0$ e

$$\hat S_z^{\mathbf A}|\mathbf A_\pm\rangle=\pm\frac\hbar2|\mathbf A_\pm\rangle,$$

$$\hat S_\mp^{\mathbf A}|\mathbf A_\pm\rangle=\hbar|\mathbf A_\mp\rangle,\qquad\hat S_\pm^{\mathbf A}|\mathbf A_\pm\rangle=0.$$

E analogamente para $|\mathbf B_\pm\rangle$. Lembrando que

$$\hat S_z\equiv\hat S_z^{\mathbf A}\otimes\hat I^{\mathbf B}+\hat I^{\mathbf A}\otimes\hat S_z^{\mathbf B}$$

assim como

$$\hat S_x\equiv\hat S_x^{\mathbf A}\otimes\hat I^{\mathbf B}+\hat I^{\mathbf A}\otimes\hat S_x^{\mathbf B},$$

$$\hat S_y\equiv\hat S_y^{\mathbf A}\otimes\hat I^{\mathbf B}+\hat I^{\mathbf A}\otimes\hat S_y^{\mathbf B}$$

com $I^{\mathbf A}$, $I^{\mathbf B}$ sendo operadores identidade atuando nos respectivos espaços de Hilbert, responda:

(a) Qual é a dimensão do espaço de Hilbert $\mathcal H_{\mathbf A}\otimes\mathcal H_{\mathbf B}$ do par de spins $\mathbf A$ e $\mathbf B$?

(b) Seja o estado $|\psi\rangle$ com $\alpha=\beta=\gamma=0$. Qual é o valor de $\delta\in\mathbb C$ mais geral que normaliza $|\psi\rangle$.

(c) Seja o estado $|\psi\rangle$ com $\alpha=-\beta=1/\sqrt2$ e $\gamma=\delta=0$. Qual é o valor esperado do operador $\hat S_z$ nesse estado?

(d) Seja o estado $|\psi\rangle$ com $\alpha=\beta=1/\sqrt2$ e $\gamma=\delta=0$. Determine se $|\psi\rangle$ é um auto-estado do operador de spin $\hat S^2\equiv\hat S_x^2+\hat S_y^2+\hat S_z^2$. Se for, qual é o auto-valor correspondente? (Sugestão: lembrar que $\hat S_\pm=\hat S_x\pm i\hat S_y$ e que $\big[\hat S_x,\hat S_y\big]=i\hbar\hat S_z$.)

# es

Un sistema formado por un par $\mathbf A$ y $\mathbf B$ de espines $1/2$ está descrito por el estado

$$\begin{aligned}|\psi\rangle={}&\alpha|\mathbf A_+\rangle\otimes|\mathbf B_-\rangle+\beta|\mathbf A_-\rangle\otimes|\mathbf B_+\rangle\\&+\gamma|\mathbf A_-\rangle\otimes|\mathbf B_-\rangle+\delta|\mathbf A_+\rangle\otimes|\mathbf B_+\rangle\end{aligned}$$

(con $\alpha,\beta,\gamma,\delta\in\mathbb C$) del espacio de Hilbert $\mathcal H_{\mathbf A}\otimes\mathcal H_{\mathbf B}$, donde el estado $|\mathbf A_\pm\rangle$ satisface $\langle\mathbf A_\pm|\mathbf A_\pm\rangle=1$, $\langle\mathbf A_\pm|\mathbf A_\mp\rangle=0$ y

$$\hat S_z^{\mathbf A}|\mathbf A_\pm\rangle=\pm\frac\hbar2|\mathbf A_\pm\rangle,$$

$$\hat S_\mp^{\mathbf A}|\mathbf A_\pm\rangle=\hbar|\mathbf A_\mp\rangle,\qquad\hat S_\pm^{\mathbf A}|\mathbf A_\pm\rangle=0.$$

Lo mismo vale para $|\mathbf B_\pm\rangle$. Recuerda que

$$\hat S_z\equiv\hat S_z^{\mathbf A}\otimes\hat I^{\mathbf B}+\hat I^{\mathbf A}\otimes\hat S_z^{\mathbf B}$$

y que

$$\hat S_x\equiv\hat S_x^{\mathbf A}\otimes\hat I^{\mathbf B}+\hat I^{\mathbf A}\otimes\hat S_x^{\mathbf B},$$

$$\hat S_y\equiv\hat S_y^{\mathbf A}\otimes\hat I^{\mathbf B}+\hat I^{\mathbf A}\otimes\hat S_y^{\mathbf B}$$

donde $I^{\mathbf A}$, $I^{\mathbf B}$ son los operadores identidad de los respectivos espacios de Hilbert. Responde:

(a) ¿Cuál es la dimensión del espacio de Hilbert $\mathcal H_{\mathbf A}\otimes\mathcal H_{\mathbf B}$ del par de espines $\mathbf A$ y $\mathbf B$?

(b) Sea el estado $|\psi\rangle$ con $\alpha=\beta=\gamma=0$. ¿Cuál es el valor más general de $\delta\in\mathbb C$ que normaliza $|\psi\rangle$?

(c) Sea el estado $|\psi\rangle$ con $\alpha=-\beta=1/\sqrt2$ y $\gamma=\delta=0$. ¿Cuál es el valor esperado del operador $\hat S_z$ en ese estado?

(d) Sea el estado $|\psi\rangle$ con $\alpha=\beta=1/\sqrt2$ y $\gamma=\delta=0$. Determina si $|\psi\rangle$ es un autoestado del operador de espín $\hat S^2\equiv\hat S_x^2+\hat S_y^2+\hat S_z^2$. Si lo es, ¿cuál es el autovalor correspondiente? (Sugerencia: recuerda que $\hat S_\pm=\hat S_x\pm i\hat S_y$ y que $\big[\hat S_x,\hat S_y\big]=i\hbar\hat S_z$.)

# pistas

(a) Cuenta los estados de la base: cada espín tiene dos.

(b) La norma solo fija el módulo de $\delta$.

(c) Aplica $\hat S_z$ a cada término. ¿Cuánto suman los dos espines cuando son opuestos?

(d) Expresa $\hat S_x^2+\hat S_y^2$ con $\hat S_-\hat S_+$ y $\hat S_z$. Después aplica $\hat S_+$ y $\hat S_-$ al estado.

# resultados

(a) 4

(b) $\delta=e^{i\varphi}$, con $\varphi$ real cualquiera

(c) $\langle\hat S_z\rangle=0$

(d) Sí, con autovalor $2\hbar^2$

# solución

En cada estado, el primer signo es el de $\mathbf A$ y el segundo el de $\mathbf B$: $|{+}{-}\rangle=|\mathbf A_+\rangle\otimes|\mathbf B_-\rangle$.

(a) La dimensión del producto tensorial es el producto de las dimensiones: $2\times2=4$. La base es $|{+}{+}\rangle$, $|{+}{-}\rangle$, $|{-}{+}\rangle$, $|{-}{-}\rangle$.

(b) El estado es $|\psi\rangle=\delta|{+}{+}\rangle$, y su norma es:

$$\langle\psi|\psi\rangle=|\delta|^2=1$$

El módulo de $\delta$ es 1 y su fase queda libre:

$$\delta=e^{i\varphi},\qquad\varphi\in\mathbb R$$

(c) En $|{+}{-}\rangle$ y en $|{-}{+}\rangle$ los dos espines se cancelan:

$$\hat S_z|{+}{-}\rangle=\bigg(\frac\hbar2-\frac\hbar2\bigg)|{+}{-}\rangle=0$$

$$\hat S_z|{-}{+}\rangle=\bigg(-\frac\hbar2+\frac\hbar2\bigg)|{-}{+}\rangle=0$$

Entonces $\hat S_z|\psi\rangle=0$ y:

$$\langle\hat S_z\rangle=0$$

(d) **El operador.** Con la sugerencia:

$$\hat S_-\hat S_+=(\hat S_x-i\hat S_y)(\hat S_x+i\hat S_y)$$

$$\hat S_-\hat S_+=\hat S_x^2+\hat S_y^2+i\big[\hat S_x,\hat S_y\big]$$

$$\hat S_-\hat S_+=\hat S_x^2+\hat S_y^2-\hbar\hat S_z$$

$$\hat S^2=\hat S_-\hat S_++\hbar\hat S_z+\hat S_z^2$$

**Los términos con $\hat S_z$.** Como en (c), $\hat S_z|\psi\rangle=0$.

**Subir.** $\hat S_+=\hat S_+^{\mathbf A}+\hat S_+^{\mathbf B}$ sube el espín que está abajo en cada término:

$$\hat S_+|\psi\rangle=\frac\hbar{\sqrt2}\big(|{+}{+}\rangle+|{+}{+}\rangle\big)=\sqrt2\,\hbar\,|{+}{+}\rangle$$

**Bajar.** $\hat S_-$ baja un espín cada vez:

$$\hat S_-|{+}{+}\rangle=\hbar\big(|{-}{+}\rangle+|{+}{-}\rangle\big)=\sqrt2\,\hbar\,|\psi\rangle$$

**Resultado.**

$$\hat S^2|\psi\rangle=\sqrt2\,\hbar\cdot\sqrt2\,\hbar\,|\psi\rangle=2\hbar^2|\psi\rangle$$

Es un autoestado con autovalor $2\hbar^2=s(s+1)\hbar^2$ para $s=1$: el estado del triplete con $m=0$.
