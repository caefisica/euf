---
title: Pozo infinito que se expande de golpe
topics: [potenciales-1d, formalismo]
---

# pt

Uma partícula de massa $m$ encontra-se inicialmente em um poço de potencial unidimensional dado por

$$V(x)=\begin{cases}\infty,&x\le-\frac L2,\\0,&-\frac L2<x<\frac L2,\\\infty,&x\ge\frac L2.\end{cases}\quad(1)$$

(a) Calcule as autofunções e as autoenergias do estado fundamental e do primeiro estado excitado.

(b) Considere agora que o potencial expande-se instantaneamente para

$$V(x)=\begin{cases}\infty,&x\le-L,\\0,&-L<x<L,\\\infty,&x\ge L.\end{cases}\quad(2)$$

Calcule a probabilidade da partícula realizar uma transição do estado fundamental do potencial (1) para o primeiro estado excitado do potencial (2).

(c) Calcule a probabilidade da partícula continuar no estado fundamental após a expansão.

(d) Considere que a partícula se encontre no estado fundamental após a expansão. Calcule a probabilidade da partícula ser encontrada fora da região $-L/2<x<L/2$.

# es

Una partícula de masa $m$ está inicialmente en un pozo de potencial unidimensional dado por

$$V(x)=\begin{cases}\infty,&x\le-\frac L2,\\0,&-\frac L2<x<\frac L2,\\\infty,&x\ge\frac L2.\end{cases}\quad(1)$$

(a) Calcula las autofunciones y las autoenergías del estado fundamental y del primer estado excitado.

(b) Considera ahora que el potencial se expande instantáneamente a

$$V(x)=\begin{cases}\infty,&x\le-L,\\0,&-L<x<L,\\\infty,&x\ge L.\end{cases}\quad(2)$$

Calcula la probabilidad de que la partícula haga una transición del estado fundamental del potencial (1) al primer estado excitado del potencial (2).

(c) Calcula la probabilidad de que la partícula siga en el estado fundamental después de la expansión.

(d) Considera que la partícula está en el estado fundamental después de la expansión. Calcula la probabilidad de encontrarla fuera de la región $-L/2<x<L/2$.

# pistas

(a) El pozo es simétrico: el estado fundamental es un coseno y el primer excitado un seno. Los dos se anulan en $x=\pm L/2$.

(b) En una expansión instantánea la función de onda no cambia. ¿Qué paridad tiene cada estado?

(c) La probabilidad es $|\langle\phi_1|\psi_1\rangle|^2$. La función inicial es cero fuera de $|x|<L/2$.

(d) Integra $|\phi_1|^2$ dentro de la región y resta de 1.

# resultados

(a) Dentro del pozo:

- $\psi_1=\sqrt{\dfrac2L}\cos\dfrac{\pi x}L$, con $E_1=\dfrac{\pi^2\hbar^2}{2mL^2}$
- $\psi_2=\sqrt{\dfrac2L}\sin\dfrac{2\pi x}L$, con $E_2=\dfrac{2\pi^2\hbar^2}{mL^2}$

(b) $0$

(c) $\dfrac{64}{9\pi^2}\approx0{,}72$

(d) $\dfrac12-\dfrac1\pi\approx0{,}18$

# solución

(a) **Dentro del pozo.** $\psi''=-k^2\psi$ con $E=\hbar^2k^2/2m$. Las soluciones son $\cos kx$ y $\sin kx$, y deben anularse en $x=\pm L/2$.

**Estado fundamental.** El coseno se anula por primera vez con $kL/2=\pi/2$, es decir $k=\pi/L$:

$$\psi_1=\sqrt{\frac2L}\cos\frac{\pi x}L,\qquad E_1=\frac{\pi^2\hbar^2}{2mL^2}$$

**Primer excitado.** El seno se anula por primera vez con $kL/2=\pi$, es decir $k=2\pi/L$:

$$\psi_2=\sqrt{\frac2L}\sin\frac{2\pi x}L,\qquad E_2=4E_1=\frac{2\pi^2\hbar^2}{mL^2}$$

**Normalización.** El promedio de $\cos^2$ y $\sin^2$ en el pozo es $1/2$, y su integral es $L/2$.

(b) **Estados del pozo nuevo.** Tiene ancho $2L$, así que se cambia $L$ por $2L$ en (a):

$$\phi_1=\frac1{\sqrt L}\cos\frac{\pi x}{2L},\qquad\phi_2=\frac1{\sqrt L}\sin\frac{\pi x}L$$

**Transición a $\phi_2$.** Justo después de la expansión el estado sigue siendo $\psi_1$, que es par. $\phi_2$ es impar, así que el producto es impar y su integral es cero:

$$P=\bigg|\int_{-L/2}^{L/2}\phi_2\psi_1\,dx\bigg|^2=0$$

(c) **Superposición con $\phi_1$.**

$$c=\frac{\sqrt2}L\int_{-L/2}^{L/2}\cos\frac{\pi x}{2L}\cos\frac{\pi x}L\,dx$$

**Producto de cosenos.** $\cos\alpha\cos\beta=\frac12[\cos(\alpha-\beta)+\cos(\alpha+\beta)]$:

$$c=\frac1{\sqrt2L}\int_{-L/2}^{L/2}\bigg[\cos\frac{\pi x}{2L}+\cos\frac{3\pi x}{2L}\bigg]dx$$

**Integrales.**

$$\int_{-L/2}^{L/2}\cos\frac{\pi x}{2L}\,dx=\frac{4L}\pi\sin\frac\pi4=\frac{2\sqrt2L}\pi$$

$$\int_{-L/2}^{L/2}\cos\frac{3\pi x}{2L}\,dx=\frac{4L}{3\pi}\sin\frac{3\pi}4=\frac{2\sqrt2L}{3\pi}$$

**Probabilidad.**

$$c=\frac2\pi\bigg(1+\frac13\bigg)=\frac8{3\pi}$$

$$P=c^2=\frac{64}{9\pi^2}\approx0{,}72$$

(d) **Dentro de la región.** Ahora el estado es $\phi_1$, con $\cos^2\alpha=\frac12(1+\cos2\alpha)$:

$$P_{dentro}=\frac1{2L}\int_{-L/2}^{L/2}\bigg[1+\cos\frac{\pi x}L\bigg]dx$$

$$P_{dentro}=\frac1{2L}\bigg[L+\frac{2L}\pi\bigg]=\frac12+\frac1\pi$$

**Fuera.**

$$P_{fuera}=1-P_{dentro}=\frac12-\frac1\pi\approx0{,}18$$
