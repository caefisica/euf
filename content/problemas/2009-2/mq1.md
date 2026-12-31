---
title: Electrón confinado en una esfera
topics: [potenciales-1d, momento-angular]
---

# pt

Um elétron de massa $m$ está confinado numa esfera de raio $a$, isto é, submetido ao potencial $V(r)=0$ para $r<a$ e $V(r)=\infty$ para $r>a$.

(a) Escreva a equação de Schrödinger independente do tempo para a função $u(r)=rR(r)$, sendo $\psi(r,\theta,\phi)=R(r)\,Y_{l,m}(\theta,\phi)$ a função de onda completa desse elétron.

(b) Imponha a devida condição de contorno e encontre, para o estado fundamental, $\psi(r,\theta,\phi)$ e a respectiva energia.

(c) Escreva a energia do estado fundamental em termos do volume da esfera, massa do elétron e constantes fundamentais.

(d) Encontre a pressão exercida por esse elétron na superfície da esfera. Expresse em termos da massa $m$, raio $a$ e constantes universais.

# es

Un electrón de masa $m$ está confinado en una esfera de radio $a$, es decir, sometido al potencial $V(r)=0$ para $r<a$ y $V(r)=\infty$ para $r>a$.

(a) Escribe la ecuación de Schrödinger independiente del tiempo para la función $u(r)=rR(r)$, donde $\psi(r,\theta,\phi)=R(r)\,Y_{l,m}(\theta,\phi)$ es la función de onda completa de ese electrón.

(b) Impón la condición de contorno debida y halla, para el estado fundamental, $\psi(r,\theta,\phi)$ y su energía.

(c) Escribe la energía del estado fundamental en términos del volumen de la esfera, la masa del electrón y constantes fundamentales.

(d) Halla la presión que ejerce ese electrón sobre la superficie de la esfera. Exprésala en términos de la masa $m$, el radio $a$ y constantes universales.

# pistas

(a) $\dfrac1{r^2}\dfrac d{dr}\bigg(r^2\dfrac{dR}{dr}\bigg)=\dfrac1r\dfrac{d^2u}{dr^2}$. La parte angular agrega $\dfrac{\hbar^2l(l+1)}{2mr^2}$.

(b) El estado fundamental tiene $l=0$. Pide $u(0)=0$ y $u(a)=0$.

(c) Despeja $a$ de $\mathcal V=\frac43\pi a^3$.

(d) $P=-\dfrac{dE}{d\mathcal V}$: al expandir la esfera, el electrón hace trabajo.

# resultados

(a) Para $r<a$, con $u(a)=0$:

$$-\frac{\hbar^2}{2m}\frac{d^2u}{dr^2}+\frac{\hbar^2l(l+1)}{2mr^2}\,u=Eu$$

(b) $\psi=\dfrac1{\sqrt{2\pi a}}\,\dfrac{\sin(\pi r/a)}r$, con $E_0=\dfrac{\pi^2\hbar^2}{2ma^2}$

(c) $E_0=\dfrac{\pi^2\hbar^2}{2m}\bigg(\dfrac{4\pi}{3\mathcal V}\bigg)^{2/3}$, con $\mathcal V$ el volumen

(d) $P=\dfrac{\pi\hbar^2}{4ma^5}$

# solución

(a) **Ecuación radial.** Los armónicos esféricos son autofunciones de $L^2$ con $\hbar^2l(l+1)$. Para $r<a$:

$$\begin{aligned}&-\frac{\hbar^2}{2m}\frac1{r^2}\frac d{dr}\bigg(r^2\frac{dR}{dr}\bigg)\\&\quad+\frac{\hbar^2l(l+1)}{2mr^2}R=ER\end{aligned}$$

**Cambio a $u$.** Con $R=u/r$, $r^2R'=ru'-u$, y su derivada es $ru''$:

$$\frac1{r^2}\frac d{dr}\bigg(r^2\frac{dR}{dr}\bigg)=\frac{u''}r$$

Se multiplica todo por $r$:

$$-\frac{\hbar^2}{2m}\frac{d^2u}{dr^2}+\frac{\hbar^2l(l+1)}{2mr^2}\,u=Eu$$

Es la ecuación de una partícula en una dimensión con una barrera centrífuga.

(b) **Condiciones de contorno.** $u(a)=0$, porque el potencial es infinito. Además $u(0)=0$, para que $R=u/r$ no diverja en el centro.

**Estado fundamental.** La barrera centrífuga solo aumenta la energía, así que $l=0$:

$$u''=-k^2u,\qquad k=\frac{\sqrt{2mE}}\hbar$$

La condición en el centro deja $u=A\sin kr$. La de la superficie pide $ka=n\pi$, y la menor energía tiene $n=1$:

$$E_0=\frac{\pi^2\hbar^2}{2ma^2}$$

**Normalización.** $\int|Y_{0,0}|^2d\Omega=1$, así que basta la parte radial:

$$\int_0^aR^2r^2dr=A^2\int_0^a\sin^2\frac{\pi r}a\,dr=\frac{A^2a}2=1$$

Con $A=\sqrt{2/a}$ y $Y_{0,0}=1/\sqrt{4\pi}$:

$$\psi=\sqrt{\frac2a}\,\frac{\sin(\pi r/a)}r\,\frac1{\sqrt{4\pi}}=\frac1{\sqrt{2\pi a}}\,\frac{\sin(\pi r/a)}r$$

Fuera de la esfera, $\psi=0$.

(c) **Radio en función del volumen.** Se llama $\mathcal V$ al volumen:

$$\mathcal V=\frac43\pi a^3\;\Rightarrow\;\frac1{a^2}=\bigg(\frac{4\pi}{3\mathcal V}\bigg)^{2/3}$$

$$E_0=\frac{\pi^2\hbar^2}{2m}\bigg(\frac{4\pi}{3\mathcal V}\bigg)^{2/3}$$

(d) **Presión.** Si la esfera se expande despacio, el electrón sigue en el estado fundamental y su energía baja en $P\,d\mathcal V$. Como $E_0\propto\mathcal V^{-2/3}$:

$$P=-\frac{dE_0}{d\mathcal V}=\frac23\,\frac{E_0}{\mathcal V}$$

**En términos del radio.**

$$P=\frac23\cdot\frac{\pi^2\hbar^2}{2ma^2}\cdot\frac3{4\pi a^3}=\frac{\pi\hbar^2}{4ma^5}$$
