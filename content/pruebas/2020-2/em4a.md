---
title: Esfera hueca con potencial V₀ cos θ en la superficie
topics: [electrostatica]
paper: false
---
# pt
O potencial elétrico na superfície de uma casca esférica oca de raio $R$ é $V(\theta)=V_0\cos\theta$, onde $V_0$ é uma constante. Neste problema, usamos coordenadas esféricas com origem no centro da casca.

Qual é o potencial dentro da casca?

- [x] $V(r,\theta)=\dfrac{V_0r}{R}\cos\theta$
- [ ] $V(r,\theta)=\dfrac{V_0R^2}{r^2}\cos\theta$
- [ ] $V(r,\theta)=\dfrac{V_0R}{r}\sen\theta$
- [ ] $V(r,\theta)=\dfrac{V_0r^2}{R^2}\sen\theta$
- [ ] $V(r,\theta)=V_0\left[1+\ln\left(\dfrac{r^2}{R^2}\right)\right]\cos\theta$

# es
El potencial eléctrico en la superficie de una cáscara esférica hueca de radio $R$ es $V(\theta)=V_0\cos\theta$, donde $V_0$ es una constante. En este problema usamos coordenadas esféricas con origen en el centro de la cáscara.

¿Cuál es el potencial dentro de la cáscara?

# pistas
1. Dentro no hay cargas, así que el potencial cumple la ecuación de Laplace. Además debe ser finito en el centro y valer $V_0\cos\theta$ en $r=R$.
2. Con simetría azimutal, las soluciones son $r^\ell P_\ell(\cos\theta)$ y $r^{-(\ell+1)}P_\ell(\cos\theta)$. ¿Qué polinomio de Legendre es $\cos\theta$?

# errores

1. Es la solución de afuera. Coincide con $V_0\cos\theta$ en la superficie, pero se hace infinita en el centro.
2. En la superficie da $V_0\sen\theta$, no $V_0\cos\theta$. Además, se hace infinita en el centro.
3. En la superficie da $V_0\sen\theta$, no $V_0\cos\theta$.
4. En la superficie es correcta, pero el logaritmo se hace infinito en el centro. Dentro de la cáscara no hay cargas que lo expliquen.

# solución
**La ecuación.** Dentro de la cáscara no hay cargas, y el potencial cumple $\nabla^2V=0$. El potencial de la superficie no depende del ángulo $\varphi$. La solución general con esa simetría es

$$V=\sum_{\ell=0}^\infty\left(A_\ell r^\ell+\frac{B_\ell}{r^{\ell+1}}\right)P_\ell(\cos\theta)$$

donde $P_\ell$ son los polinomios de Legendre.

**En el centro.** En $r=0$ el potencial debe ser finito, porque no hay cargas ahí. Los términos con $1/r^{\ell+1}$ divergen, así que $B_\ell=0$ para todo $\ell$.

**En la superficie.** En $r=R$ el potencial es el del enunciado. Como $P_1(\cos\theta)=\cos\theta$,

$$\sum_\ell A_\ell R^\ell P_\ell(\cos\theta)=V_0P_1(\cos\theta)$$

Los polinomios de Legendre son ortogonales, así que los coeficientes de cada $P_\ell$ deben ser iguales a los dos lados. Solo queda $\ell=1$:

$$A_1R=V_0\quad\Rightarrow\quad A_1=\frac{V_0}R$$

$$V(r,\theta)=\frac{V_0r}R\cos\theta$$

**Comprobación.** Como $r\cos\theta=z$, el potencial es $V=\dfrac{V_0}Rz$. Su segunda derivada es cero, así que cumple la ecuación de Laplace. En $r=R$ vale $V_0\cos\theta$. La solución con esas condiciones es única.

**Error común.** Elegir $V_0\dfrac{R^2}{r^2}\cos\theta$, que también vale $V_0\cos\theta$ en la superficie. Diverge en el centro: es la solución de afuera.
