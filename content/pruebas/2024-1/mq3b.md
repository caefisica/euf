---
title: Valores esperados del espín en z y en y
topics: [momento-angular]
paper: true
---
# pt
As matrizes $S_x$, $S_y$ e $S_z$ que representam as componentes do spin de um elétron ao longo dos eixos $x$, $y$ e $z$ na representação em que $S_z$ é diagonal são, respectivamente,

$$S_x=\frac\hbar2\begin{bmatrix}0&1\\1&0\end{bmatrix},\quad S_y=\frac\hbar2\begin{bmatrix}0&-i\\i&0\end{bmatrix},\quad S_z=\frac\hbar2\begin{bmatrix}1&0\\0&-1\end{bmatrix}.$$

Considere um estado de spin de um elétron dado por $\ket{\chi}=a\ket{\mathord{\uparrow}}+b\ket{\mathord{\downarrow}}$, onde $a$ e $b$ são números complexos, e os vetores ortonormais que constituem a base de estados empregada,

$$\ket{\mathord{\uparrow}}=\begin{bmatrix}1\\0\end{bmatrix}\quad\text{e}\quad\ket{\mathord{\downarrow}}=\begin{bmatrix}0\\1\end{bmatrix},$$

são os autoestados de $S_z$ com autovalores $\pm\hbar/2$, respectivamente. Sendo $\mathrm{Im}(z)$ a parte imaginária do número complexo $z$, os valores esperados do spin do elétron no estado $\ket{\chi}$ ao longo dos eixos $z$ e $y$ são, respectivamente:

- [x] $\frac\hbar2\left(|a|^2-|b|^2\right)$ e $-\hbar\,\mathrm{Im}(ab^*)$
- [ ] $\frac\hbar2\left(|a|^2+|b|^2\right)$ e $+\hbar\,\mathrm{Im}(ab^*)$
- [ ] $\frac\hbar2\left(|a|^2-|b|^2\right)$ e $+\hbar\,\mathrm{Im}(ab^*)$
- [ ] $\frac\hbar2\left(|b|^2-|a|^2\right)$ e $+\hbar\,\mathrm{Im}(ab^*)$
- [ ] $\frac\hbar2\left(|b|^2-|a|^2\right)$ e $-\hbar\,\mathrm{Im}(ab^*)$

# es
Las matrices $S_x$, $S_y$ y $S_z$ que representan las componentes del espín de un electrón a lo largo de los ejes $x$, $y$ y $z$, en la representación en que $S_z$ es diagonal, son, respectivamente,

$$S_x=\frac\hbar2\begin{bmatrix}0&1\\1&0\end{bmatrix},\quad S_y=\frac\hbar2\begin{bmatrix}0&-i\\i&0\end{bmatrix},\quad S_z=\frac\hbar2\begin{bmatrix}1&0\\0&-1\end{bmatrix}.$$

Considera un estado de espín de un electrón dado por $\ket{\chi}=a\ket{\mathord{\uparrow}}+b\ket{\mathord{\downarrow}}$, donde $a$ y $b$ son números complejos, y los vectores ortonormales que forman la base de estados usada,

$$\ket{\mathord{\uparrow}}=\begin{bmatrix}1\\0\end{bmatrix}\quad\text{y}\quad\ket{\mathord{\downarrow}}=\begin{bmatrix}0\\1\end{bmatrix},$$

son los autoestados de $S_z$ con autovalores $\pm\hbar/2$, respectivamente. Si $\mathrm{Im}(z)$ es la parte imaginaria del número complejo $z$, los valores esperados del espín del electrón en el estado $\ket{\chi}$ a lo largo de los ejes $z$ y $y$ son, respectivamente:

- [x] $\frac\hbar2\left(|a|^2-|b|^2\right)$ y $-\hbar\,\mathrm{Im}(ab^*)$
- [ ] $\frac\hbar2\left(|a|^2+|b|^2\right)$ y $+\hbar\,\mathrm{Im}(ab^*)$
- [ ] $\frac\hbar2\left(|a|^2-|b|^2\right)$ y $+\hbar\,\mathrm{Im}(ab^*)$
- [ ] $\frac\hbar2\left(|b|^2-|a|^2\right)$ y $+\hbar\,\mathrm{Im}(ab^*)$
- [ ] $\frac\hbar2\left(|b|^2-|a|^2\right)$ y $-\hbar\,\mathrm{Im}(ab^*)$

# pistas
1. El valor esperado es $\bra{\chi}S\ket{\chi}$: fila conjugada, matriz, columna.
2. La fila es $\begin{bmatrix}a^*&b^*\end{bmatrix}$ y la columna tiene $a$ y $b$.
3. Para un complejo $w$, $w-w^*=2i\,\mathrm{Im}(w)$. Usa $w=ab^*$.

# errores

1. Suma las dos probabilidades, cuando el estado $\ket{\mathord{\downarrow}}$ aporta $-\hbar/2$. Además, cambia el signo de $\mean{S_y}$.
2. Pierde el signo de $i\cdot i=-1$ en $\mean{S_y}$. El signo sería positivo con $a^*b$ en lugar de $ab^*$.
3. Cambia los dos signos. Con $a=1$ y $b=0$ daría $\mean{S_z}=-\hbar/2$ para el estado $\ket{\mathord{\uparrow}}$.
4. Acierta en $\mean{S_y}$, pero cambia el signo de $\mean{S_z}$. Con $a=1$ y $b=0$, el valor tiene que ser $+\hbar/2$.

# solución
El valor esperado de un operador $S$ es $\bra{\chi}S\ket{\chi}$. El estado está normalizado: $|a|^2+|b|^2=1$.

**Eje z.** $S_z$ es diagonal, y cada estado aporta su autovalor por su probabilidad. $\ket{\mathord{\uparrow}}$ tiene probabilidad $|a|^2$ y autovalor $+\hbar/2$; $\ket{\mathord{\downarrow}}$ tiene probabilidad $|b|^2$ y autovalor $-\hbar/2$:

$$\mean{S_z}=\frac\hbar2\left(|a|^2-|b|^2\right)$$

**Eje y.** Primero la matriz sobre la columna, y después la fila $\begin{bmatrix}a^*&b^*\end{bmatrix}$:

$$S_y\ket{\chi}=\frac\hbar2\begin{bmatrix}-ib\\ia\end{bmatrix}$$

$$\mean{S_y}=\frac\hbar2\left(-ia^*b+iab^*\right)=\frac{i\hbar}2\left(ab^*-a^*b\right)$$

Los dos términos son conjugados entre sí. Un número menos su conjugado es $2i$ veces su parte imaginaria:

$$\mean{S_y}=\frac{i\hbar}{2}\,2i\,\mathrm{Im}(ab^*)=-\hbar\,\mathrm{Im}(ab^*)$$

**Comprobación.** El autoestado de $S_y$ con autovalor $+\hbar/2$ tiene $a=1/\sqrt2$ y $b=i/\sqrt2$. Entonces $ab^*=-i/2$ y sale $\mean{S_y}=+\hbar/2$.

**Error común.** Perder el signo: $i\cdot i=-1$. Con $a^*b$ en lugar de $ab^*$ el signo sería positivo.
