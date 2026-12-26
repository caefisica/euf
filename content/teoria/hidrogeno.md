---
notes:
  Operadores de posición y de momento: cuántica/1-operadores-de-posición-y-momento
  Fuerzas centrales: mecánica-analítica/7-fuerzas-centrales
---
## Ideas

- En un potencial central se separan el radio y los ángulos. Los ángulos dan siempre los mismos armónicos esféricos.
- Con $u=rR$ queda un problema de una dimensión, con una barrera centrífuga y con $u(0)=0$.
- En el hidrógeno la energía solo depende de $n$. Esa degeneración extra es propia del potencial $1/r$.

## Fórmulas

$$\psi_{n\ell m}=R_{n\ell}(r)\,Y_{\ell m}(\theta,\phi)$$

$$-\frac{\hbar^2}{2\mu}u''+\left[V+\frac{\hbar^2\ell(\ell+1)}{2\mu r^2}\right]u=Eu$$

Números cuánticos: $n=1,2,\dots$, $\ell=0,\dots,n-1$ y $m=-\ell,\dots,\ell$.

$$E_n=-13{,}6\un{eV}\,\frac{Z^2}{n^2}$$

Hay $n^2$ estados con la misma energía, y $2n^2$ si se cuenta el espín.

Estado fundamental:

$$\psi_{100}=\frac1{\sqrt{\pi a^3}}\,\ee^{-r/a},\qquad a=\frac{a_0}Z$$

Los siguientes:

$$R_{20}\propto\left(1-\frac r{2a}\right)\ee^{-r/2a}$$

$$R_{21}\propto r\,\ee^{-r/2a}$$

Probabilidad de encontrar al electrón entre $r$ y $r+\dd r$:

$$P(r)\,\dd r=r^2|R|^2\,\dd r$$

En el estado fundamental el máximo de $P(r)$ está en $r=a$, y

$$\mean r=\frac32a,\qquad\mean{\frac1r}=\frac1a$$

En general, $\mean{1/r}=1/(n^2a)$.

Teorema del virial: $\mean K=-E_n$ y $\mean V=2E_n$.

Integral útil:

$$\int_0^\infty r^n\ee^{-\beta r}\,\dd r=\frac{n!}{\beta^{n+1}}$$

La función radial tiene $n-\ell-1$ nodos.

Transiciones con emisión de un fotón (dipolo eléctrico): $\Delta\ell=\pm1$ y $\Delta m=0,\pm1$.

## Cómo atacar un problema

1. Al calcular una probabilidad o un valor medio, no olvides el $r^2$ del volumen y el $4\pi$ de los ángulos.
2. Para un ion o para otra masa, cambia $a$ y la energía con $Z$ y $\mu$. No hay que resolver de nuevo.
3. Si el estado es una mezcla de $\ket{n\ell m}$, las probabilidades de $E$, $L^2$ y $L_z$ se leen de los coeficientes.
4. Esfera infinita de radio $R$ con $\ell=0$: es un pozo infinito para $u$, con $E_n=n^2\pi^2\hbar^2/2\mu R^2$.

## Cuidado

- La densidad $|\psi_{100}|^2$ es máxima en el núcleo, pero el radio más probable es $a$. Son dos preguntas distintas.
- Solo los estados con $\ell=0$ tienen densidad distinta de cero en el núcleo.
- $L=0$ en el estado fundamental, a diferencia del modelo de Bohr.
