---
title: Un hamiltoniano de tres estados
topics: [formalismo, evolucion]
---

# pt

Considere um sistema quântico cujo espaço de Hilbert é gerado por uma **base ortonormal** de 3 estados, $|1\rangle$, $|2\rangle$ e $|3\rangle$, que são todos auto-estados degenerados de um observável $D$ com auto-valores iguais a $\delta$. A atuação do hamiltoniano $H$ do sistema nos estados da base é

$$\begin{aligned}H|1\rangle&=\Omega|1\rangle+\Omega|3\rangle,\\H|2\rangle&=\Omega|2\rangle+\Delta|3\rangle,\\H|3\rangle&=\Omega|1\rangle+\Delta|2\rangle+\Omega|3\rangle,\end{aligned}$$

onde $\Omega$ e $\Delta$ são constantes reais com dimensão de energia.

(a) Escreva a matriz que representa $H$ na base descrita acima.

(b) O observável $D$ pode ser medido simultaneamente com a energia? Justifique sua resposta.

(c) Determine os auto-valores e auto-vetores do hamiltoniano.

(d) No instante $t=0$, o sistema está no estado

$$|\psi(t=0)\rangle=\frac{\Delta}{\sqrt{\Omega^2+\Delta^2}}|1\rangle-\frac{\Omega}{\sqrt{\Omega^2+\Delta^2}}|2\rangle.$$

Encontre o estado $|\psi(t)\rangle$ do sistema para $t>0$.

# es

Considera un sistema cuántico cuyo espacio de Hilbert está generado por una **base ortonormal** de 3 estados, $|1\rangle$, $|2\rangle$ y $|3\rangle$, todos autoestados degenerados de un observable $D$ con autovalores iguales a $\delta$. El hamiltoniano $H$ del sistema actúa así sobre los estados de la base:

$$\begin{aligned}H|1\rangle&=\Omega|1\rangle+\Omega|3\rangle,\\H|2\rangle&=\Omega|2\rangle+\Delta|3\rangle,\\H|3\rangle&=\Omega|1\rangle+\Delta|2\rangle+\Omega|3\rangle,\end{aligned}$$

donde $\Omega$ y $\Delta$ son constantes reales con dimensión de energía.

(a) Escribe la matriz que representa $H$ en esa base.

(b) ¿Se puede medir el observable $D$ simultáneamente con la energía? Justifica tu respuesta.

(c) Determina los autovalores y autovectores del hamiltoniano.

(d) En el instante $t=0$, el sistema está en el estado

$$|\psi(t=0)\rangle=\frac{\Delta}{\sqrt{\Omega^2+\Delta^2}}|1\rangle-\frac{\Omega}{\sqrt{\Omega^2+\Delta^2}}|2\rangle.$$

Halla el estado $|\psi(t)\rangle$ del sistema para $t>0$.

# pistas

(a) La columna $j$ contiene las componentes de $H|j\rangle$.

(b) ¿Qué matriz representa a $D$ en esta base?

(c) Resta $\Omega$ de la diagonal: $E=\Omega+\lambda$.

(d) Compara el estado inicial con los autovectores de (c).

# resultados

(a) $H=\begin{pmatrix}\Omega&0&\Omega\\0&\Omega&\Delta\\\Omega&\Delta&\Omega\end{pmatrix}$

(b) Sí. Tu respuesta debe decir que $D=\delta\,\mathbb 1$, así que $[D,H]=0$.

(c) Con $s=\sqrt{\Omega^2+\Delta^2}$, y salvo una fase en cada autovector:

- $E_0=\Omega$, con $|E_0\rangle=\dfrac{\Delta|1\rangle-\Omega|2\rangle}{s}$
- $E_\pm=\Omega\pm s$, con $|E_\pm\rangle=\dfrac{\Omega|1\rangle+\Delta|2\rangle\pm s|3\rangle}{\sqrt2\,s}$

(d) $|\psi(t)\rangle=e^{-i\Omega t/\hbar}\,|\psi(0)\rangle$

# solución

(a) Las componentes de $H|1\rangle$, $H|2\rangle$ y $H|3\rangle$ son las columnas:

$$H=\begin{pmatrix}\Omega&0&\Omega\\0&\Omega&\Delta\\\Omega&\Delta&\Omega\end{pmatrix}$$

(b) Los tres estados de la base tienen el mismo autovalor $\delta$, así que $D$ es un múltiplo de la identidad:

$$D=\delta\,\mathbb 1\;\Rightarrow\;[D,H]=\delta[\mathbb 1,H]=0$$

Dos observables que conmutan se pueden medir a la vez. Aquí medir $D$ siempre da $\delta$ y no altera el estado.

(c) **Autovalores.** Escribimos $E=\Omega+\lambda$ y $s=\sqrt{\Omega^2+\Delta^2}$:

$$\begin{vmatrix}-\lambda&0&\Omega\\0&-\lambda&\Delta\\\Omega&\Delta&-\lambda\end{vmatrix}=0$$

$$-\lambda(\lambda^2-\Delta^2)+\Omega^2\lambda=0$$

$$\lambda(\lambda^2-s^2)=0\;\Rightarrow\;\lambda=0,\ \pm s$$

**Autovectores.** Las filas dan tres ecuaciones para $(c_1,c_2,c_3)$:

$$\Omega c_3=\lambda c_1$$

$$\Delta c_3=\lambda c_2$$

$$\Omega c_1+\Delta c_2=\lambda c_3$$

- Para $\lambda=0$: $c_3=0$ y $\Omega c_1=-\Delta c_2$. Sirve $(\Delta,-\Omega,0)$, de norma $s$.
- Para $\lambda=\pm s$: con $c_3=\pm s$ quedan $c_1=\Omega$ y $c_2=\Delta$. La norma de $(\Omega,\Delta,\pm s)$ es $\sqrt{2s^2}=\sqrt2\,s$.

$$E_0=\Omega,\quad|E_0\rangle=\frac{\Delta|1\rangle-\Omega|2\rangle}{s}$$

$$E_\pm=\Omega\pm s$$

$$|E_\pm\rangle=\frac{\Omega|1\rangle+\Delta|2\rangle\pm s|3\rangle}{\sqrt2\,s}$$

(d) El estado inicial es justo $|E_0\rangle$, un estado estacionario de energía $\Omega$. Solo gana una fase:

$$|\psi(t)\rangle=e^{-i\Omega t/\hbar}\,\frac{\Delta|1\rangle-\Omega|2\rangle}{\sqrt{\Omega^2+\Delta^2}}$$

Las probabilidades de cualquier medida no cambian con el tiempo.
