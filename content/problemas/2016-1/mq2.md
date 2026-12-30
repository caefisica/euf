---
title: Espín 1/2 en un campo magnético uniforme
topics: [momento-angular, evolucion]
---

# pt

Considere uma partícula de spin 1/2 sob a ação de um campo magnético uniforme $\vec B=B\hat z$. O Hamiltoniano para este problema é dado por

$$\hat H=-\gamma B\hat S_z,$$

onde $\gamma$ é uma constante. Sejam os estados $|+\rangle$ e $|-\rangle$ tais que $\hat S_z|\pm\rangle=\pm(\hbar/2)|\pm\rangle$.

(a) Quais são os auto-valores do Hamiltoniano?

(b) No instante $t=0$ a partícula se encontra no estado $|\psi(0)\rangle=[|+\rangle-|-\rangle]/\sqrt2$. Calcule o estado da partícula em um instante $t>0$ qualquer.

(c) Calcule a média dos operadores $\hat S_x$, $\hat S_y$ e $\hat S_z$ para qualquer instante $t\ge0$. Lembre-se de que $\hat S_x|\pm\rangle=(\hbar/2)|\mp\rangle$ e $\hat S_y|\pm\rangle=\pm i(\hbar/2)|\mp\rangle$.

(d) Qual é o menor valor de $t>0$ para o qual o estado volta a ser igual ao estado inicial?

# es

Considera una partícula de espín 1/2 en un campo magnético uniforme $\vec B=B\hat z$. El hamiltoniano de este problema es

$$\hat H=-\gamma B\hat S_z,$$

donde $\gamma$ es una constante. Los estados $|+\rangle$ y $|-\rangle$ cumplen $\hat S_z|\pm\rangle=\pm(\hbar/2)|\pm\rangle$.

(a) ¿Cuáles son los autovalores del hamiltoniano?

(b) En el instante $t=0$ la partícula está en el estado $|\psi(0)\rangle=[|+\rangle-|-\rangle]/\sqrt2$. Calcula el estado de la partícula en un instante cualquiera $t>0$.

(c) Calcula el valor medio de los operadores $\hat S_x$, $\hat S_y$ y $\hat S_z$ en cualquier instante $t\ge0$. Recuerda que $\hat S_x|\pm\rangle=(\hbar/2)|\mp\rangle$ y $\hat S_y|\pm\rangle=\pm i(\hbar/2)|\mp\rangle$.

(d) ¿Cuál es el menor valor de $t>0$ para el que el estado vuelve a ser igual al estado inicial?

# pistas

(a) Los estados $|\pm\rangle$ ya son autoestados de $\hat S_z$. Aplícales $\hat H$.

(b) Cada autoestado de la energía solo gana una fase $e^{-iEt/\hbar}$.

(c) Aplica el operador al estado de (b) y después multiplica por $\langle\psi(t)|$.

(d) Las dos fases deben volver a valer $1$ a la vez.

# resultados

(a) $E_+=-\dfrac{\gamma\hbar B}2$ y $E_-=+\dfrac{\gamma\hbar B}2$

(b) $|\psi(t)\rangle=\dfrac1{\sqrt2}\left[e^{i\gamma Bt/2}|+\rangle\right.\allowbreak\left.-e^{-i\gamma Bt/2}|-\rangle\right]$

(c) $\langle\hat S_x\rangle=-\dfrac\hbar2\cos(\gamma Bt)$, $\langle\hat S_y\rangle=\dfrac\hbar2\sin(\gamma Bt)$ y $\langle\hat S_z\rangle=0$

(d) $t=\dfrac{4\pi}{\gamma B}$

En $t=2\pi/(\gamma B)$ el estado es el inicial con el signo cambiado. Da las mismas medidas, pero no es el mismo vector.

# solución

(a) Aplicamos $\hat H$ a los estados $|\pm\rangle$:

