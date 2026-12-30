---
title: Oscilador armónico en tres dimensiones
topics: [oscilador]
---

# pt

Uma partícula quântica de massa $m$ está sujeita a um potencial

$$V=\frac12m\omega^2(x^2+y^2+z^2).$$

(a) Obtenha os níveis de energia dessa partícula. Isto é, determine os autovalores de

$$-\frac{\hbar^2}{2m}\nabla^2\psi+V\psi=E\psi.$$

(b) Considere o estado fundamental e os dois primeiros níveis excitados. Monte uma tabela mostrando para cada um desses três níveis, o valor da energia, a degenerescência e os respectivos estados em termos dos números quânticos.

(c) Utilizando

$$\nabla^2\psi=\bigg[\frac1{r^2}\frac\partial{\partial r}\bigg(r^2\frac{\partial\psi}{\partial r}\bigg)-\frac{L^2}{\hbar^2r^2}\psi\bigg]$$

e lembrado que $L^2Y_{\ell m}=\hbar^2\ell(\ell+1)Y_{\ell m}$, escreva a equação diferencial do item (a) para a parte radial da função de onda (não é preciso resolvê-la). Identifique nessa equação o potencial efetivo $V_{ef}(r)$.

(d) Resolva a equação diferencial do item anterior para o caso em que $\ell=0$ e determine o autovalor correspondente. Para isso, admita uma solução do tipo $e^{-\alpha r^2}$ e determine $\alpha$.

# es

Una partícula cuántica de masa $m$ está sujeta a un potencial

$$V=\frac12m\omega^2(x^2+y^2+z^2).$$

(a) Obtén los niveles de energía de esta partícula. Es decir, determina los autovalores de

$$-\frac{\hbar^2}{2m}\nabla^2\psi+V\psi=E\psi.$$

(b) Considera el estado fundamental y los dos primeros niveles excitados. Haz una tabla que muestre, para cada uno de estos tres niveles, el valor de la energía, la degeneración y los respectivos estados en términos de los números cuánticos.

(c) Con

$$\nabla^2\psi=\bigg[\frac1{r^2}\frac\partial{\partial r}\bigg(r^2\frac{\partial\psi}{\partial r}\bigg)-\frac{L^2}{\hbar^2r^2}\psi\bigg]$$

y como $L^2Y_{\ell m}=\hbar^2\ell(\ell+1)Y_{\ell m}$, escribe la ecuación diferencial del ítem (a) para la parte radial de la función de onda (no hace falta resolverla). Identifica en esa ecuación el potencial efectivo $V_{ef}(r)$.

(d) Resuelve la ecuación diferencial del ítem anterior para el caso $\ell=0$ y determina el autovalor correspondiente. Para eso, supón una solución del tipo $e^{-\alpha r^2}$ y determina $\alpha$.

# pistas

(a) El potencial es una suma de tres osciladores de una dimensión: separa variables en coordenadas cartesianas.

(b) Cuenta las ternas $(n_x,n_y,n_z)$ con la misma suma.

(c) Escribe $\psi=R(r)Y_{\ell m}$ y agrupa el término en $\ell(\ell+1)$ con $V$.

(d) Sustituye y agrupa los términos en $r^2$ y los constantes: cada grupo debe cumplirse por separado.

# resultados

(a) $E=\hbar\omega\bigg(n_x+n_y+n_z+\dfrac32\bigg)$, con $n_x,n_y,n_z=0,1,2,\dots$

(b) Con los estados $(n_x,n_y,n_z)$:

| $E$ | Degeneración | Estados |
|---|---|---|
| $\frac32\hbar\omega$ | 1 | $(0,0,0)$ |
| $\frac52\hbar\omega$ | 3 | $(1,0,0)$, $(0,1,0)$, $(0,0,1)$ |
| $\frac72\hbar\omega$ | 6 | $(2,0,0)$, $(0,2,0)$, $(0,0,2)$, $(1,1,0)$, $(1,0,1)$, $(0,1,1)$ |

(c) $-\dfrac{\hbar^2}{2m}\dfrac1{r^2}\dfrac d{dr}\bigg(r^2\dfrac{dR}{dr}\bigg)\allowbreak+V_{ef}R=ER$, con $V_{ef}(r)=\dfrac12m\omega^2r^2+\dfrac{\hbar^2\ell(\ell+1)}{2mr^2}$

(d) $\alpha=\dfrac{m\omega}{2\hbar}$ y $E=\dfrac32\hbar\omega$

# solución

(a) **Separación de variables.** Con $\psi=X(x)Y(y)Z(z)$, la ecuación se separa en tres osciladores de una dimensión. Para $x$:

$$-\frac{\hbar^2}{2m}X''+\frac12m\omega^2x^2X=E_xX$$

$$E_x=\hbar\omega\bigg(n_x+\frac12\bigg)$$

Las ecuaciones para $y$ y $z$ son iguales, y $E=E_x+E_y+E_z$:

$$E=\hbar\omega\bigg(n_x+n_y+n_z+\frac32\bigg)$$

con $n_x,n_y,n_z=0,1,2,\dots$

(b) La energía depende solo de $n=n_x+n_y+n_z$. Las ternas para $n=0,1,2$ son:

| $E$ | Degeneración | Estados |
|---|---|---|
| $\frac32\hbar\omega$ | 1 | $(0,0,0)$ |
| $\frac52\hbar\omega$ | 3 | $(1,0,0)$, $(0,1,0)$, $(0,0,1)$ |
| $\frac72\hbar\omega$ | 6 | $(2,0,0)$, $(0,2,0)$, $(0,0,2)$, $(1,1,0)$, $(1,0,1)$, $(0,1,1)$ |

(c) El potencial depende solo de $r$, así que $\psi=R(r)Y_{\ell m}$. Al aplicar $L^2$ sobre $Y_{\ell m}$ aparece $\hbar^2\ell(\ell+1)$, y $Y_{\ell m}$ se cancela en todos los términos:

$$-\frac{\hbar^2}{2m}\frac1{r^2}\frac d{dr}\bigg(r^2\frac{dR}{dr}\bigg)\allowbreak+V_{ef}(r)R=ER$$

$$V_{ef}(r)=\frac12m\omega^2r^2+\frac{\hbar^2\ell(\ell+1)}{2mr^2}$$

El segundo término es la barrera centrífuga.

(d) **Derivadas.** Con $R=e^{-\alpha r^2}$, $R'=-2\alpha rR$:

$$\frac1{r^2}\frac d{dr}\big(-2\alpha r^3R\big)=(4\alpha^2r^2-6\alpha)R$$

**Sustitución.** Con $\ell=0$:

$$-\frac{\hbar^2}{2m}(4\alpha^2r^2-6\alpha)+\frac12m\omega^2r^2=E$$

**Términos en $r^2$.** Deben cancelarse para todo $r$:

$$\frac{2\hbar^2\alpha^2}m=\frac12m\omega^2\;\Rightarrow\;\alpha=\frac{m\omega}{2\hbar}$$

Se toma $\alpha>0$ para que la función sea normalizable.

**Términos constantes.**

$$E=\frac{3\hbar^2\alpha}m=\frac32\hbar\omega$$

Es la energía del estado fundamental de (b).
