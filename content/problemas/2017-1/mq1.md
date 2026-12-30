---
title: Pozo cuadrado finito
topics: [potenciales-1d]
---

# pt

Considere a equação de Schrödinger uni-dimensional **independente do tempo** para energias $E$ no intervalo $[0,U_0]$ $(U_0>0)$ de uma partícula de massa $m$ num potencial de poço quadrado dado por

$$V(x)=\begin{cases}U_0,&\text{se }x<0,\\0,&\text{se }0<x<L,\\U_0,&\text{se }x>L.\end{cases}$$

(a) O espectro de energias $E$ é discreto ou contínuo? Por quê?

(b) Escreva a forma geral da função de onda nas 3 regiões do potencial.

(c) Escreva a equação cuja solução dá o espectro de energias. Não é necessário resolver essa equação.

(d) O que acontece com o espectro de energias no limite em que $L\to0$?

# es

Considera la ecuación de Schrödinger unidimensional **independiente del tiempo** para energías $E$ en el intervalo $[0,U_0]$ $(U_0>0)$ de una partícula de masa $m$ en un pozo de potencial cuadrado dado por

$$V(x)=\begin{cases}U_0,&\text{si }x<0,\\0,&\text{si }0<x<L,\\U_0,&\text{si }x>L.\end{cases}$$

(a) ¿El espectro de energías $E$ es discreto o continuo? ¿Por qué?

(b) Escribe la forma general de la función de onda en las 3 regiones del potencial.

(c) Escribe la ecuación cuya solución da el espectro de energías. No hace falta resolverla.

(d) ¿Qué ocurre con el espectro de energías en el límite $L\to0$?

# pistas

(a) ¿Puede escapar la partícula si $E<U_0$? Piensa en qué debe hacer $\psi$ cuando $x\to\pm\infty$.

(b) Dentro del pozo $\psi''=-k^2\psi$ y fuera $\psi''=\kappa^2\psi$. Descarta las soluciones que crecen sin límite.

(c) Impón que $\psi$ y $\psi'$ sean continuas en $x=0$ y en $x=L$.

(d) Con $L$ pequeño, $\tan kL\approx kL$. Mira qué exige eso de $\kappa$.

# resultados

(a) Discreto. Tu respuesta debe decir que son estados ligados: $\psi$ tiene que anularse a los dos lados del pozo, y eso solo es posible para ciertas energías.

(b) Con $k=\dfrac{\sqrt{2mE}}\hbar$ y $\kappa=\dfrac{\sqrt{2m(U_0-E)}}\hbar$:

$x<0$: $\psi=Ae^{\kappa x}$

$0<x<L$: $\psi=B\sin kx+C\cos kx$

$x>L$: $\psi=De^{-\kappa x}$

(c) $\tan kL=\dfrac{2k\kappa}{k^2-\kappa^2}$

(d) Queda un solo nivel, que tiende a $U_0$:

$U_0-E\approx\dfrac{mU_0^2L^2}{2\hbar^2}\to0$

# solución

(a) **Discreto.** Si $E<U_0$, la partícula no puede escapar del pozo: son estados ligados. Fuera del pozo, $\psi$ es una combinación de una exponencial que crece y otra que decrece, y solo la que decrece se puede normalizar.

Para una energía cualquiera, la solución que decrece por la izquierda llega a la derecha con una parte que crece. Esa parte solo se anula para ciertos valores de $E$, y esos valores forman el espectro.

(b) **Números de onda.** La ecuación de Schrödinger es

$$\psi''=\frac{2m}{\hbar^2}\left[V(x)-E\right]\psi$$

Definimos

$$k=\frac{\sqrt{2mE}}\hbar,\qquad\kappa=\frac{\sqrt{2m(U_0-E)}}\hbar$$

Dentro del pozo $\psi''=-k^2\psi$ y fuera $\psi''=\kappa^2\psi$.

**Soluciones.** A la izquierda descartamos $e^{-\kappa x}$ y a la derecha $e^{\kappa x}$, porque divergen:

$$x<0:\quad\psi=Ae^{\kappa x}$$

$$0<x<L:\quad\psi=B\sin kx+C\cos kx$$

$$x>L:\quad\psi=De^{-\kappa x}$$

(c) **Continuidad en $x=0$.** De $\psi$ y de $\psi'$:

$$C=A,\qquad kB=\kappa A$$

Por tanto, $B=\dfrac\kappa kC$.

**Continuidad en $x=L$.** A la derecha del pozo $\psi'=-\kappa\psi$, así que en $x=L$

$$\begin{aligned}&k(B\cos kL-C\sin kL)\\&\quad=-\kappa(B\sin kL+C\cos kL)\end{aligned}$$

**Sustituimos $B$** y dividimos entre $C$:

$$\begin{aligned}&\kappa\cos kL-k\sin kL\\&\quad=-\frac{\kappa^2}k\sin kL-\kappa\cos kL\end{aligned}$$

**Agrupamos.**

$$2\kappa\cos kL=\left(k-\frac{\kappa^2}k\right)\sin kL$$

$$\tan kL=\frac{2k\kappa}{k^2-\kappa^2}$$

**En términos de $E$.**

$$\tan\left(\frac{\sqrt{2mE}\,L}\hbar\right)=\frac{2\sqrt{E(U_0-E)}}{2E-U_0}$$

(d) **Cuántos niveles quedan.** Como $E\le U_0$, $kL\le\sqrt{2mU_0}\,L/\hbar$, que tiende a cero. Cada nivel excitado necesita $kL>\pi$ o un múltiplo mayor, así que todos desaparecen y solo queda el fundamental.

**Dónde está.** Con $kL\to0$, la tangente vale aproximadamente $kL$, y la ecuación de (c) exige $\kappa\ll k$:

$$kL\approx\frac{2\kappa}k\;\Rightarrow\;\kappa\approx\frac{k^2L}2$$

Con $\kappa\to0$, la energía tiende a $U_0$ y $k^2\approx2mU_0/\hbar^2$:

$$\kappa\approx\frac{mU_0L}{\hbar^2}$$

$$U_0-E=\frac{\hbar^2\kappa^2}{2m}\approx\frac{mU_0^2L^2}{2\hbar^2}\to0$$

El único nivel ligado sube hasta $U_0$ y su función de onda se extiende cada vez más, con alcance $1/\kappa$. Con $L=0$ no hay pozo: la partícula es libre y solo queda el espectro continuo $E\ge U_0$.