$$\hat H|\pm\rangle=-\gamma B\hat S_z|\pm\rangle=\mp\frac{\gamma\hbar B}2|\pm\rangle$$

Son autoestados de $\hat H$. Como la partícula de espín 1/2 solo tiene dos estados independientes, no hay más autovalores:

$$E_+=-\frac{\gamma\hbar B}2,\quad E_-=+\frac{\gamma\hbar B}2$$

(b) El hamiltoniano no depende del tiempo, así que $|\psi(t)\rangle=e^{-i\hat Ht/\hbar}|\psi(0)\rangle$. Cada autoestado gana la fase $e^{-iE_\pm t/\hbar}$:

$$e^{-iE_+t/\hbar}=e^{i\gamma Bt/2},\quad e^{-iE_-t/\hbar}=e^{-i\gamma Bt/2}$$

$$|\psi(t)\rangle=\frac1{\sqrt2}\left[e^{i\gamma Bt/2}|+\rangle-e^{-i\gamma Bt/2}|-\rangle\right]$$

(c) Llamamos $\varphi=\gamma Bt/2$ para abreviar. El estado y su bra son:

$$|\psi\rangle=\frac1{\sqrt2}\left[e^{i\varphi}|+\rangle-e^{-i\varphi}|-\rangle\right]$$

$$\langle\psi|=\frac1{\sqrt2}\left[e^{-i\varphi}\langle+|-e^{i\varphi}\langle-|\right]$$

**Componente $x$.** $\hat S_x$ intercambia los dos estados:

$$\hat S_x|\psi\rangle=\frac\hbar{2\sqrt2}\left[e^{i\varphi}|-\rangle-e^{-i\varphi}|+\rangle\right]$$

$$\langle\hat S_x\rangle=\frac\hbar4\left[-e^{-2i\varphi}-e^{2i\varphi}\right]=-\frac\hbar2\cos2\varphi=-\frac\hbar2\cos(\gamma Bt)$$

**Componente $y$.** Como $\hat S_y|+\rangle=\frac{i\hbar}2|-\rangle$ y $\hat S_y|-\rangle=-\frac{i\hbar}2|+\rangle$:

$$\hat S_y|\psi\rangle=\frac{i\hbar}{2\sqrt2}\left[e^{i\varphi}|-\rangle+e^{-i\varphi}|+\rangle\right]$$

$$\langle\hat S_y\rangle=\frac{i\hbar}4\left[e^{-2i\varphi}-e^{2i\varphi}\right]=\frac{i\hbar}4(-2i\sin2\varphi)=\frac\hbar2\sin(\gamma Bt)$$

**Componente $z$.** Las dos probabilidades son $1/2$ en todo momento:

$$\langle\hat S_z\rangle=\frac12\cdot\frac\hbar2+\frac12\cdot\left(-\frac\hbar2\right)=0$$

**Comprobación.** $\langle\hat S_x\rangle^2+\langle\hat S_y\rangle^2=\hbar^2/4$ en todo momento: el espín medio gira en el plano $xy$ con frecuencia $\gamma B$, sin cambiar de tamaño.

(d) El estado es igual al inicial cuando las dos fases valen $1$:

$$e^{i\gamma Bt/2}=1,\quad e^{-i\gamma Bt/2}=1$$

Las dos se cumplen cuando $\gamma Bt/2$ es un múltiplo de $2\pi$. Con $\gamma B>0$, el menor tiempo positivo es:

$$\frac{\gamma Bt}2=2\pi\Rightarrow t=\frac{4\pi}{\gamma B}$$

**Una vuelta antes.** En $t=2\pi/(\gamma B)$ las dos fases valen $-1$ y $|\psi\rangle=-|\psi(0)\rangle$. Los valores medios de (c) ya se repiten, porque un signo global no cambia ninguna medida. Pero el vector solo vuelve a ser el mismo después de dos vueltas, como es propio del espín 1/2.
